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
      title: 'Arduino UNO (ATmega328P / UNO R4)',
      os: 'None (Bare-Metal) — runs your C/C++ firmware directly from Flash memory in milliseconds.',
      langs: 'C, C++ (Arduino), Assembly',
      hobbyist: 'Arduino C/C++ in Arduino IDE (or Tinkercad / Wokwi for beginners)',
      voltage: '5.0 V Logic (Max 20 mA safe continuous per GPIO pin)',
      caption: 'Figure 5.1A: Arduino UNO Pinout — 14 Digital I/O pins (6 PWM), 6 Analog 10-bit ADC pins, I2C (A4/A5), SPI (D10-D13), and UART (D0/D1).',
      tip: '💡 Lab Tip: Avoid connecting sensors to D0 (RX) and D1 (TX) because they are shared with the USB upload cable. Use D2–D13 for digital sensors/LEDs and A0–A5 for analog sensors.',
      svg: () => `
        <svg viewBox="0 0 780 340" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,Segoe UI,sans-serif;" role="img" aria-label="Arduino UNO Pinout Diagram">
          ${LEGEND}
          <rect x="275" y="56" width="230" height="266" rx="12" fill="#0E7490" stroke="#155E75" stroke-width="3"/>
          <rect x="300" y="48" width="60" height="28" rx="4" fill="#CBD5E1" stroke="#64748B"/>
          <text x="330" y="66" fill="#0F172A" font-size="10" font-weight="800" text-anchor="middle">USB</text>
          <rect x="424" y="48" width="54" height="28" rx="4" fill="#1E293B"/>
          <text x="451" y="66" fill="#E2E8F0" font-size="9.5" font-weight="700" text-anchor="middle">7-12V</text>
          <rect x="342" y="128" width="96" height="136" rx="6" fill="#1E293B" stroke="#94A3B8"/>
          <text x="390" y="184" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">ATmega328P</text>
          <text x="390" y="202" fill="#BAE6FD" font-size="10.5" font-weight="700" text-anchor="middle">5V • 16 MHz</text>
          <text x="390" y="220" fill="#94A3B8" font-size="9.5" text-anchor="middle">32 KB Flash • 2 KB RAM</text>
          ${makePinRows(18, 68, 28, 240, [
            { c: '#DC2626', t: '3.3V / 5V Regulated Power Out' },
            { c: '#475569', t: 'GND (0V Common Ground)' },
            { c: '#DC2626', t: 'VIN (External 7–12V DC Input)' },
            { c: '#64748B', t: 'RESET (Restart Firmware)' },
            { c: '#D97706', t: 'A0 – A3 (10-bit ADC: 0..1023)' },
            { c: '#7C3AED', t: 'A4 (SDA — I2C Data / Analog)' },
            { c: '#7C3AED', t: 'A5 (SCL — I2C Clock / Analog)' }
          ])}
          ${makePinRows(522, 68, 28, 240, [
            { c: '#7C3AED', t: 'D13 (Built-in LED / SPI SCK)' },
            { c: '#7C3AED', t: 'D12 (MISO) • ~D11 (MOSI) • ~D10 (SS)' },
            { c: '#0F766E', t: '~D9, ~D6, ~D5 (Hardware PWM)' },
            { c: '#1E69AA', t: 'D8, D7, D4 (General Digital GPIO)' },
            { c: '#0F766E', t: '~D3 (PWM + Interrupt INT1)' },
            { c: '#1E69AA', t: 'D2 (Digital + Interrupt INT0)' },
            { c: '#7C3AED', t: 'D1 (TX) / D0 (RX — USB UART)' }
          ])}
        </svg>`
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
