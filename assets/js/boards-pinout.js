/**
 * Interactive 6-Board Pinout, OS & Programming Language Explorer (Topic 5)
 * DJJ40352 - Computer Programming ILC (Politeknik Merlimau Melaka)
 */
(function () {
  const LEGEND = `
    <rect x="10" y="8" width="760" height="34" rx="7" fill="#14304E"/>
    <text x="22" y="29" fill="#FFFFFF" font-size="11" font-weight="800">PIN LEGEND:</text>
    <rect x="115" y="17" width="12" height="12" rx="3" fill="#DC2626"/><text x="132" y="27" fill="#F8FAFC" font-size="10" font-weight="700">Power</text>
    <rect x="184" y="17" width="12" height="12" rx="3" fill="#475569"/><text x="201" y="27" fill="#F8FAFC" font-size="10" font-weight="700">GND</text>
    <rect x="244" y="17" width="12" height="12" rx="3" fill="#1E69AA"/><text x="261" y="27" fill="#F8FAFC" font-size="10" font-weight="700">Digital GPIO</text>
    <rect x="348" y="17" width="12" height="12" rx="3" fill="#0F766E"/><text x="365" y="27" fill="#F8FAFC" font-size="10" font-weight="700">PWM (~)</text>
    <rect x="434" y="17" width="12" height="12" rx="3" fill="#D97706"/><text x="451" y="27" fill="#F8FAFC" font-size="10" font-weight="700">Analog ADC</text>
    <rect x="536" y="17" width="12" height="12" rx="3" fill="#7C3AED"/><text x="553" y="27" fill="#F8FAFC" font-size="10" font-weight="700">Comm (UART / I2C / SPI / CAN)</text>
  `;

  function makePinRows(x, startY, step, width, items) {
    return items.map((it, i) => {
      const y = startY + i * step;
      return `<rect x="${x}" y="${y}" width="${width}" height="22" rx="5" fill="${it.c}"/>
        <text x="${x + width / 2}" y="${y + 15}" fill="#FFFFFF" font-size="10.5" font-weight="700" text-anchor="middle">${it.t}</text>`;
    }).join('');
  }

  function buildCircuitoSvg(cfg) {
    const lStep = cfg.leftPins.length > 12 ? 23 : 25;
    const rStep = cfg.rightPins.length > 12 ? 23 : 25;
    const maxRows = Math.max(cfg.leftPins.length, cfg.rightPins.length);
    const height = Math.max(392, 74 + maxRows * Math.max(lStep, rStep));
    const lSvg = cfg.leftPins.map((p, i) => {
      const y = 60 + i * lStep;
      const h = lStep - 4;
      return `
        <rect x="14" y="${y}" width="114" height="${h}" rx="4" fill="${p.c}"/>
        <text x="71" y="${y + h * 0.68}" fill="#FFF" font-size="9.2" font-weight="700" text-anchor="middle">${p.fn}</text>
        <rect x="132" y="${y}" width="52" height="${h}" rx="4" fill="${p.pc}"/>
        <text x="158" y="${y + h * 0.68}" fill="#FFF" font-size="9.2" font-weight="800" text-anchor="middle">${p.port}</text>
        <rect x="188" y="${y}" width="52" height="${h}" rx="4" fill="#1E293B"/>
        <text x="214" y="${y + h * 0.68}" fill="#FFE6A8" font-size="9.2" font-weight="800" text-anchor="middle">${p.pin}</text>
        <line x1="240" y1="${y + h / 2}" x2="262" y2="${y + h / 2}" stroke="#94A3B8" stroke-width="1.5"/>`;
    }).join('');
    const rSvg = cfg.rightPins.map((p, i) => {
      const y = 60 + i * rStep;
      const h = rStep - 4;
      return `
        <line x1="518" y1="${y + h / 2}" x2="540" y2="${y + h / 2}" stroke="#94A3B8" stroke-width="1.5"/>
        <rect x="540" y="${y}" width="52" height="${h}" rx="4" fill="#1E293B"/>
        <text x="566" y="${y + h * 0.68}" fill="#FFE6A8" font-size="9.2" font-weight="800" text-anchor="middle">${p.pin}</text>
        <rect x="596" y="${y}" width="52" height="${h}" rx="4" fill="${p.pc}"/>
        <text x="622" y="${y + h * 0.68}" fill="#FFF" font-size="9.2" font-weight="800" text-anchor="middle">${p.port}</text>
        <rect x="652" y="${y}" width="114" height="${h}" rx="4" fill="${p.c}"/>
        <text x="709" y="${y + h * 0.68}" fill="#FFF" font-size="9.2" font-weight="700" text-anchor="middle">${p.fn}</text>`;
    }).join('');

    return `
      <svg viewBox="0 0 780 ${height}" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="${cfg.aria}">
        ${LEGEND}
        <rect x="262" y="54" width="256" height="${height - 64}" rx="12" fill="${cfg.pcbFill}" stroke="${cfg.pcbStroke}" stroke-width="3"/>
        <rect x="320" y="114" width="140" height="148" rx="8" fill="${cfg.chipFill || '#1E293B'}" stroke="${cfg.chipStroke || '#94A3B8'}" stroke-width="1.8"/>
        <text x="390" y="158" fill="${cfg.chipTitleColor || '#FFFFFF'}" font-size="13" font-weight="800" text-anchor="middle">${cfg.chipTitle}</text>
        <text x="390" y="177" fill="${cfg.chipSubColor || '#BAE6FD'}" font-size="10.2" font-weight="700" text-anchor="middle">${cfg.chipSub1}</text>
        <text x="390" y="196" fill="#FFE6A8" font-size="9.5" font-weight="700" text-anchor="middle">${cfg.chipSub2}</text>
        <text x="390" y="214" fill="#CBD5E1" font-size="9.2" text-anchor="middle">${cfg.chipSub3}</text>
        <text x="390" y="232" fill="#86EFAC" font-size="9.2" font-weight="700" text-anchor="middle">${cfg.chipSub4 || ''}</text>
        <text x="390" y="${height - 46}" fill="#E2E8F0" font-size="9.3" font-weight="700" text-anchor="middle">Tag: [Board Pin] [GPIO / Port] [Function]</text>
        <text x="390" y="${height - 28}" fill="#CBD5E1" font-size="8.8" text-anchor="middle">${cfg.footerNote}</text>
        ${lSvg}
        ${rSvg}
      </svg>`;
  }

  const BOARDS = {
    uno: {
      title: 'Arduino UNO (ATmega328P: Full Port Register Pinout)',
      os: 'None (Bare-Metal). It runs your C/C++ firmware directly from Flash memory in milliseconds.',
      langs: 'C (AVR Port Registers), C++ (Arduino), Assembly',
      hobbyist: 'Arduino C/C++ in Arduino IDE (or Bare-Metal C with DDRx/PORTx/PINx registers)',
      voltage: '5.0 V Logic (Max 20 mA safe continuous per GPIO pin)',
      caption: 'Figure 5.1A: Full Arduino UNO Pinout (circuito.io style) showing every individual pin mapped to its ATmega328P Port Register (PORTB PB0–PB5, PORTC PC0–PC5, PORTD PD0–PD7), PWM (~), Interrupts, SPI, I2C, and UART.',
      tip: '💡 Port Register Tip: Pin 13 = PB5 (PORTB bit 5), Pins 8–13 = PORTB (PB0–PB5), Pins A0–A5 = PORTC (PC0–PC5), and Pins 0–7 = PORTD (PD0–PD7). Avoid D0/D1 (PD0/PD1) for sensors because USB uses them!',
      svg: () => {
        const leftPins = [
          { pin: 'IOREF', port: '5V REF', fn: 'Logic Ref', c: '#DC2626', pc: '#991B1B' },
          { pin: 'RESET', port: 'PC6', fn: 'Reset', c: '#64748B', pc: '#334155' },
          { pin: '3.3V',  port: 'PWR', fn: '3.3V Out (50mA)', c: '#DC2626', pc: '#991B1B' },
          { pin: '5V',    port: 'PWR', fn: '5V Out', c: '#DC2626', pc: '#991B1B' },
          { pin: 'GND',   port: '0V',  fn: 'Ground', c: '#475569', pc: '#1E293B' },
          { pin: 'VIN',   port: '7-12V', fn: 'Ext DC In', c: '#DC2626', pc: '#991B1B' },
          { pin: 'A0',    port: 'PC0', fn: 'ADC0 / D14', c: '#D97706', pc: '#0369A1' },
          { pin: 'A1',    port: 'PC1', fn: 'ADC1 / D15', c: '#D97706', pc: '#0369A1' },
          { pin: 'A2',    port: 'PC2', fn: 'ADC2 / D16', c: '#D97706', pc: '#0369A1' },
          { pin: 'A3',    port: 'PC3', fn: 'ADC3 / D17', c: '#D97706', pc: '#0369A1' },
          { pin: 'A4',    port: 'PC4', fn: 'ADC4 / I2C SDA', c: '#7C3AED', pc: '#0369A1' },
          { pin: 'A5',    port: 'PC5', fn: 'ADC5 / I2C SCL', c: '#7C3AED', pc: '#0369A1' }
        ];
        const rightPins = [
          { pin: 'D13', port: 'PB5', fn: 'LED / SPI SCK', c: '#7C3AED', pc: '#0369A1' },
          { pin: 'D12', port: 'PB4', fn: 'SPI MISO', c: '#7C3AED', pc: '#0369A1' },
          { pin: '~D11', port: 'PB3', fn: 'PWM / SPI MOSI', c: '#0F766E', pc: '#0369A1' },
          { pin: '~D10', port: 'PB2', fn: 'PWM / SPI SS', c: '#0F766E', pc: '#0369A1' },
          { pin: '~D9',  port: 'PB1', fn: 'PWM (OC1A)', c: '#0F766E', pc: '#0369A1' },
          { pin: 'D8',   port: 'PB0', fn: 'Digital GPIO', c: '#1E69AA', pc: '#0369A1' },
          { pin: 'D7',   port: 'PD7', fn: 'Digital GPIO', c: '#1E69AA', pc: '#0F766E' },
          { pin: '~D6',  port: 'PD6', fn: 'PWM (OC0A)', c: '#0F766E', pc: '#0F766E' },
          { pin: '~D5',  port: 'PD5', fn: 'PWM (OC0B)', c: '#0F766E', pc: '#0F766E' },
          { pin: 'D4',   port: 'PD4', fn: 'Digital GPIO', c: '#1E69AA', pc: '#0F766E' },
          { pin: '~D3',  port: 'PD3', fn: 'PWM / INT1', c: '#0F766E', pc: '#0F766E' },
          { pin: 'D2',   port: 'PD2', fn: 'Digital / INT0', c: '#1E69AA', pc: '#0F766E' },
          { pin: 'D1',   port: 'PD1', fn: 'UART TX', c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D0',   port: 'PD0', fn: 'UART RX', c: '#7C3AED', pc: '#0F766E' }
        ];
        const lSvg = leftPins.map((p, i) => {
          const y = 66 + i * 25;
          return `
            <rect x="14" y="${y}" width="112" height="20" rx="4" fill="${p.c}"/>
            <text x="70" y="${y + 13.5}" fill="#FFF" font-size="9.5" font-weight="700" text-anchor="middle">${p.fn}</text>
            <rect x="130" y="${y}" width="52" height="20" rx="4" fill="${p.pc}"/>
            <text x="156" y="${y + 13.5}" fill="#FFF" font-size="9.5" font-weight="800" text-anchor="middle">${p.port}</text>
            <rect x="186" y="${y}" width="54" height="20" rx="4" fill="#1E293B"/>
            <text x="213" y="${y + 13.5}" fill="#FFE6A8" font-size="9.5" font-weight="800" text-anchor="middle">${p.pin}</text>
            <line x1="240" y1="${y + 10}" x2="262" y2="${y + 10}" stroke="#94A3B8" stroke-width="1.5"/>`;
        }).join('');
        const rSvg = rightPins.map((p, i) => {
          const y = 60 + i * 23;
          return `
            <line x1="518" y1="${y + 9.5}" x2="540" y2="${y + 9.5}" stroke="#94A3B8" stroke-width="1.5"/>
            <rect x="540" y="${y}" width="54" height="19" rx="4" fill="#1E293B"/>
            <text x="567" y="${y + 13}" fill="#FFE6A8" font-size="9.5" font-weight="800" text-anchor="middle">${p.pin}</text>
            <rect x="598" y="${y}" width="48" height="19" rx="4" fill="${p.pc}"/>
            <text x="622" y="${y + 13}" fill="#FFF" font-size="9.5" font-weight="800" text-anchor="middle">${p.port}</text>
            <rect x="650" y="${y}" width="116" height="19" rx="4" fill="${p.c}"/>
            <text x="708" y="${y + 13}" fill="#FFF" font-size="9.5" font-weight="700" text-anchor="middle">${p.fn}</text>`;
        }).join('');
        return `
        <svg viewBox="0 0 780 392" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="Full Arduino UNO Pinout with AVR Port Registers PB, PC, PD">
          ${LEGEND}
          <rect x="262" y="54" width="256" height="328" rx="12" fill="#0E7490" stroke="#155E75" stroke-width="3"/>
          <rect x="288" y="46" width="64" height="28" rx="4" fill="#CBD5E1" stroke="#64748B"/>
          <text x="320" y="64" fill="#0F172A" font-size="10" font-weight="800" text-anchor="middle">USB-B</text>
          <rect x="434" y="46" width="58" height="28" rx="4" fill="#1E293B"/>
          <text x="463" y="64" fill="#E2E8F0" font-size="9.5" font-weight="700" text-anchor="middle">7-12V</text>
          <rect x="334" y="138" width="112" height="146" rx="6" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
          <text x="390" y="186" fill="#FFFFFF" font-size="13" font-weight="800" text-anchor="middle">ATmega328P</text>
          <text x="390" y="205" fill="#BAE6FD" font-size="10.5" font-weight="700" text-anchor="middle">5V • 16 MHz</text>
          <text x="390" y="224" fill="#FFE6A8" font-size="9.5" font-weight="700" text-anchor="middle">PORTB: D8–D13</text>
          <text x="390" y="240" fill="#FFE6A8" font-size="9.5" font-weight="700" text-anchor="middle">PORTC: A0–A5</text>
          <text x="390" y="256" fill="#FFE6A8" font-size="9.5" font-weight="700" text-anchor="middle">PORTD: D0–D7</text>
          <text x="390" y="316" fill="#E0F2FE" font-size="9.5" font-weight="700" text-anchor="middle">Tag Format: [Pin] [AVR Port] [Function]</text>
          <text x="390" y="334" fill="#BAE6FD" font-size="9" text-anchor="middle">~ = Hardware PWM • INT = Ext Interrupt</text>
          ${lSvg}
          ${rSvg}
        </svg>`;
      }
    },
    nodemcu: {
      title: 'NodeMCU (ESP8266 ESP-12E: Full GPIO Pinout)',
      os: 'Bare-Metal / Non-OS SDK (built-in Wi-Fi TCP/IP stack).',
      langs: 'C, C++ (Arduino Core), MicroPython, Lua',
      hobbyist: 'Arduino C/C++ in Arduino IDE (using ESP8266WiFi & ESP8266WebServer)',
      voltage: '3.3 V Logic ONLY (Max 12 mA per pin; never feed 5 V directly!)',
      caption: 'Figure 5.1B: Full NodeMCU ESP8266 Pinout (circuito.io style) showing every printed label (D0–D8, A0) mapped to its internal ESP8266 GPIO number and hardware peripheral.',
      tip: '💡 Port / GPIO Tip: Printed D-labels do NOT match GPIO numbers (e.g. D1 = GPIO5, D4 = GPIO2)! Safest general-purpose pins for sensors & relays are D1, D2, D5, D6, and D7 (no boot interference).',
      svg: () => buildCircuitoSvg({
        aria: 'Full NodeMCU ESP8266 Pinout Diagram',
        pcbFill: '#1E293B', pcbStroke: '#0F172A',
        chipTitle: 'ESP-12E', chipSub1: 'Wi-Fi 2.4 GHz • 80 MHz',
        chipSub2: '3.3V LOGIC ONLY', chipSub3: '4 MB Flash • 80 KB RAM', chipSub4: 'Use D1, D2, D5–D7 safely',
        footerNote: 'Low-level C: GPOS = (1<<5); GPOC = (1<<5);',
        leftPins: [
          { pin: 'A0',   port: 'ADC0',  fn: '10-bit ADC (0-3.3V)', c: '#D97706', pc: '#92400E' },
          { pin: 'GND',  port: '0V',    fn: 'Common Ground',       c: '#475569', pc: '#1E293B' },
          { pin: 'VU',   port: '5V',    fn: 'USB 5V Out',          c: '#DC2626', pc: '#991B1B' },
          { pin: 'S3',   port: 'GPIO10',fn: 'Flash (Avoid)',       c: '#64748B', pc: '#334155' },
          { pin: 'S2',   port: 'GPIO9', fn: 'Flash (Avoid)',       c: '#64748B', pc: '#334155' },
          { pin: 'EN',   port: 'CH_PD', fn: 'Chip Enable',         c: '#64748B', pc: '#334155' },
          { pin: 'RST',  port: 'RESET', fn: 'Hardware Reset',      c: '#64748B', pc: '#334155' },
          { pin: 'GND',  port: '0V',    fn: 'Common Ground',       c: '#475569', pc: '#1E293B' },
          { pin: '3V3',  port: '3.3V',  fn: 'Regulated 3.3V Out',  c: '#DC2626', pc: '#991B1B' },
          { pin: 'VIN',  port: '5V IN', fn: 'External 5V Supply',  c: '#DC2626', pc: '#991B1B' }
        ],
        rightPins: [
          { pin: 'D0',  port: 'GPIO16', fn: 'Wake / No PWM',       c: '#1E69AA', pc: '#0F766E' },
          { pin: 'D1',  port: 'GPIO5',  fn: 'I2C SCL / Safe GPIO', c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D2',  port: 'GPIO4',  fn: 'I2C SDA / Safe GPIO', c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D3',  port: 'GPIO0',  fn: 'Flash Boot (Pull-Up)',c: '#1E69AA', pc: '#0F766E' },
          { pin: 'D4',  port: 'GPIO2',  fn: 'Built-in LED / TX1',  c: '#1E69AA', pc: '#0F766E' },
          { pin: 'D5',  port: 'GPIO14', fn: 'PWM / SPI SCK',       c: '#0F766E', pc: '#0369A1' },
          { pin: 'D6',  port: 'GPIO12', fn: 'PWM / SPI MISO',      c: '#0F766E', pc: '#0369A1' },
          { pin: 'D7',  port: 'GPIO13', fn: 'PWM / SPI MOSI',      c: '#0F766E', pc: '#0369A1' },
          { pin: 'D8',  port: 'GPIO15', fn: 'SPI SS (Pull-Down)',  c: '#7C3AED', pc: '#0369A1' },
          { pin: 'RX',  port: 'GPIO3',  fn: 'UART0 RX (USB)',      c: '#7C3AED', pc: '#334155' },
          { pin: 'TX',  port: 'GPIO1',  fn: 'UART0 TX (USB)',      c: '#7C3AED', pc: '#334155' }
        ]
      })
    },
    esp32: {
      title: 'ESP32 DevKit V1 (Dual-Core Wi-Fi + BLE: Full Pinout)',
      os: 'FreeRTOS (Real-Time OS built into ESP-IDF and Arduino Core, supporting dual-core tasks).',
      langs: 'C, C++ (Arduino / ESP-IDF), MicroPython, Rust',
      hobbyist: 'Arduino C/C++ in Arduino IDE (or MicroPython with Thonny IDE)',
      voltage: '3.3 V Logic ONLY (18× 12-bit ADC channels, 0–4095 resolution)',
      caption: 'Figure 5.1C: Full ESP32 DevKit Pinout (circuito.io style) showing individual GPIO mapping for 12-bit ADC1/ADC2, DAC, Touch, I2C, SPI, UART2, and hardware PWM.',
      tip: '💡 Register / Pin Tip: GPIO34, 35, 36 (VP), and 39 (VN) are INPUT-ONLY (no internal pull-up/down). Prefer ADC1 pins (GPIO32–39) when Wi-Fi is active! Direct C register: GPIO.out_w1ts = (1 << 2);',
      svg: () => buildCircuitoSvg({
        aria: 'Full ESP32 DevKit Pinout Diagram',
        pcbFill: '#0F172A', pcbStroke: '#334155',
        chipTitle: 'ESP-WROOM-32', chipSub1: 'Dual-Core 240 MHz',
        chipSub2: 'Wi-Fi + BLE • 3.3V', chipSub3: '12-bit ADC (0..4095)', chipSub4: 'ADC1 works with Wi-Fi!',
        footerNote: 'Fast C: GPIO.out_w1ts=(1<<2); / w1tc=(1<<2);',
        leftPins: [
          { pin: 'EN',  port: 'RESET',  fn: 'Chip Reset / Enable', c: '#64748B', pc: '#334155' },
          { pin: 'VP',  port: 'GPIO36', fn: 'ADC1_0 (Input Only)', c: '#D97706', pc: '#92400E' },
          { pin: 'VN',  port: 'GPIO39', fn: 'ADC1_3 (Input Only)', c: '#D97706', pc: '#92400E' },
          { pin: 'D34', port: 'GPIO34', fn: 'ADC1_6 (Input Only)', c: '#D97706', pc: '#92400E' },
          { pin: 'D35', port: 'GPIO35', fn: 'ADC1_7 (Input Only)', c: '#D97706', pc: '#92400E' },
          { pin: 'D32', port: 'GPIO32', fn: 'ADC1_4 / Touch / PWM',c: '#D97706', pc: '#0369A1' },
          { pin: 'D33', port: 'GPIO33', fn: 'ADC1_5 / Touch / PWM',c: '#D97706', pc: '#0369A1' },
          { pin: 'D25', port: 'GPIO25', fn: 'DAC1 Analog Out',     c: '#0F766E', pc: '#0369A1' },
          { pin: 'D26', port: 'GPIO26', fn: 'DAC2 Analog Out',     c: '#0F766E', pc: '#0369A1' },
          { pin: 'D27', port: 'GPIO27', fn: 'PWM / Touch / GPIO',  c: '#0F766E', pc: '#0369A1' },
          { pin: 'D14', port: 'GPIO14', fn: 'HSPI CLK / PWM',      c: '#0F766E', pc: '#0369A1' },
          { pin: 'VIN', port: '5V IN',  fn: '5V USB / Ext Power',  c: '#DC2626', pc: '#991B1B' }
        ],
        rightPins: [
          { pin: 'D23', port: 'GPIO23', fn: 'VSPI MOSI / PWM',     c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D22', port: 'GPIO22', fn: 'I2C SCL (Default)',   c: '#7C3AED', pc: '#0F766E' },
          { pin: 'TX0', port: 'GPIO1',  fn: 'UART0 TX (USB)',      c: '#7C3AED', pc: '#334155' },
          { pin: 'RX0', port: 'GPIO3',  fn: 'UART0 RX (USB)',      c: '#7C3AED', pc: '#334155' },
          { pin: 'D21', port: 'GPIO21', fn: 'I2C SDA (Default)',   c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D19', port: 'GPIO19', fn: 'VSPI MISO / PWM',     c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D18', port: 'GPIO18', fn: 'VSPI SCK / PWM',      c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D5',  port: 'GPIO5',  fn: 'VSPI SS / PWM',       c: '#7C3AED', pc: '#0F766E' },
          { pin: 'TX2', port: 'GPIO17', fn: 'UART2 TX / Safe GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'RX2', port: 'GPIO16', fn: 'UART2 RX / Safe GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'D4',  port: 'GPIO4',  fn: 'Safe PWM / Touch',    c: '#0F766E', pc: '#0369A1' },
          { pin: 'D2',  port: 'GPIO2',  fn: 'Built-in Blue LED',   c: '#1E69AA', pc: '#0369A1' },
          { pin: '3V3', port: '3.3V',   fn: 'Regulated 3.3V Out',  c: '#DC2626', pc: '#991B1B' }
        ]
      })
    },
    stm32: {
      title: 'STM32 (Nucleo-64 / Blue Pill: Arm Cortex-M Full Pinout)',
      os: 'Bare-Metal (No OS) or FreeRTOS / Zephyr RTOS for deterministic industrial timing.',
      langs: 'C (Primary Industry Standard), C++, MicroPython, Rust',
      hobbyist: 'C in STM32CubeIDE (HAL/LL) or Arduino C/C++ via STM32duino Core',
      voltage: '3.3 V Logic (many pins are 5 V-tolerant "FT"; always check the datasheet!).',
      caption: 'Figure 5.1D: Full STM32 Pinout (circuito.io style) showing port-bit naming (PA/PB/PC), 12-bit ADC, hardware motor timers (TIM1–TIM4), CAN bus, I2C, SPI, and ST-LINK SWD.',
      tip: '💡 Bare-Metal C Register Tip: STM32 uses memory-mapped port structs! Set PA5 HIGH atomically with GPIOA->BSRR = (1U << 5); and LOW with GPIOA->BSRR = (1U << (5 + 16)); (or HAL_GPIO_WritePin).',
      svg: () => buildCircuitoSvg({
        aria: 'Full STM32 Port Pinout Diagram',
        pcbFill: '#1E3A5F', pcbStroke: '#0284C7',
        chipTitle: 'STM32F4 / F1', chipSub1: 'Arm Cortex-M (32-bit)',
        chipSub2: '72–480 MHz • 3.3V', chipSub3: 'Ports: GPIOA / B / C', chipSub4: 'Built-in ST-LINK SWD',
        footerNote: 'Direct C: GPIOA->BSRR = (1U << 5); (Atomic!)',
        leftPins: [
          { pin: '3V3',  port: 'PWR',  fn: '3.3V Regulated Out',   c: '#DC2626', pc: '#991B1B' },
          { pin: '5V',   port: 'PWR',  fn: '5V USB Power Rail',    c: '#DC2626', pc: '#991B1B' },
          { pin: 'GND',  port: '0V',   fn: 'Common Ground',        c: '#475569', pc: '#1E293B' },
          { pin: 'NRST', port: 'RST',  fn: 'Hardware Reset',       c: '#64748B', pc: '#334155' },
          { pin: 'A0',   port: 'PA0',  fn: 'ADC0 / TIM2_CH1',      c: '#D97706', pc: '#0369A1' },
          { pin: 'A1',   port: 'PA1',  fn: 'ADC1 / TIM2_CH2',      c: '#D97706', pc: '#0369A1' },
          { pin: 'A2',   port: 'PA2',  fn: 'ADC2 / USART2 TX',     c: '#D97706', pc: '#0369A1' },
          { pin: 'A3',   port: 'PA3',  fn: 'ADC3 / USART2 RX',     c: '#D97706', pc: '#0369A1' },
          { pin: 'A4',   port: 'PA4',  fn: 'ADC4 / DAC1 / NSS',    c: '#D97706', pc: '#0369A1' },
          { pin: 'D13',  port: 'PA5',  fn: 'LED / SPI1 SCK',       c: '#7C3AED', pc: '#0369A1' },
          { pin: 'D12',  port: 'PA6',  fn: 'SPI1 MISO / TIM3',     c: '#7C3AED', pc: '#0369A1' },
          { pin: 'D11',  port: 'PA7',  fn: 'SPI1 MOSI / PWM',      c: '#7C3AED', pc: '#0369A1' }
        ],
        rightPins: [
          { pin: 'BTN',  port: 'PC13', fn: 'User Button / LED',    c: '#1E69AA', pc: '#0F766E' },
          { pin: 'D15',  port: 'PB8',  fn: 'I2C1 SCL / CAN RX',    c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D14',  port: 'PB9',  fn: 'I2C1 SDA / CAN TX',    c: '#7C3AED', pc: '#0F766E' },
          { pin: 'D10',  port: 'PB6',  fn: 'I2C1 SCL / TIM4 PWM',  c: '#0F766E', pc: '#0F766E' },
          { pin: 'D9',   port: 'PB7',  fn: 'I2C1 SDA / TIM4 PWM',  c: '#0F766E', pc: '#0F766E' },
          { pin: 'TX1',  port: 'PA9',  fn: 'USART1 TX / TIM1',     c: '#7C3AED', pc: '#0369A1' },
          { pin: 'RX1',  port: 'PA10', fn: 'USART1 RX / TIM1',     c: '#7C3AED', pc: '#0369A1' },
          { pin: 'CAN-', port: 'PA11', fn: 'CAN RX / USB D-',      c: '#7C3AED', pc: '#0369A1' },
          { pin: 'CAN+', port: 'PA12', fn: 'CAN TX / USB D+',      c: '#7C3AED', pc: '#0369A1' },
          { pin: 'PWM',  port: 'PB0',  fn: 'ADC8 / TIM3_CH3 PWM',  c: '#0F766E', pc: '#0F766E' },
          { pin: 'SWD',  port: 'PA13', fn: 'SWDIO Live Debug',     c: '#64748B', pc: '#334155' },
          { pin: 'SWC',  port: 'PA14', fn: 'SWCLK Live Debug',     c: '#64748B', pc: '#334155' }
        ]
      })
    },
    rpi: {
      title: 'Raspberry Pi 4 / 5 (40-Pin GPIO Header: Full Pinout)',
      os: 'Raspberry Pi OS (Debian Linux), a full desktop and terminal OS that also supports Ubuntu Linux.',
      langs: 'Python (Most Popular), C, C++, JavaScript (Node.js), Java, Bash',
      hobbyist: 'Python 3 (using gpiozero, RPi.GPIO, OpenCV, Flask, Node-RED & SQLite)',
      voltage: '3.3 V GPIO Logic (NO built-in Analog ADC; use MCP3008 / ADS1115 or pair with an ESP32).',
      caption: 'Figure 5.1E: Full Raspberry Pi 40-Pin GPIO Pinout (circuito.io style) with odd pins (Left) & Even pins (Right) mapped to Broadcom BCM GPIO numbers used in Python/C.',
      tip: '💡 Python & Linux Tip: Most hobbyists control Raspberry Pi pins in Python 3 using gpiozero (e.g. led = LED(17); led.on()). Remember: Raspberry Pi has NO analog ADC pins, so pair it with an ESP32/Arduino or an I2C ADC module.',
      svg: () => buildCircuitoSvg({
        aria: 'Full Raspberry Pi 40-Pin GPIO Pinout Diagram',
        pcbFill: '#15803D', pcbStroke: '#166534',
        chipTitle: 'Raspberry Pi', chipSub1: 'Quad-Core ARM Linux',
        chipSub2: '40-Pin Header (3.3V)', chipSub3: 'NO Built-in ADC!', chipSub4: 'Python 3 / C / Node-RED',
        footerNote: 'Python: from gpiozero import LED; LED(17).on()',
        leftPins: [
          { pin: 'P01', port: '3.3V',   fn: '3.3V Power Out',      c: '#DC2626', pc: '#991B1B' },
          { pin: 'P03', port: 'GPIO2',  fn: 'I2C1 SDA (Pull-Up)',  c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P05', port: 'GPIO3',  fn: 'I2C1 SCL (Pull-Up)',  c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P07', port: 'GPIO4',  fn: 'GPCLK0 / 1-Wire',     c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P09', port: 'GND',    fn: 'Common Ground (0V)',  c: '#475569', pc: '#1E293B' },
          { pin: 'P11', port: 'GPIO17', fn: 'General Digital GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P13', port: 'GPIO27', fn: 'General Digital GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P15', port: 'GPIO22', fn: 'General Digital GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P19', port: 'GPIO10', fn: 'SPI0 MOSI',           c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P21', port: 'GPIO9',  fn: 'SPI0 MISO',           c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P23', port: 'GPIO11', fn: 'SPI0 SCLK',           c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P33', port: 'GPIO13', fn: 'Hardware PWM1',       c: '#0F766E', pc: '#0369A1' }
        ],
        rightPins: [
          { pin: 'P02', port: '5V',     fn: '5V Power Rail',       c: '#DC2626', pc: '#991B1B' },
          { pin: 'P04', port: '5V',     fn: '5V Power Rail',       c: '#DC2626', pc: '#991B1B' },
          { pin: 'P06', port: 'GND',    fn: 'Common Ground (0V)',  c: '#475569', pc: '#1E293B' },
          { pin: 'P08', port: 'GPIO14', fn: 'UART0 TXD',           c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P10', port: 'GPIO15', fn: 'UART0 RXD',           c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P12', port: 'GPIO18', fn: 'Hardware PWM0 / PCM', c: '#0F766E', pc: '#0369A1' },
          { pin: 'P16', port: 'GPIO23', fn: 'General Digital GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P18', port: 'GPIO24', fn: 'General Digital GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P24', port: 'GPIO8',  fn: 'SPI0 CE0 (Select)',   c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P32', port: 'GPIO12', fn: 'Hardware PWM0',       c: '#0F766E', pc: '#0369A1' },
          { pin: 'P36', port: 'GPIO16', fn: 'General Digital GPIO',c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P40', port: 'GPIO21', fn: 'SPI1 SCLK / PCM',     c: '#7C3AED', pc: '#0F766E' }
        ]
      })
    },
    edgeai: {
      title: 'Edge AI Boards (NVIDIA Jetson Orin Nano & ESP32-S3 TinyML)',
      os: 'Jetson: NVIDIA JetPack (Ubuntu Linux + CUDA/TensorRT) • ESP32-S3: FreeRTOS / Bare-Metal.',
      langs: 'Jetson: Python (PyTorch, OpenCV, YOLO), C++, CUDA • ESP32-S3: C, C++, MicroPython',
      hobbyist: 'Jetson: Python + YOLOv8/OpenCV • ESP32-S3: Arduino C++ + Edge Impulse TinyML',
      voltage: '3.3 V GPIO Logic (Jetson 40-pin header is Raspberry Pi pin-compatible!)',
      caption: 'Figure 5.1F: Full Edge AI Pinout & Interface Map (circuito.io style) covering Jetson 40-Pin GPIO (RPi-compatible) + Dual CSI Camera & ESP32-S3 TinyML triggers.',
      tip: '💡 Factory AI Workflow: Train an AI model in Python (PyTorch / Edge Impulse), run real-time camera or vibration inference on Jetson/ESP32-S3, and drive a 3.3 V GPIO pin (Jetson.GPIO.output / digitalWrite) to fire a reject pusher or stop relay!',
      svg: () => buildCircuitoSvg({
        aria: 'Full Edge AI Controller Pinout Diagram',
        pcbFill: '#0F172A', pcbStroke: '#10B981',
        chipTitle: 'AI GPU / NPU', chipSub1: 'Up to 67 TOPS (Jetson)',
        chipSub2: 'Ubuntu JetPack / TinyML', chipSub3: '3.3V RPi-Compat Header', chipSub4: '2× MIPI CSI Camera',
        footerNote: 'Python: Jetson.GPIO.output(18, GPIO.HIGH)',
        leftPins: [
          { pin: 'P01', port: '3.3V',   fn: '3.3V Power Out',      c: '#DC2626', pc: '#991B1B' },
          { pin: 'P03', port: 'I2C1',   fn: 'I2C SDA (Sensors)',   c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P05', port: 'I2C1',   fn: 'I2C SCL (Sensors)',   c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P07', port: 'AUD_MK', fn: 'GPIO / Audio MCLK',   c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P09', port: 'GND',    fn: 'Common Ground (0V)',  c: '#475569', pc: '#1E293B' },
          { pin: 'P11', port: 'UART1',  fn: 'GPIO / UART RTS',     c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P13', port: 'SPI2',   fn: 'GPIO / SPI2 SCK',     c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P15', port: 'PWM',    fn: 'GPIO / Trigger Out',  c: '#0F766E', pc: '#0369A1' },
          { pin: 'P19', port: 'SPI1',   fn: 'SPI1 MOSI',           c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P21', port: 'SPI1',   fn: 'SPI1 MISO',           c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P33', port: 'PWM1',   fn: 'Hardware PWM1 Out',   c: '#0F766E', pc: '#0369A1' }
        ],
        rightPins: [
          { pin: 'P02', port: '5V',     fn: '5V Power Rail',       c: '#DC2626', pc: '#991B1B' },
          { pin: 'P06', port: 'GND',    fn: 'Common Ground (0V)',  c: '#475569', pc: '#1E293B' },
          { pin: 'P08', port: 'UART1',  fn: 'UART1 TXD (to MCU)',  c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P10', port: 'UART1',  fn: 'UART1 RXD (from MCU)',c: '#7C3AED', pc: '#0F766E' },
          { pin: 'P12', port: 'I2S0',   fn: 'GPIO / Reject Relay', c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P18', port: 'SPI1',   fn: 'GPIO / Andon Light',  c: '#1E69AA', pc: '#0369A1' },
          { pin: 'P32', port: 'PWM0',   fn: 'Hardware PWM0 Out',   c: '#0F766E', pc: '#0369A1' },
          { pin: 'CSI0',port: 'CAM0',   fn: 'MIPI CSI Camera #1',  c: '#7C3AED', pc: '#059669' },
          { pin: 'CSI1',port: 'CAM1',   fn: 'MIPI CSI Camera #2',  c: '#7C3AED', pc: '#059669' },
          { pin: 'ETH', port: 'GbE',    fn: 'Gigabit Factory LAN', c: '#64748B', pc: '#334155' },
          { pin: 'S3',  port: 'TinyML', fn: 'ESP32-S3: C++ AI MCU',c: '#D97706', pc: '#92400E' }
        ]
      })
    }
  };

  function renderBoard(key) {
    const b = BOARDS[key] || BOARDS.uno;
    const metaEl = document.getElementById('t5-board-meta');
    const svgEl = document.getElementById('t5-board-svg-wrap');
    const capEl = document.getElementById('t5-board-caption');
    const tipEl = document.getElementById('t5-board-tip');
    if (!metaEl || !svgEl) return;

    metaEl.innerHTML = `
      <div class="pinout-meta-box"><strong>🖥️ Operating System (OS)</strong>${b.os}</div>
      <div class="pinout-meta-box" style="border-left-color:#0F766E;"><strong>💻 Supported Languages</strong>${b.langs}</div>
      <div class="pinout-meta-box" style="border-left-color:#D97706;"><strong>⭐ Most Hobbyists Use</strong>${b.hobbyist}</div>
      <div class="pinout-meta-box" style="border-left-color:#DC2626;"><strong>⚡ Voltage &amp; Electrical Spec</strong>${b.voltage}</div>
    `;
    svgEl.innerHTML = b.svg();
    if (capEl) capEl.innerHTML = `<strong>${b.title}:</strong> ${b.caption}`;
    if (tipEl) tipEl.textContent = b.tip;
  }

  function init() {
    const explorer = document.getElementById('t5-pinout-explorer');
    if (!explorer) return;
    const btns = explorer.querySelectorAll('.pinout-tab-btn');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderBoard(btn.getAttribute('data-board'));
      });
    });
    renderBoard('uno');
  }

  // ---- INTERACTIVE 5-ACTIVITY TINKERCAD / WOKWI VIRTUAL PRACTICE DECK ----
  const SIM_LABS = {
    led: {
      title: 'Lab 1: "Hello Hardware" (LED Blink & Serial Monitor)',
      badge: 'Beginner • Tinkercad UNO / Wokwi UNO & ESP32',
      simUrl: 'https://wokwi.com/projects/new/arduino-uno',
      simLabel: '⚡ Try in Wokwi (UNO)',
      parts: 'Arduino UNO (or ESP32), 1× LED, 1× 220 Ω Resistor, Jumper Wires',
      wiring: [
        'Connect <strong>Pin 13</strong> (or built-in LED) &rarr; <strong>220 Ω Resistor</strong> &rarr; <strong>LED Anode (+)</strong> (longer leg).',
        'Connect <strong>LED Cathode (-)</strong> (flat edge) &rarr; <strong>GND</strong>.',
        'Open <strong>Serial Monitor (9600 baud)</strong> and press <strong>Start Simulation</strong>.'
      ],
      code: `// Lab 1: Hello Hardware (Tinkercad Arduino UNO & Wokwi)
const int LED_PIN = 13;
int cycleCount = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
  Serial.println("Controller Ready! Starting LED test...");
}

void loop() {
  cycleCount++;
  digitalWrite(LED_PIN, HIGH);
  Serial.print("Cycle "); Serial.print(cycleCount); Serial.println(": LED ON");
  delay(1000);

  digitalWrite(LED_PIN, LOW);
  Serial.println("LED OFF");
  delay(1000);
}`,
      challenge: '🎯 Mini Challenge: Change delay(1000) to delay(250) for a fast machine-warning strobe, and print "MAINTENANCE CHECK!" when cycleCount >= 5.'
    },
    temp: {
      title: 'Lab 2: Smart Temperature & Cooling Fan Controller (Hysteresis 30/27 °C)',
      badge: 'Thermal & Machinery • Tinkercad (TMP36) / Wokwi (Pot/DHT)',
      simUrl: 'https://www.tinkercad.com/circuits',
      simLabel: '🟢 Try in Tinkercad Circuits',
      parts: 'Arduino UNO, TMP36 Temperature Sensor, DC Fan/LED (Fan Indicator), 220 Ω Resistor',
      wiring: [
        '<strong>TMP36 Sensor:</strong> Left pin &rarr; <code>5V</code>, Middle (Vout) &rarr; <code>A0</code>, Right pin &rarr; <code>GND</code>.',
        '<strong>Cooling Fan / Relay Indicator:</strong> <code>Pin 8</code> &rarr; 220 Ω Resistor &rarr; Green LED (or Relay IN) &rarr; <code>GND</code>.',
        'Click the TMP36 during simulation and drag its temperature slider from 20 °C to 40 °C!'
      ],
      code: `// Lab 2: Hysteresis Cooling Fan Control (ON >= 30 C, OFF <= 27 C)
const int TEMP_PIN = A0;
const int FAN_PIN  = 8;
bool fanOn = false;

void setup() {
  pinMode(FAN_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(TEMP_PIN);                // 0..1023
  float voltage = raw * (5.0 / 1023.0);          // Convert to Volts
  float tempC = (voltage - 0.5) * 100.0;         // TMP36 formula

  if (!fanOn && tempC >= 30.0) fanOn = true;     // Hysteresis upper limit
  else if (fanOn && tempC <= 27.0) fanOn = false;// Hysteresis lower limit

  digitalWrite(FAN_PIN, fanOn ? HIGH : LOW);
  Serial.print("Temp: "); Serial.print(tempC, 1);
  Serial.print(" C | Fan: "); Serial.println(fanOn ? "ON" : "OFF");
  delay(500);
}`,
      challenge: '🎯 Mini Challenge: Add a Red Overheat Alarm LED on Pin 9 and a Piezo Buzzer on Pin 6 that activate whenever tempC >= 38.0 °C!'
    },
    ultra: {
      title: 'Lab 3: Ultrasonic Machine Safety Guard + Buzzer Alarm (HC-SR04)',
      badge: 'Machine Safety • Tinkercad & Wokwi',
      simUrl: 'https://wokwi.com/projects/new/arduino-uno',
      simLabel: '⚡ Try in Wokwi (Add HC-SR04 + Buzzer)',
      parts: 'Arduino UNO, HC-SR04 Ultrasonic Sensor, Piezo Buzzer, Red LED + 220 Ω Resistor',
      wiring: [
        '<strong>HC-SR04:</strong> <code>VCC</code> &rarr; <code>5V</code>, <code>GND</code> &rarr; <code>GND</code>, <code>TRIG</code> &rarr; <code>Pin 9</code>, <code>ECHO</code> &rarr; <code>Pin 10</code>.',
        '<strong>Piezo Buzzer:</strong> Positive (<code>+</code>) &rarr; <code>Pin 6</code>, Negative (<code>-</code>) &rarr; <code>GND</code>.',
        '<strong>Red Danger LED:</strong> <code>Pin 7</code> &rarr; 220 Ω &rarr; LED &rarr; <code>GND</code>. Drag the virtual object closer than 20 cm!'
      ],
      code: `// Lab 3: Ultrasonic Proximity Safety Guard + Buzzer Alarm
const int TRIG_PIN = 9, ECHO_PIN = 10;
const int BUZZER_PIN = 6, RED_LED = 7;

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(RED_LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  long duration = pulseIn(ECHO_PIN, HIGH, 30000);
  float distCm = (duration * 0.0343) / 2.0;

  if (distCm > 0 && distCm < 20.0) {
    digitalWrite(RED_LED, HIGH);
    tone(BUZZER_PIN, 1000);                      // 1 kHz warning alarm
    Serial.print("SAFETY STOP! Hand at "); Serial.print(distCm, 1); Serial.println(" cm");
  } else {
    digitalWrite(RED_LED, LOW);
    noTone(BUZZER_PIN);
    Serial.print("Safe Zone: "); Serial.print(distCm, 1); Serial.println(" cm");
  }
  delay(250);
}`,
      challenge: '🎯 Mini Challenge: Add a Yellow Caution LED on Pin 5 for 20–40 cm (slow beep) and keep Red + continuous alarm for < 20 cm!'
    },
    motor: {
      title: 'Lab 4: DC Motor / Fan PWM Speed Control (Potentiometer + Transistor)',
      badge: 'Mechanical Drive Control • Tinkercad Circuits',
      simUrl: 'https://www.tinkercad.com/circuits',
      simLabel: '🟢 Try in Tinkercad (Add DC Motor + NPN)',
      parts: 'Arduino UNO, 10 kΩ Potentiometer, NPN Transistor (2N2222 / TIP120), 1 kΩ Base Resistor, Flyback Diode (1N4007), DC Motor',
      wiring: [
        '<strong>Potentiometer:</strong> Outer pins to <code>5V</code> and <code>GND</code>; middle wiper pin to <code>A0</code>.',
        '<strong>PWM Pin 5</strong> &rarr; <code>1 kΩ</code> resistor &rarr; NPN Transistor <strong>Base</strong> (never drive a motor directly from a GPIO pin!).',
        '<strong>DC Motor:</strong> Connect between external <code>5V/9V</code> supply and Transistor <strong>Collector</strong> (with flyback diode across motor); <strong>Emitter</strong> &rarr; <code>GND</code>.'
      ],
      code: `// Lab 4: PWM DC Fan / Motor Speed Control via Potentiometer
const int POT_PIN = A0;
const int MOTOR_PWM = 5;   // Must use a ~PWM pin!

void setup() {
  pinMode(MOTOR_PWM, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(POT_PIN);                 // 0..1023
  int pwmVal = map(raw, 0, 1023, 0, 255);        // Scale to 8-bit PWM
  int speedPct = map(pwmVal, 0, 255, 0, 100);

  analogWrite(MOTOR_PWM, pwmVal);
  Serial.print("Speed: "); Serial.print(speedPct);
  Serial.print("% (PWM="); Serial.print(pwmVal); Serial.println(")");
  delay(200);
}`,
      challenge: '🎯 Mini Challenge: Add an Emergency Stop push button on Pin 2 (INPUT_PULLUP) that immediately sets analogWrite(MOTOR_PWM, 0) when pressed!'
    },
    conveyor: {
      title: 'Lab 5: Conveyor Part Counter & Reject Pusher (Button + Servo + Buzzer)',
      badge: 'Workshop & Line Automation • Tinkercad & Wokwi',
      simUrl: 'https://wokwi.com/projects/new/arduino-uno',
      simLabel: '⚡ Try in Wokwi (Add Servo + Button + Buzzer)',
      parts: 'Arduino UNO, Push Button (simulates IR Part Sensor), Micro Servo (SG90), Piezo Buzzer',
      wiring: [
        '<strong>Part Sensor Button:</strong> One side &rarr; <code>Pin 2</code>, other side &rarr; <code>GND</code> (uses internal <code>INPUT_PULLUP</code>).',
        '<strong>Reject Servo (SG90):</strong> Red &rarr; <code>5V</code>, Brown &rarr; <code>GND</code>, Orange Signal &rarr; <code>Pin 9</code>.',
        '<strong>Batch Buzzer:</strong> Positive &rarr; <code>Pin 6</code>, Negative &rarr; <code>GND</code>.'
      ],
      code: `// Lab 5: Conveyor Part Counter + Reject Servo + Batch Buzzer
#include <Servo.h>
Servo pusher;
const int SENSOR_PIN = 2, BUZZER_PIN = 6;
int partCount = 0;

void setup() {
  pinMode(SENSOR_PIN, INPUT_PULLUP);
  pinMode(BUZZER_PIN, OUTPUT);
  pusher.attach(9);
  pusher.write(0);                               // Home position
  Serial.begin(9600);
  Serial.println("Conveyor Counter Ready...");
}

void loop() {
  if (digitalRead(SENSOR_PIN) == LOW) {          // Part detected!
    partCount++;
    Serial.print("Part Counted: #"); Serial.println(partCount);
    if (partCount % 5 == 0) {                    // Every 5th part = batch check
      tone(BUZZER_PIN, 1200, 200);
      pusher.write(90); delay(500);              // Divert sample part
      pusher.write(0);
      Serial.println(">> Batch Sample Diverted!");
    }
    delay(350);                                  // Debounce delay
  }
}`,
      challenge: '🎯 Mini Challenge: Add a second "Defect Sensor" button on Pin 3 that immediately triggers the reject servo and increments a separate rejectCount variable!'
    }
  };

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderSimLab(key) {
    const lab = SIM_LABS[key] || SIM_LABS.led;
    const box = document.getElementById('t5-sim-lab-body');
    if (!box) return;
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
        <div>
          <strong style="font-size:1rem;color:#14304E;">${lab.title}</strong><br>
          <span class="board-card-badge" style="margin-top:0.25rem;">${lab.badge}</span>
        </div>
        <a href="${lab.simUrl}" target="_blank" rel="noopener noreferrer" class="btn-online-compiler" style="text-decoration:none;">${lab.simLabel}</a>
      </div>
      <div style="font-size:0.85rem;color:#334155;margin-bottom:0.5rem;"><strong>🧰 Virtual Components Needed:</strong> ${lab.parts}</div>
      <ol style="margin:0 0 0.75rem 1.25rem;font-size:0.84rem;line-height:1.55;color:#1E293B;">
        ${lab.wiring.map(w => `<li>${w}</li>`).join('')}
      </ol>
      <div class="code-block-wrapper" style="margin:0.5rem 0 0.75rem;">
        <div class="code-block-header">
          <div class="code-block-title">${lab.title} <span class="badge-board">Board-specific, not ISO C</span></div>
          <div class="code-actions">
            <button type="button" class="btn-copy-code" id="t5-sim-copy-btn">Copy Code</button>
          </div>
        </div>
        <pre class="code-pre"><code id="t5-sim-code-el">${escHtml(lab.code)}</code></pre>
      </div>
      <div style="background:#EFF6FC;border-left:4px solid #1E69AA;padding:0.65rem 0.85rem;border-radius:6px;font-size:0.84rem;color:#14304E;">
        <strong>${lab.challenge}</strong>
      </div>
    `;
    const copyBtn = document.getElementById('t5-sim-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(lab.code).then(() => {
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy Code'; }, 1400);
        }).catch(() => {});
      });
    }
  }

  function initSimLabs() {
    const deck = document.getElementById('t5-sim-deck');
    if (!deck) return;
    const btns = deck.querySelectorAll('.sim-lab-tab');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderSimLab(btn.getAttribute('data-sim-lab'));
      });
    });
    renderSimLab('led');
  }

  function bootAll() {
    init();
    initSimLabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAll);
  } else {
    bootAll();
  }
})();
