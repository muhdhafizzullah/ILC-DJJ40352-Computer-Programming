/**
 * DJJ40352 – Computer Programming ILC | Secure Live Channel (Live Slides + Live Page Sync)
 * The MQTT broker is public: anyone can read from it and write to it. So it is only used to carry
 * bytes, and nothing that arrives from it is trusted until it passes the checks in this file.
 *
 * - Only Staff/Admin can broadcast: the browser creates a signing key and Code.gs (live_start, staff
 *   only) records its public half for the room. Students get that public key from Code.gs (live_join)
 *   and drop every message it did not sign. A student or an outsider cannot forge one.
 * - Only logged-in users can read: messages are encrypted with a room key that Code.gs gives to active
 *   accounts, and the broker topic is a server-made ID instead of the room code.
 * - Old messages cannot be replayed: each one carries a signed, always increasing number.
 *
 * Message: version(1) | key id(8) | number(8) | iv(12) | signature(64) | AES-GCM ciphertext.
 * The topic and the header are part of what is signed and authenticated. Student presence is encrypted but not signed.
 */
(function () {
  'use strict';
  if (window.DJJLiveChannel) return;

  const BROKER = 'wss://broker.emqx.io:8084/mqtt';
  const MQTT_SRC = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
  const TOPIC_ROOT = 'pmm/djj40352/secure/';
  const STORE_PREFIX = 'djj40352_live_channel_v1_';
  const SIGN_ALG = { name: 'ECDSA', namedCurve: 'P-256' };
  const SIGN_HASH = { name: 'ECDSA', hash: 'SHA-256' };
  const VERSION = 1;
  const SIG_AT = 29;
  const BODY_AT = 93;
  const KEY_CHECK_GAP_MS = 10000;
  const UNKNOWN_KEY_IGNORE_MS = 300000;

  // ---------------------------------------------------------------- bytes
  const enc = new TextEncoder();
  function toB64(bytes) {
    let s = '';
    bytes.forEach(b => { s += String.fromCharCode(b); });
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function fromB64(text) {
    return Uint8Array.from(atob(String(text).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  }
  function toHex(bytes) { return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(''); }
  function join(...parts) {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let at = 0;
    parts.forEach(p => { out.set(p, at); at += p.length; });
    return out;
  }
  async function keyIdOf(publicKey) {
    return new Uint8Array(await crypto.subtle.digest('SHA-256', fromB64(publicKey))).slice(0, 8);
  }

  // -------------------------------------------------------------- storage
  // Kept for this tab only, so moving between pages does not need a new server call.
  // The entry is tied to the login token: another login never reuses it.
  function currentToken() {
    const s = window.DJJAuth && window.DJJAuth.loadSession();
    return (s && s.token) || '';
  }
  function readStore(key) {
    try {
      const v = JSON.parse(window.sessionStorage.getItem(STORE_PREFIX + key) || 'null');
      return v && v.owner === currentToken().slice(-24) && Date.now() < v.expires_at ? v : null;
    } catch (e) { return null; }
  }
  function writeStore(key, val) {
    try {
      if (val) window.sessionStorage.setItem(STORE_PREFIX + key, JSON.stringify({ ...val, owner: currentToken().slice(-24) }));
      else window.sessionStorage.removeItem(STORE_PREFIX + key);
    } catch (e) { /* storage unavailable */ }
  }

  // --------------------------------------------------------------- server
  async function askServer(payload) {
    const r = await window.DJJAuth.apiCall({ ...payload, token: currentToken() });
    if (r && r.ok) return r;
    const err = new Error((r && r.error) || 'The server did not reply.');
    if (/unknown action/i.test(err.message)) err.message = 'Live Class needs the latest server version (Code.gs). Please inform your lecturer.';
    err.retry = !!(r && r.offline);
    throw err;
  }

  let mqttLoading = null;
  function loadMqtt() {
    if (window.mqtt && typeof window.mqtt.connect === 'function') return Promise.resolve();
    if (!mqttLoading) {
      mqttLoading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = MQTT_SRC;
        s.onload = () => resolve();
        s.onerror = () => {
          mqttLoading = null;
          const err = new Error('Live connection library failed to load. Check your internet connection.');
          err.retry = true;
          reject(err);
        };
        document.head.appendChild(s);
      });
    }
    return mqttLoading;
  }

  /**
   * Opens a room. opts:
   *   channel 'slides' | 'page', role 'lecturer' | 'student', room, subs (topics to listen to),
   *   onConnect(), onStatus(), onMessage(sub, data), onError(text, willRetry), onSuperseded()
   * Returns { publish(sub, data, retain), isConnected(), close(endBroadcast) }.
   */
  function open(opts) {
    const isLecturer = opts.role === 'lecturer';
    const storeKey = [opts.channel, opts.role, opts.room].join('_');
    let access = null;      // { topic, key, public_key, expires_at, private_key? }
    let roomKey = null;
    let signKey = null;
    let verifyKey = null;
    let keyId = null;       // id of the lecturer key this side trusts (or signs with)
    let client = null;
    let closed = false;
    let retryTimer = null;
    let retryMs = 5000;
    let lastNumber = 0;
    let seen = {};          // highest message number accepted, per topic
    let held = {};          // last message per topic waiting for a new lecturer key
    let checking = false;
    let lastCheck = 0;
    let rejected = {};      // key ids the server does not recognise
    let outbox = Promise.resolve();
    let inbox = Promise.resolve();

    const call = (name, ...args) => { if (!closed && typeof opts[name] === 'function') opts[name](...args); };
    const base = () => TOPIC_ROOT + access.topic + '/';
    const isConnected = () => !!(client && client.connected && !closed);
    const listenTo = () => (isLecturer ? opts.subs.concat('state') : opts.subs);

    async function useAccess(next) {
      const nextRoomKey = await crypto.subtle.importKey('raw', fromB64(next.key), 'AES-GCM', false, ['encrypt', 'decrypt']);
      const nextId = next.public_key ? await keyIdOf(next.public_key) : null;
      const nextVerify = next.public_key ? await crypto.subtle.importKey('raw', fromB64(next.public_key), SIGN_ALG, false, ['verify']) : null;
      if (next.private_key) signKey = await crypto.subtle.importKey('jwk', next.private_key, SIGN_ALG, false, ['sign']);
      if (!keyId || !nextId || toHex(keyId) !== toHex(nextId)) seen = {};
      const oldBase = access && base();
      access = next;
      roomKey = nextRoomKey;
      keyId = nextId;
      verifyKey = nextVerify;
      if (client && oldBase && oldBase !== base()) {
        client.unsubscribe(listenTo().map(s => oldBase + s));
        client.subscribe(listenTo().map(s => base() + s));
      }
    }

    async function requestAccess() {
      const target = { channel: opts.channel, room: opts.room };
      let extra = {};
      let r;
      if (isLecturer) {
        const pair = await crypto.subtle.generateKey(SIGN_ALG, true, ['sign', 'verify']);
        const publicKey = toB64(new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey)));
        extra = { private_key: await crypto.subtle.exportKey('jwk', pair.privateKey) };
        r = await askServer({ action: 'live_start', ...target, public_key: publicKey });
      } else {
        r = await askServer({ action: 'live_join', ...target });
      }
      return { topic: r.topic, key: r.key, public_key: r.public_key, expires_at: r.expires_at, ...extra };
    }

    async function start() {
      try {
        if (!window.crypto || !crypto.subtle) throw new Error('Live Class needs a secure (https) page and an up-to-date browser.');
        if (!window.DJJAuth || !currentToken()) throw new Error('Please log in again to use Live Class.');
        const next = readStore(storeKey) || await requestAccess();
        if (closed) {
          if (isLecturer) endOnServer(next.public_key);
          return;
        }
        writeStore(storeKey, next);
        await useAccess(next);
        await loadMqtt();
        if (closed) return;
        connect();
      } catch (e) {
        if (closed) return;
        call('onError', e.message, !!e.retry);
        if (e.retry) {
          retryTimer = setTimeout(start, retryMs);
          retryMs = Math.min(retryMs * 2, 60000);
        }
      }
    }

    function connect() {
      client = window.mqtt.connect(BROKER, {
        clientId: 'djj_' + toHex(crypto.getRandomValues(new Uint8Array(8))),
        clean: true, reconnectPeriod: 3000, connectTimeout: 10000
      });
      client.on('connect', () => {
        if (closed) return;
        client.subscribe(listenTo().map(s => base() + s));
        call('onStatus');
        call('onConnect');
      });
      ['close', 'reconnect', 'offline'].forEach(ev => client.on(ev, () => call('onStatus')));
      client.on('error', () => { /* the client reconnects by itself */ });
      client.on('message', (topic, payload) => {
        if (closed || !topic.startsWith(base())) return;
        receive(topic.slice(base().length), new Uint8Array(payload));
      });
    }

    // ------------------------------------------------------------- sending
    function publish(sub, data, retain) {
      if (!isConnected()) return;
      const text = JSON.stringify(data);
      const signed = isLecturer;
      outbox = outbox.then(async () => {
        const topic = base() + sub;
        const head = new Uint8Array(SIG_AT);
        head[0] = VERSION;
        if (signed) head.set(keyId, 1);
        lastNumber = Math.max(Date.now() * 1000, lastNumber + 1);
        new DataView(head.buffer).setFloat64(9, lastNumber);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        head.set(iv, 17);
        const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: join(enc.encode(topic), head) }, roomKey, enc.encode(text)));
        const sig = signed ? new Uint8Array(await crypto.subtle.sign(SIGN_HASH, signKey, join(enc.encode(topic), head, body))) : new Uint8Array(64);
        // Not isConnected(): the last messages before close() still have to go out.
        if (client && client.connected) client.publish(topic, join(head, sig, body), { retain: !!retain, qos: 0 });
      }).catch(() => { /* skip this message, keep the queue alive */ });
    }

    // ----------------------------------------------------------- receiving
    function receive(sub, bytes) {
      if (bytes.length <= BODY_AT || bytes[0] !== VERSION) return;
      const id = toHex(bytes.subarray(1, 9));
      if (sub === 'presence') {
        if (isLecturer) inbox = inbox.then(() => decrypt(sub, bytes)).then(d => call('onMessage', sub, d)).catch(() => {});
        return;
      }
      if (keyId && id === toHex(keyId)) {
        if (!isLecturer) inbox = inbox.then(() => accept(sub, bytes)).catch(() => {});
        return;
      }
      // Outsiders do not have the room key, so their messages stop here and never cause a server call.
      inbox = inbox.then(() => decrypt(sub, bytes)).then(() => {
        held[sub] = bytes;
        checkLecturerKey(id);
      }).catch(() => {});
    }

    async function decrypt(sub, bytes) {
      const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: bytes.subarray(17, SIG_AT), additionalData: join(enc.encode(base() + sub), bytes.subarray(0, SIG_AT)) }, roomKey, bytes.subarray(BODY_AT));
      const data = JSON.parse(new TextDecoder().decode(plain));
      if (!data || typeof data !== 'object') throw new Error('bad message');
      return data;
    }

    async function accept(sub, bytes) {
      if (!verifyKey || toHex(bytes.subarray(1, 9)) !== toHex(keyId)) return;
      const number = new DataView(bytes.buffer, bytes.byteOffset).getFloat64(9);
      if (!(number > (seen[sub] || 0))) return;
      const signedPart = join(enc.encode(base() + sub), bytes.subarray(0, SIG_AT), bytes.subarray(BODY_AT));
      if (!await crypto.subtle.verify(SIGN_HASH, verifyKey, bytes.subarray(SIG_AT, BODY_AT), signedPart)) return;
      const data = await decrypt(sub, bytes);
      seen[sub] = number;
      call('onMessage', sub, data);
    }

    // A message came with another key: the lecturer started a new broadcast, or it is a fake.
    // Only the server's answer counts. Checks are limited so fakes cannot flood the server.
    function checkLecturerKey(id) {
      if (checking || (rejected[id] && Date.now() - rejected[id] < UNKNOWN_KEY_IGNORE_MS)) return;
      checking = true;
      // The random part spreads a whole class over two seconds instead of one burst.
      const wait = Math.max(lastCheck + KEY_CHECK_GAP_MS - Date.now(), 0) + Math.random() * 2000;
      setTimeout(async () => {
        try {
          if (closed) return;
          lastCheck = Date.now();
          const r = await askServer({ action: 'live_join', channel: opts.channel, room: opts.room });
          if (closed) return;
          if (Object.keys(rejected).length > 200) rejected = {};
          if (isLecturer) {
            if (r.public_key && r.public_key !== access.public_key) {
              writeStore(storeKey, null);
              call('onSuperseded');
              return;
            }
            rejected[id] = Date.now();
            return;
          }
          const next = { topic: r.topic, key: r.key, public_key: r.public_key, expires_at: r.expires_at };
          if (!r.public_key || toHex(await keyIdOf(r.public_key)) !== id) rejected[id] = Date.now();
          writeStore(storeKey, next);
          await useAccess(next);
          const waiting = held;
          held = {};
          Object.keys(waiting).forEach(sub => { inbox = inbox.then(() => accept(sub, waiting[sub])).catch(() => {}); });
        } catch (e) { /* the next message tries again */ } finally { checking = false; }
      }, wait);
    }

    function endOnServer(publicKey) {
      askServer({ action: 'live_stop', channel: opts.channel, room: opts.room, public_key: publicKey }).catch(() => {});
    }

    // endBroadcast: true when the user stops or leaves, false when only this page is done with it.
    function close(endBroadcast) {
      if (closed) return;
      closed = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (endBroadcast) {
        writeStore(storeKey, null);
        if (isLecturer && access) endOnServer(access.public_key);
      }
      const c = client;
      if (c) outbox.then(() => { try { c.end(!isLecturer); } catch (e) { /* already closed */ } });
    }

    start();
    return { publish, isConnected, close };
  }

  window.DJJLiveChannel = { open };
})();
