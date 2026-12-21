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

  const BOARDS = {
    uno: {
      title: 'Arduino UNO (ATmega328P — Full Port Register Pinout)',
      os: 'None (Bare-Metal) — runs your C/C++ firmware directly from Flash memory in milliseconds.',
      langs: 'C (AVR Port Registers), C++ (Arduino), Assembly',
      hobbyist: 'Arduino C/C++ in Arduino IDE (or Bare-Metal C with DDRx/PORTx/PINx registers)',
      voltage: '5.0 V Logic (Max 20 mA safe continuous per GPIO pin)',
      caption: 'Figure 5.1A: Full Arduino UNO Pinout (circuito.io style) — Every individual pin mapped to its ATmega328P Port Register (PORTB PB0–PB5, PORTC PC0–PC5, PORTD PD0–PD7), PWM (~), Interrupts, SPI, I2C, and UART.',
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
      title: 'NodeMCU (ESP8266 ESP-12E)',
      os: 'Bare-Metal / Non-OS SDK (built-in Wi-Fi TCP/IP stack).',
      langs: 'C, C++ (Arduino Core), MicroPython, Lua',
      hobbyist: 'Arduino C/C++ in Arduino IDE (using ESP8266WiFi & ESP8266WebServer)',
      voltage: '3.3 V Logic ONLY (Max 12 mA per pin — never feed 5 V directly!)',
      caption: 'Figure 5.1B: NodeMCU ESP8266 Pinout — Printed labels (D0–D8) map to internal GPIO numbers (e.g. D1 = GPIO5, D2 = GPIO4).',
      tip: '💡 Lab Tip: Printed pin numbers (D1, D2) are NOT the same as GPIO numbers! Safest general-purpose pins for sensors & relays are D1 (GPIO5), D2 (GPIO4), D5 (GPIO14), D6 (GPIO12), and D7 (GPIO13).',
      svg: () => `
        <svg viewBox="0 0 780 340" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="NodeMCU ESP8266 Pinout Diagram">
          ${LEGEND}
          <rect x="285" y="56" width="210" height="266" rx="12" fill="#1E293B" stroke="#0F172A" stroke-width="3"/>
          <rect x="320" y="72" width="140" height="92" rx="6" fill="#CBD5E1" stroke="#64748B"/>
          <text x="390" y="112" fill="#0F172A" font-size="13" font-weight="800" text-anchor="middle">ESP-12E</text>
          <text x="390" y="130" fill="#475569" font-size="10" font-weight="700" text-anchor="middle">Wi-Fi 2.4 GHz • 80 MHz</text>
          <text x="390" y="146" fill="#0F766E" font-size="9.5" font-weight="700" text-anchor="middle">3.3 V LOGIC ONLY</text>
          <rect x="355" y="294" width="70" height="28" rx="4" fill="#94A3B8"/>
          <text x="390" y="312" fill="#0F172A" font-size="9.5" font-weight="800" text-anchor="middle">Micro-USB</text>
          ${makePinRows(18, 68, 30, 250, [
            { c: '#D97706', t: 'A0 (Single 10-bit ADC • Max 3.3V)' },
            { c: '#475569', t: 'GND (0V Common Ground)' },
            { c: '#DC2626', t: '3V3 (3.3V Regulated Power Out)' },
            { c: '#DC2626', t: 'VIN (5V USB Power Supply)' },
            { c: '#64748B', t: 'RST / EN (Hardware Reset / Enable)' },
            { c: '#7C3AED', t: 'TX (GPIO1) / RX (GPIO3) — UART' }
          ])}
          ${makePinRows(512, 68, 28, 250, [
            { c: '#1E69AA', t: 'D0 = GPIO16 (Deep-Sleep Wake)' },
            { c: '#7C3AED', t: 'D1 = GPIO5 (I2C SCL • Safe GPIO)' },
            { c: '#7C3AED', t: 'D2 = GPIO4 (I2C SDA • Safe GPIO)' },
            { c: '#1E69AA', t: 'D4 = GPIO2 (Built-in LED • Boot Pin)' },
            { c: '#0F766E', t: 'D5 = GPIO14 (PWM / SPI SCK • Safe)' },
            { c: '#0F766E', t: 'D6 = GPIO12 (PWM / SPI MISO • Safe)' },
            { c: '#0F766E', t: 'D7 = GPIO13 (PWM / SPI MOSI • Safe)' }
          ])}
        </svg>`
    },
    esp32: {
      title: 'ESP32 DevKit V1 (Dual-Core Wi-Fi + BLE)',
      os: 'FreeRTOS (Real-Time OS built into ESP-IDF & Arduino Core — supports dual-core tasks).',
      langs: 'C, C++ (Arduino / ESP-IDF), MicroPython, Rust',
      hobbyist: 'Arduino C/C++ in Arduino IDE (or MicroPython with Thonny IDE)',
      voltage: '3.3 V Logic ONLY (18× 12-bit ADC channels, 0–4095 resolution)',
      caption: 'Figure 5.1C: ESP32 DevKit Pinout — Flexible GPIO matrix with 12-bit ADC, hardware PWM, I2C (GPIO21/22), SPI, and dual-core Wi-Fi/BLE.',
      tip: '💡 Lab Tip: GPIO34, 35, 36 (VP), and 39 (VN) are INPUT-ONLY (great for analog sensors, cannot drive LEDs). Never use GPIO6–11 (connected to internal Flash memory).',
      svg: () => `
        <svg viewBox="0 0 780 340" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="ESP32 DevKit Pinout Diagram">
          ${LEGEND}
          <rect x="285" y="56" width="210" height="266" rx="12" fill="#0F172A" stroke="#334155" stroke-width="3"/>
          <rect x="320" y="72" width="140" height="96" rx="6" fill="#CBD5E1" stroke="#64748B"/>
          <text x="390" y="108" fill="#0F172A" font-size="12.5" font-weight="800" text-anchor="middle">ESP-WROOM-32</text>
          <text x="390" y="126" fill="#0F766E" font-size="10" font-weight="800" text-anchor="middle">Dual-Core 240 MHz</text>
          <text x="390" y="142" fill="#475569" font-size="9.5" font-weight="700" text-anchor="middle">Wi-Fi + Bluetooth / BLE</text>
          <rect x="355" y="294" width="70" height="28" rx="4" fill="#94A3B8"/>
          <text x="390" y="312" fill="#0F172A" font-size="9.5" font-weight="800" text-anchor="middle">USB-C / Micro</text>
          ${makePinRows(18, 68, 28, 250, [
            { c: '#DC2626', t: '3V3 (3.3V Out) • VIN (5V Input)' },
            { c: '#475569', t: 'GND (0V Common Ground)' },
            { c: '#64748B', t: 'EN (Reset Button / Chip Enable)' },
            { c: '#D97706', t: 'GPIO36 (VP), 39 (VN) — Input Only ADC' },
            { c: '#D97706', t: 'GPIO34, 35 — Input Only 12-bit ADC' },
            { c: '#D97706', t: 'GPIO32, 33 — ADC1 + Touch + PWM' },
            { c: '#0F766E', t: 'GPIO25, 26 (DAC Analog Out) • 27, 14' }
          ])}
          ${makePinRows(512, 68, 28, 250, [
            { c: '#7C3AED', t: 'GPIO23 (MOSI) • GPIO19 (MISO)' },
            { c: '#7C3AED', t: 'GPIO22 (I2C SCL) • GPIO21 (I2C SDA)' },
            { c: '#7C3AED', t: 'GPIO18 (SPI SCK) • GPIO5 (SPI SS)' },
            { c: '#7C3AED', t: 'TX2 (GPIO17) / RX2 (GPIO16) — UART2' },
            { c: '#0F766E', t: 'GPIO4, 13, 16, 17 (Safe PWM / GPIO)' },
            { c: '#1E69AA', t: 'GPIO2 (Built-in Blue LED)' },
            { c: '#7C3AED', t: 'TX0 (GPIO1) / RX0 (GPIO3) — USB Serial' }
          ])}
        </svg>`
    },
    stm32: {
      title: 'STM32 (Nucleo-64 / Blue Pill — Arm Cortex-M)',
      os: 'Bare-Metal (No OS) or FreeRTOS / Zephyr RTOS for deterministic industrial timing.',
      langs: 'C (Primary Industry Standard), C++, MicroPython, Rust',
      hobbyist: 'C in STM32CubeIDE (HAL/LL) or Arduino C/C++ via STM32duino Core',
      voltage: '3.3 V Logic (many pins are 5 V-tolerant "FT" — check datasheet!)',
      caption: 'Figure 5.1D: STM32 Pinout — Organized by Ports (PA0–PA15, PB0–PB15, PC13–PC15) with built-in hardware timers, CAN bus, and ST-LINK SWD.',
      tip: '💡 Industry Tip: Unlike Arduino pin numbers (2, 3, 4), STM32 names pins by Port + Bit (e.g. PA5 = Port A Bit 5, PC13 = onboard LED). Nucleo boards also include Arduino UNO-compatible headers!',
      svg: () => `
        <svg viewBox="0 0 780 340" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="STM32 Pinout Diagram">
          ${LEGEND}
          <rect x="285" y="56" width="210" height="266" rx="12" fill="#F1F5F9" stroke="#0284C7" stroke-width="3"/>
          <rect x="315" y="68" width="150" height="44" rx="5" fill="#0369A1"/>
          <text x="390" y="94" fill="#FFFFFF" font-size="11" font-weight="800" text-anchor="middle">Built-in ST-LINK (SWD)</text>
          <rect x="335" y="138" width="110" height="110" rx="6" fill="#1E293B" stroke="#64748B"/>
          <text x="390" y="185" fill="#FFFFFF" font-size="12.5" font-weight="800" text-anchor="middle">STM32</text>
          <text x="390" y="203" fill="#38BDF8" font-size="10" font-weight="700" text-anchor="middle">Arm Cortex-M4</text>
          <text x="390" y="219" fill="#94A3B8" font-size="9" text-anchor="middle">32-bit • 72–480 MHz</text>
          ${makePinRows(18, 68, 28, 250, [
            { c: '#DC2626', t: '3V3 / 5V / VIN Power Rails' },
            { c: '#475569', t: 'GND (0V Common Ground)' },
            { c: '#D97706', t: 'PA0 – PA7 (12-bit Fast ADC Channels)' },
            { c: '#0F766E', t: 'TIM1 / TIM2 / TIM3 (Motor PWM Pins)' },
            { c: '#7C3AED', t: 'PA9 (USART1 TX) / PA10 (USART1 RX)' },
            { c: '#7C3AED', t: 'PA11 (CAN RX) / PA12 (CAN TX)' },
            { c: '#1E69AA', t: 'PC13 (User Button / Onboard LED)' }
          ])}
          ${makePinRows(512, 68, 28, 250, [
            { c: '#7C3AED', t: 'PB6 (I2C1 SCL) / PB7 (I2C1 SDA)' },
            { c: '#7C3AED', t: 'PA5 (SPI1 SCK) • PA6 (MISO) • PA7 (MOSI)' },
            { c: '#0F766E', t: 'PB0, PB1, PB8, PB9 (Hardware PWM)' },
            { c: '#1E69AA', t: 'PA5 (Nucleo Built-in Green LED)' },
            { c: '#64748B', t: 'SWDIO / SWCLK (Live Hardware Debug)' },
            { c: '#64748B', t: 'NRST (Hardware Reset Pin)' },
            { c: '#1E69AA', t: 'Arduino UNO Shield Compatible Headers' }
          ])}
        </svg>`
    },
    rpi: {
      title: 'Raspberry Pi 4 / 5 (Single-Board Computer — SBC)',
      os: 'Raspberry Pi OS (Debian Linux) — full desktop/terminal OS (also supports Ubuntu Linux).',
      langs: 'Python (Most Popular), C, C++, JavaScript (Node.js), Java, Bash',
      hobbyist: 'Python 3 (using gpiozero, RPi.GPIO, OpenCV, Flask, Node-RED & SQLite)',
      voltage: '3.3 V GPIO Logic (NO built-in Analog ADC — use MCP3008 or ESP32 for analog!)',
      caption: 'Figure 5.1E: Raspberry Pi 40-Pin GPIO Header — Physical pin numbers (1–40) vs. Broadcom BCM GPIO numbers used in Python/C.',
      tip: '💡 Crucial Difference: Raspberry Pi is a full Linux computer, so most hobbyists code it in Python 3! It has NO built-in analog (ADC) pins — connect an I2C ADC (ADS1115) or pair it with an ESP32/Arduino over USB/MQTT.',
      svg: () => `
        <svg viewBox="0 0 780 340" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="Raspberry Pi 40-Pin GPIO Pinout Diagram">
          ${LEGEND}
          <rect x="285" y="56" width="210" height="266" rx="12" fill="#15803D" stroke="#166534" stroke-width="3"/>
          <rect x="330" y="96" width="120" height="100" rx="6" fill="#CBD5E1" stroke="#475569"/>
          <text x="390" y="138" fill="#0F172A" font-size="12" font-weight="800" text-anchor="middle">Quad-Core ARM</text>
          <text x="390" y="156" fill="#166534" font-size="10" font-weight="800" text-anchor="middle">Linux SBC</text>
          <text x="390" y="173" fill="#475569" font-size="9" font-weight="700" text-anchor="middle">4–8 GB RAM • HDMI</text>
          <rect x="305" y="236" width="170" height="62" rx="6" fill="#14532D"/>
          <text x="390" y="261" fill="#DCFCE7" font-size="10.5" font-weight="800" text-anchor="middle">40-Pin GPIO Header</text>
          <text x="390" y="280" fill="#FFE6A8" font-size="9.2" font-weight="700" text-anchor="middle">3.3V Logic • No Built-in ADC</text>
          ${makePinRows(18, 68, 28, 250, [
            { c: '#DC2626', t: 'Pin 1 & 17: 3.3V Power Out' },
            { c: '#DC2626', t: 'Pin 2 & 4: 5V Power Rail' },
            { c: '#475569', t: 'Pin 6, 9, 14, 20, 25, 30, 34, 39: GND' },
            { c: '#7C3AED', t: 'Pin 3 (GPIO2 SDA) • Pin 5 (GPIO3 SCL)' },
            { c: '#7C3AED', t: 'Pin 8 (GPIO14 TX) • Pin 10 (GPIO15 RX)' },
            { c: '#1E69AA', t: 'Pin 7, 11, 13, 15 (GPIO4, 17, 27, 22)' },
            { c: '#0F766E', t: 'Pin 12 (GPIO18) • Pin 32 (GPIO12 PWM)' }
          ])}
          ${makePinRows(512, 68, 28, 250, [
            { c: '#7C3AED', t: 'Pin 19 (MOSI) • Pin 21 (MISO) — SPI0' },
            { c: '#7C3AED', t: 'Pin 23 (SCLK) • Pin 24 (CE0) — SPI0' },
            { c: '#0F766E', t: 'Pin 33 (GPIO13) • Pin 35 (GPIO19 PWM)' },
            { c: '#1E69AA', t: 'Pin 16, 18, 22, 29, 31, 36, 37 (GPIO)' },
            { c: '#64748B', t: 'Ports: 4× USB, Gigabit LAN, 2× HDMI' },
            { c: '#64748B', t: 'Camera (CSI) & Display (DSI) Ribbons' },
            { c: '#0F766E', t: 'PCIe Slot (RPi 5) for Hailo AI HAT+' }
          ])}
        </svg>`
    },
    edgeai: {
      title: 'Edge AI Boards (NVIDIA Jetson Orin Nano & ESP32-S3 TinyML)',
      os: 'Jetson: NVIDIA JetPack (Ubuntu Linux + CUDA/TensorRT) • ESP32-S3: FreeRTOS / Bare-Metal.',
      langs: 'Jetson: Python (PyTorch, OpenCV, YOLO), C++, CUDA • ESP32-S3: C, C++, MicroPython',
      hobbyist: 'Jetson: Python + YOLOv8/OpenCV • ESP32-S3: Arduino C++ + Edge Impulse TinyML',
      voltage: '3.3 V GPIO Logic (Jetson 40-pin header is Raspberry Pi pin-compatible!)',
      caption: 'Figure 5.1F: Edge AI Controller Architecture — Combining high-speed CSI camera vision / GPU inference (Jetson) or TinyML vibration AI (ESP32-S3) with 3.3 V GPIO triggers.',
      tip: '💡 Factory AI Workflow: Most hobbyists & engineers train an AI model in Python (PyTorch / Edge Impulse), run real-time camera/vibration inference on Jetson or ESP32-S3, and trigger a 3.3 V GPIO pin to fire a reject pusher or safety stop relay!',
      svg: () => `
        <svg viewBox="0 0 780 340" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="Edge AI Controller Pinout and Architecture Diagram">
          ${LEGEND}
          <rect x="278" y="56" width="224" height="266" rx="12" fill="#0F172A" stroke="#10B981" stroke-width="3"/>
          <circle cx="390" cy="152" r="52" fill="#1E293B" stroke="#10B981" stroke-width="3"/>
          <text x="390" y="146" fill="#34D399" font-size="13" font-weight="800" text-anchor="middle">AI GPU / NPU</text>
          <text x="390" y="164" fill="#FFFFFF" font-size="10" font-weight="700" text-anchor="middle">Up to 67 TOPS</text>
          <rect x="302" y="224" width="176" height="78" rx="6" fill="#064E3B"/>
          <text x="390" y="247" fill="#A7F3D0" font-size="10.5" font-weight="800" text-anchor="middle">Jetson Orin Nano (Linux)</text>
          <text x="390" y="265" fill="#E2E8F0" font-size="9.2" text-anchor="middle">or ESP32-S3 TinyML (C/C++)</text>
          <text x="390" y="284" fill="#FDE68A" font-size="9.2" font-weight="700" text-anchor="middle">3.3V GPIO • RPi-Compatible Header</text>
          ${makePinRows(18, 68, 28, 244, [
            { c: '#DC2626', t: 'Pin 1/17 (3.3V) • Pin 2/4 (5V)' },
            { c: '#475569', t: 'GND (0V Common Ground)' },
            { c: '#7C3AED', t: '2× MIPI CSI-2 High-Speed Camera Ports' },
            { c: '#7C3AED', t: 'I2C (Pin 3 SDA / Pin 5 SCL)' },
            { c: '#7C3AED', t: 'UART (Pin 8 TX / Pin 10 RX)' },
            { c: '#0F766E', t: 'Pin 32 & 33 (Hardware PWM Output)' },
            { c: '#1E69AA', t: '3.3V GPIO &rarr; Trigger Relay / Andon' }
          ])}
          ${makePinRows(518, 68, 28, 244, [
            { c: '#0F766E', t: 'Jetson OS: Ubuntu Linux (JetPack)' },
            { c: '#1E69AA', t: 'Hobbyist Choice: Python + YOLO / OpenCV' },
            { c: '#7C3AED', t: 'ESP32-S3 OS: FreeRTOS / Bare-Metal' },
            { c: '#1E69AA', t: 'ESP32-S3 Choice: C++ + Edge Impulse' },
            { c: '#D97706', t: 'DKM AI: Motor Bearing Vibration Fault' },
            { c: '#D97706', t: 'DTP AI: Conveyor Defect & PPE Vision' },
            { c: '#64748B', t: 'Gigabit LAN, USB 3.2, DisplayPort, NVMe' }
          ])}
        </svg>`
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
    if (capEl) capEl.innerHTML = `<strong>${b.title}</strong> — ${b.caption}`;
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
      title: 'Lab 1: "Hello Hardware" — LED Blink & Serial Monitor',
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
      badge: 'DKM Mechanical • Tinkercad (TMP36) / Wokwi (Pot/DHT)',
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
      badge: 'DTP Manufacturing • Tinkercad & Wokwi',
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
      badge: 'DKM & DTP • Tinkercad Circuits',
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
      badge: 'DTP Manufacturing Automation • Tinkercad & Wokwi',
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
