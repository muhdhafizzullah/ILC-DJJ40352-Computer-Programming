/**
 * Global Client-Side Search Index for DJJ40352 C Programming
 * Politeknik Merlimau Melaka
 */
const DJM_SEARCH_INDEX = [
  {
    "topic": "Topic 1",
    "title": "1.1 Programming Concepts & Terminology",
    "url": "topic1.html#sec-1-1",
    "snippet": "Problem analysis, algorithm design, coding, testing, compiler, source code, high-level language C.",
    "keywords": "algorithm compiler high-level language source code machine code"
  },
  {
    "topic": "Topic 1",
    "title": "1.2 Problem Solving & Design Tools",
    "url": "topic1.html#sec-1-2",
    "snippet": "IPO Chart, pseudocode steps, flowchart ANSI symbols (Terminal, Process, Decision, Input/Output).",
    "keywords": "ipo chart flowchart pseudocode algorithm temperature conversion"
  },
  {
    "topic": "Topic 1",
    "title": "1.3 Constants, Variables & Identifiers",
    "url": "topic1.html#sec-1-3",
    "snippet": "Naming rules for C identifiers, case sensitivity, const keyword, variable declarations.",
    "keywords": "identifiers variables constants const naming rules reserved keywords"
  },
  {
    "topic": "Topic 1",
    "title": "1.4 Data Types in C",
    "url": "topic1.html#sec-1-4",
    "snippet": "int, float, double, char, format specifiers %d, %f, %lf, %c, memory sizes.",
    "keywords": "data types int float double char format specifiers bytes"
  },
  {
    "topic": "Topic 1",
    "title": "1.5 Operators & Expressions",
    "url": "topic1.html#sec-1-5",
    "snippet": "Arithmetic, relational, logical operators, operator precedence, electrical energy calculation.",
    "keywords": "operators arithmetic relational logical precedence electrical energy formula"
  },
  {
    "topic": "Topic 1",
    "title": "C Standards Timeline: C23 and GCC 15",
    "url": "topic1.html#sec-1-notes",
    "snippet": "C89, C99, C11, C17, C23 ISO/IEC 9899:2024, GCC 15 default dialect -std=gnu23.",
    "keywords": "c23 standards gcc 15 timeline memory safety tiobe misra c 2025"
  },
  {
    "topic": "Topic 1",
    "title": "Embedded C in Malaysian Industry",
    "url": "topic1.html#sec-1-notes",
    "snippet": "New Industrial Master Plan NIMP 2030, National Semiconductor Strategy NSS, 3,000 smart factories.",
    "keywords": "nimp 2030 nss semiconductor malaysia smart factories embedded c industry"
  },
  {
    "topic": "Topic 1",
    "title": "AI Coding Tools Survey 2025",
    "url": "topic1.html#sec-1-notes",
    "snippet": "Stack Overflow 2025 Developer Survey: 84% use AI, 46% do not trust accuracy, verify with IPO.",
    "keywords": "ai tools stack overflow survey verification accuracy"
  },
  {
    "topic": "Topic 2",
    "title": "2.1 Structure of a C Program",
    "url": "topic2.html#sec-2-1",
    "snippet": "Preprocessor directives #include, main(void), braces {}, statements terminated with semicolon, return 0.",
    "keywords": "structure preprocessor include stdio.h main return 0 semicolon braces"
  },
  {
    "topic": "Topic 2",
    "title": "2.2 Compilation Pipeline",
    "url": "topic2.html#sec-2-2",
    "snippet": "Source code (.c) -> Preprocessor -> Compiler -> Linker -> Executable binary.",
    "keywords": "compilation pipeline build object file linker executable preprocessing"
  },
  {
    "topic": "Topic 2",
    "title": "2.3 Input and Output: printf() & scanf()",
    "url": "topic2.html#sec-2-3",
    "snippet": "Formatted output with printf(), width/precision, formatted input with scanf(), address operator &.",
    "keywords": "printf scanf input output format specifiers address operator dimensional deviation"
  },
  {
    "topic": "Topic 2",
    "title": "2.4 String I/O: gets() vs fgets()",
    "url": "topic2.html#sec-2-4",
    "snippet": "gets() removed in C11 due to buffer overflow risks; prefer bounded input like fgets().",
    "keywords": "gets fgets puts string io buffer overflow c11 removal"
  },
  {
    "topic": "Topic 2",
    "title": "2.5 Engineering Utilities: Cutting Speed",
    "url": "topic2.html#sec-2-5",
    "snippet": "Machining data formatting, cutting speed calculator utility.",
    "keywords": "cutting speed machining utility rpm diameter formula"
  },
  {
    "topic": "Topic 2",
    "title": "Compiling with Modern C (C23)",
    "url": "topic2.html#sec-2-notes",
    "snippet": "constexpr constants, bool keywords true/false, -std=c23, GCC 13/14.",
    "keywords": "c23 constexpr bool true false overheat limit"
  },
  {
    "topic": "Topic 2",
    "title": "Printing Binary with %b (C23)",
    "url": "topic2.html#sec-2-notes",
    "snippet": "0b binary constants, %b binary format specifier, %08b padded binary.",
    "keywords": "binary 0b literals %b printf status bits register"
  },
  {
    "topic": "Topic 2",
    "title": "Safer Input and Sanitizer Tools",
    "url": "topic2.html#sec-2-notes",
    "snippet": "fgets, strtol text parsing, -Wall -Wextra, -fsanitize=address,undefined.",
    "keywords": "fgets strtol sanitizers address sanitizer warning flags"
  },
  {
    "topic": "Topic 3",
    "title": "3.1 Selection Statements",
    "url": "topic3.html#sec-3-1",
    "snippet": "if, if-else, nested if, compound logical conditions, switch-case-default.",
    "keywords": "selection if if-else switch case default break condition"
  },
  {
    "topic": "Topic 3",
    "title": "switch as a Machine State Controller",
    "url": "topic3.html#sec-3-1",
    "snippet": "Finite state machine pattern: IDLE, RUNNING, FAULT states, switch execution.",
    "keywords": "state machine switch idle running fault machine controller"
  },
  {
    "topic": "Topic 3",
    "title": "3.2 Looping Statements: for, while, do-while",
    "url": "topic3.html#sec-3-2",
    "snippet": "Counter-controlled for loop, pre-test while loop, post-test do-while loop.",
    "keywords": "loops for while do-while counter pre-test post-test"
  },
  {
    "topic": "Topic 3",
    "title": "Loop Jump Statements: break & continue",
    "url": "topic3.html#sec-3-2",
    "snippet": "break exits loop completely; continue skips remainder of current iteration.",
    "keywords": "break continue jump control iteration"
  },
  {
    "topic": "Topic 3",
    "title": "goto and Safety-Critical Guidelines (MISRA C)",
    "url": "topic3.html#sec-3-3",
    "snippet": "Why goto is taught vs discouraged, spaghetti code, MISRA C:2025 structured flow.",
    "keywords": "goto misra c 2025 safety critical jump guidelines"
  },
  {
    "topic": "Topic 3",
    "title": "3.4 Array Data Structures & Bounds Safety",
    "url": "topic3.html#sec-3-4",
    "snippet": "Contiguous memory, zero-based indexing 0..N-1, array bounds checking, sizeof calculation.",
    "keywords": "array array bounds indexing sizeof memory safety address sanitizer"
  },
  {
    "topic": "Topic 3",
    "title": "Arrays for Vibration Monitoring (RMS)",
    "url": "topic3.html#sec-3-notes",
    "snippet": "Condition monitoring accelerometer buffer, RMS acceleration calculation, ESP32 MEMS.",
    "keywords": "vibration monitoring rms accelerometer alert threshold sqrt esp32"
  },
  {
    "topic": "Topic 4",
    "title": "4.1 Modular Programming with Functions",
    "url": "topic4.html#sec-4-1",
    "snippet": "Benefits of functions: code reuse, modularity, isolated testing, dividing tasks.",
    "keywords": "functions modular programming modularity code reuse testing"
  },
  {
    "topic": "Topic 4",
    "title": "4.2 Function Prototype, Call & Definition",
    "url": "topic4.html#sec-4-2",
    "snippet": "Prototype declaration, call invocation, function definition body, C23 [[nodiscard]].",
    "keywords": "prototype call definition nodiscard c23 attributes"
  },
  {
    "topic": "Topic 4",
    "title": "4.3 Parameters versus Arguments",
    "url": "topic4.html#sec-4-3",
    "snippet": "Formal parameters in definition vs actual arguments passed in caller invocation.",
    "keywords": "parameters arguments formal actual function call"
  },
  {
    "topic": "Topic 4",
    "title": "4.4 Call by Value vs Call by Reference",
    "url": "topic4.html#sec-4-4",
    "snippet": "Call by value copies data; call by reference uses pointers (*) and addresses (&) to modify in place.",
    "keywords": "call by value call by reference pass by pointer dereference address operator"
  },
  {
    "topic": "Topic 4",
    "title": "Hardware Callbacks & Board-Specific APIs",
    "url": "topic4.html#sec-4-notes",
    "snippet": "Function pointers, event callbacks, Board-specific not ISO C: attachInterrupt, HAL_GPIO.",
    "keywords": "callbacks function pointers board-specific attachinterrupt hal_gpio esp-idf"
  },
  {
    "topic": "Topic 4",
    "title": "Unit Testing Functions with assert()",
    "url": "topic4.html#sec-4-notes",
    "snippet": "Automated function testing with <assert.h>, NDEBUG disabling, test vectors.",
    "keywords": "assert testing unit test ndebug rpm_from_period"
  },
  {
    "topic": "Topic 5",
    "title": "5.1 Microcontroller Architecture (MCU vs MPU)",
    "url": "topic5.html#sec-5-1",
    "snippet": "MCU integration (CPU + Flash + RAM + I/O) vs MPU, on-chip resources.",
    "keywords": "mcu mpu microcontroller microprocessor flash ram sram architecture"
  },
  {
    "topic": "Topic 5",
    "title": "5.2 Peripherals & Electrical Interfacing",
    "url": "topic5.html#sec-5-2",
    "snippet": "GPIO current limits (~20mA), ADC analog voltage conversion, PWM motor control, Timers.",
    "keywords": "gpio adc pwm timers current limits transistor driver motor interface"
  },
  {
    "topic": "Topic 5",
    "title": "5.3 Embedded C Firmware Structure & volatile",
    "url": "topic5.html#sec-5-3",
    "snippet": "setup() -> while(1) loop -> read/process/output, volatile keyword for ISR flags.",
    "keywords": "firmware while(1) main loop volatile isr interrupt flag pattern"
  },
  {
    "topic": "Topic 5",
    "title": "5.4 Fixed-Width Types & ADC Voltage Scaling",
    "url": "topic5.html#sec-5-4",
    "snippet": "uint8_t, uint16_t, uint32_t from <stdint.h>, 12-bit ADC scaling formula.",
    "keywords": "fixed width uint8_t uint16_t uint32_t stdint.h adc scaling millivolts"
  },
  {
    "topic": "Topic 5",
    "title": "Microcontroller Boards Today (UNO R4, UNO Q, ESP32)",
    "url": "topic5.html#sec-5-notes",
    "snippet": "Arduino UNO R4 (RA4M1), UNO Q (QRB2210 Linux + STM32U585 MCU), ESP8266 NRND vs ESP32.",
    "keywords": "uno r4 uno q esp8266 esp32 nrnd stm32 cortex-m4"
  },
  {
    "topic": "Topic 5",
    "title": "Embedded Toolchains in 2026",
    "url": "topic5.html#sec-5-notes",
    "snippet": "Arduino CLI, STM32CubeIDE, STM32CubeMX2 HAL, ESP-IDF v6.0.",
    "keywords": "toolchains arduino cli stm32cubeide esp-idf v6.0 vs code"
  },
  {
    "topic": "Topic 6",
    "title": "6.1 Development Toolchains & Verification Evidence",
    "url": "topic6.html#sec-6-1",
    "snippet": "Verification elements: clean source, clean build, test cases, matching run outputs.",
    "keywords": "verification evidence test cases run outputs toolchains"
  },
  {
    "topic": "Topic 6",
    "title": "6.2 Automate Your Build with make",
    "url": "topic6.html#sec-6-2",
    "snippet": "Makefile rules, CC, CFLAGS, target dependencies, automated rebuilds.",
    "keywords": "make makefile build automation cflags gcc automated build"
  },
  {
    "topic": "Topic 6",
    "title": "6.3 Source Control with Git: First Steps",
    "url": "topic6.html#sec-6-3",
    "snippet": "git init, git add, git commit, git log --oneline, .gitignore for binaries.",
    "keywords": "git version control commit git add status git log gitignore"
  },
  {
    "topic": "Topic 6",
    "title": "6.4 Applied Engineering Project Workflow",
    "url": "topic6.html#sec-6-4",
    "snippet": "System block diagram, requirements, interface electronics, compulsory practicals rule.",
    "keywords": "project workflow block diagram electrical interface safety compulsory practicals"
  },
  {
    "topic": "Topic 6",
    "title": "Hysteresis for Threshold Control",
    "url": "topic6.html#sec-6-notes",
    "snippet": "Dual thresholds (ON at 80C, OFF at 75C) preventing sensor chatter in cooling fan.",
    "keywords": "hysteresis chatter threshold cooling fan deadband dead band"
  },
  {
    "topic": "Topic 6",
    "title": "Where C Firmware Runs (GRBL, STM32N6, ESP32)",
    "url": "topic6.html#sec-6-notes",
    "snippet": "GRBL CNC on Arduino ATmega328p, STM32N6 AI with NPU 600 GOPS, ESP32 condition monitoring.",
    "keywords": "grbl cnc stm32n6 neural-art npu edge ai firmware"
  },
  {
    "topic": "Glossary",
    "title": "ADC (Analog-to-Digital Converter)",
    "url": "glossary.html",
    "snippet": "Converts continuous analog voltage into digital discrete numbers (e.g. 10-bit 0–1023).",
    "keywords": "adc analog digital voltage converter"
  },
  {
    "topic": "Glossary",
    "title": "Algorithm",
    "url": "glossary.html",
    "snippet": "Step-by-step sequence of instructions designed to solve a problem before writing code.",
    "keywords": "algorithm definition problem solving"
  },
  {
    "topic": "Glossary",
    "title": "Call by Value vs Reference",
    "url": "glossary.html",
    "snippet": "Call by value copies data; call by reference uses pointers to modify caller variables.",
    "keywords": "call by value reference pointers parameters"
  },
  {
    "topic": "Glossary",
    "title": "gets() function",
    "url": "glossary.html",
    "snippet": "Legacy unbounded input function removed in C11 due to buffer overflow risks. Use fgets().",
    "keywords": "gets fgets buffer overflow c11"
  },
  {
    "topic": "Glossary",
    "title": "Hysteresis",
    "url": "glossary.html",
    "snippet": "Dual threshold technique that prevents rapid output chatter from sensor noise.",
    "keywords": "hysteresis chatter deadband threshold"
  },
  {
    "topic": "Glossary",
    "title": "Microcontroller (MCU)",
    "url": "glossary.html",
    "snippet": "Single IC combining CPU, memory (Flash/RAM), and peripherals for embedded control.",
    "keywords": "mcu microcontroller embedded cpu peripherals"
  },
  {
    "topic": "Glossary",
    "title": "volatile keyword",
    "url": "glossary.html",
    "snippet": "Informs compiler that a variable can change asynchronously (e.g. inside an ISR).",
    "keywords": "volatile isr interrupts compiler optimization"
  },
  {
    "topic": "Glossary",
    "title": "PWM (Pulse-Width Modulation)",
    "url": "glossary.html",
    "snippet": "Technique that modulates duty cycle of digital pulse trains to simulate variable analog output.",
    "keywords": "pwm duty cycle motor speed led dimming"
  }
];
