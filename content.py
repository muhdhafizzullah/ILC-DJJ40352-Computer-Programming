# Course Content Data for DJJ40352 C Programming
# Politeknik Merlimau Melaka • Department of Mechanical Engineering
# Document Version: PMM/DJJ40352/JMHZ/V2027-E1
# All content, code, expected outputs, tasks, and quizzes strictly extracted from teaching decks Topics 1–6.

COURSE_INFO = {
    "code": "DJJ40352",
    "name": "C Programming",
    "institution": "Politeknik Merlimau Melaka",
    "department": "Department of Mechanical Engineering (JKM)",
    "version": "PMM/DJJ40352/JMHZ/V2027-E1",
    "compiler_url": "https://www.onlinegdb.com/online_c_compiler"
}

TOPICS = {
    1: {
        "id": 1,
        "title": "Topic 1.0: Introduction to Programming Concepts",
        "badge": "Topic 1.0 (Fundamentals)",
        "summary": "From an engineering problem to a working C program. Covers problem analysis, algorithm design, IPO charts, ANSI standard flowcharts, pseudocode, variables, basic data types, and operator precedence.",
        "sections": [
            {
                "id": "1.1",
                "title": "1.1 Programming Concepts & Terminology",
                "content": """
### 1.1 The Programming Workflow
Before writing code in an editor, engineers follow a systematic three-stage workflow:
1. **Analyse the Problem:** Identify what is known (**Input**), what must be calculated (**Process**), and what result is required (**Output**).
2. **Design the Algorithm:** Organise the solution using IPO charts, pseudocode, or flowcharts before opening a compiler.
3. **Code & Verify:** Translate the design into C syntax, compile it, test with representative test vectors, and debug errors.

> **Key Concept (Slide 8):** A computer executes instructions **verbatim**; it does not infer what the programmer intended. C is a high-level language that balances human readability with low-level control over memory addresses and hardware registers.
                """,
                "code_title": "First Complete C Program (Slide 16)",
                "code": """#include <stdio.h>
// Provides the printf() function declaration

int main(void)
// Program execution begins in main
{
    int a = 2, b = 3;
    // Declare and initialise two integer variables

    int result = a + b;
    // Add the values and store in result

    printf("%d\\n", result);
    // Display the result followed by a new line

    return 0;
    // Report successful completion (exit code 0) to operating system
}""",
                "output": "5",
                "predict_prompt": "Activity 0 (Slide 8): Without running a program, predict what the following code displays:\nprintf(\"C is fun!\\n\");",
                "predict_answer": "C is fun!\n\n(Lecturer Note: printf prints text inside double quotes verbatim, and '\\n' moves the cursor to a new line.)"
            },
            {
                "id": "1.2",
                "title": "1.2 Problem Solving & Design Tools",
                "content": """
### 1.2 Algorithm Design Tools
Before coding, engineers use 3 standardized design tools:
* **IPO Chart (Input-Process-Output):** A structured table dividing a problem into incoming data, processing calculations, and output results.
* **Pseudocode:** Plain-English, step-by-step logic organized sequentially.
* **Flowchart:** A visual diagram representing algorithm flow using standardized ANSI geometric symbols:
  * **Oval (Terminal):** START or STOP.
  * **Parallelogram (Input/Output):** Reading sensor inputs or displaying outputs.
  * **Rectangle (Process):** Calculations, math formulas, and data assignments.
  * **Diamond (Decision):** Conditional branching (True / False evaluations).
                """,
                "task": "Activity 1 (Slide 31): Design It Before Coding.\nA laboratory temperature sensor reads Celsius (°C). Design the conversion logic to Fahrenheit (°F) using the formula: F = (C * 9/5) + 32.",
                "hint": "Use floating-point 9.0 / 5.0 in C to avoid integer truncation. Test values: 0 °C -> 32 °F; 100 °C -> 212 °F."
            },
            {
                "id": "1.3",
                "title": "1.3 Constants, Variables & Identifiers",
                "content": """
### 1.3 Variables, Constants & Naming Rules
* **Variable:** A named memory location whose value can change during program execution.
* **Constant:** A fixed value declared with the `const` keyword (or C23 `constexpr`) whose value cannot be altered after initialization.

#### C Identifier Naming Rules (Slide 39):
1. Must begin with a **letter** (a–z, A–Z) or an **underscore (`_`)**.
2. **CANNOT** begin with a digit (e.g., `2ndValue` is **INVALID**).
3. **CANNOT** contain spaces or hyphens (e.g., `room-temp` is **INVALID**).
4. **CANNOT** be a reserved C keyword (e.g., `float`, `int`, `return`).
5. C is **case-sensitive**: `RoomTemp`, `roomTemp`, and `roomtemp` are three completely distinct identifiers.
                """
            },
            {
                "id": "1.4",
                "title": "1.4 Data Types in C",
                "content": """
### 1.4 Fundamental C Data Types
C allocates exact bytes in memory based on the declared data type:
* **`int` (Format specifier `%d`):** Whole numbers without decimals (2 or 4 bytes). Examples: Loop counters, gear teeth, RPM readings.
* **`float` (Format specifier `%f`):** Single-precision decimal numbers (4 bytes, 6–7 significant digits). Example: Sensor voltage readings.
* **`double` (Format specifier `%lf`):** Double-precision floating-point numbers (8 bytes, 15–17 significant digits). Example: High-precision engineering calculations.
* **`char` (Format specifier `%c`):** Single ASCII character (1 byte). Example: Status flags `'Y'`, grade letter `'A'`.
                """
            },
            {
                "id": "1.5",
                "title": "1.5 Operators & Expressions",
                "content": """
### 1.5 Operators & Operator Precedence
1. **Arithmetic Operators:** `+` (add), `-` (subtract), `*` (multiply), `/` (divide), `%` (modulus / integer remainder).
2. **Relational Operators:** `==` (equal to), `!=` (not equal), `>`, `<`, `>=`, `<=`.
3. **Logical Operators:** `&&` (logical AND), `||` (logical OR), `!` (logical NOT).

#### Operator Precedence (Slide 55):
Multiplication and division precede addition and subtraction:
* `int x = 2 + 3 * 4;` -> Results in `x = 14` (since `3 * 4 = 12`, then `2 + 12 = 14`).
* `int y = (2 + 3) * 4;` -> Results in `y = 20` (parentheses evaluate first).
                """,
                "code_title": "Electrical Energy Calculation Example (Slide 53)",
                "code": """#include <stdio.h>

int main(void)
{
    double power = 1000.0;    // Power in Watts
    double time = 2.0;         // Time in hours
    double energy = power * time; // Energy in Watt-hours (Wh)

    printf("Electrical Energy = %.2f Wh\\n", energy);
    return 0;
}""",
                "output": "Electrical Energy = 2000.00 Wh",
                "task": "Activity 2 (Slide 64): Complete the temperature conversion program using scanf() and printf(). Test inputs 0, 25, and 100 °C.",
                "hint": "Remember that scanf(\"%f\", &celsius) requires the address-of operator &."
            }
        ],
        "current_notes": [
            {
                "title": "C Standards Timeline: Where C23 Fits (Slide 76)",
                "body": "C23 (ISO/IEC 9899:2024) introduces bool, true, false, nullptr, constexpr, and 0b binary literals natively. GCC 15 (April 2025) set -std=gnu23 as its default dialect. All course modules adhere to standard ISO C."
            },
            {
                "title": "Memory Safety & AI Coding Survey 2025 (Slide 77 & 79)",
                "body": "TIOBE ranks C #2 globally in 2026. CISA/NSA guidance urges memory safety; safety-critical industries enforce MISRA C:2025. Stack Overflow 2025 survey: 84% use AI tools, but 46% do not trust accuracy. Always verify code with IPO charts and test vectors."
            }
        ],
        "spotlight": {
            "title": "Embedded C in Malaysian Manufacturing & Semiconductors (Slide 78)",
            "body": "The New Industrial Master Plan (NIMP 2030) targets 3,000 smart factories by 2030. The National Semiconductor Strategy (NSS, May 2024) develops 110 high-value local tech firms. Embedded C remains the core language for industrial firmware and sensors.",
            "board_specific": False
        },
        "sources": [
            "gcc.gnu.org/gcc-15/porting_to.html • C23 Standard & GCC 15",
            "TIOBE Index (May 2026 Global Ranking)",
            "CISA / NSA Joint Guidance: Memory Safe Languages (June 2025)",
            "MISRA C:2025 Guidelines (March 2025)",
            "MIDA National Semiconductor Strategy (NSS, June 2024)",
            "Stack Overflow 2025 Developer Survey (~49,000 respondents)"
        ],
        "quiz": [
            {
                "q": "Based on Slide 2 and Slide 50, what is the definition and primary role of an algorithm in programming?",
                "options": [
                    "A collection of C syntax rules memorised by the programmer.",
                    "A step-by-step sequence of instructions designed to solve a problem before coding.",
                    "The compiled machine code binary stored on a microcontroller.",
                    "A hardware diagnostic tool used to test electrical wiring."
                ],
                "answer": 1,
                "explanation": "Slide 2 & 50 state that an algorithm is an organized solution design (via IPO, pseudocode, or flowchart) that plans how to solve the problem before writing code."
            },
            {
                "q": "What is the exact output of: printf(\"%d\", 9 / 4); (Slide 50 Exit Ticket)?",
                "options": ["2.25", "2", "2.0", "1"],
                "answer": 1,
                "explanation": "In C, dividing two integers performs integer division, which truncates the fractional part, resulting in 2."
            },
            {
                "q": "Which of the following identifier names is INVALID in C according to Slide 39?",
                "options": ["student_mark", "_sensor", "2ndValue", "roomTemp"],
                "answer": 2,
                "explanation": "C identifiers cannot begin with a digit. '2ndValue' is invalid because it begins with '2'."
            },
            {
                "q": "According to Slide 55, what is the evaluated result of the expression: int x = 2 + 3 * 4;?",
                "options": ["20", "14", "24", "10"],
                "answer": 1,
                "explanation": "Due to operator precedence, multiplication (3 * 4 = 12) is evaluated before addition (2 + 12 = 14)."
            },
            {
                "q": "What does the TIOBE index measure according to Current Note Slide 77?",
                "options": [
                    "The execution speed benchmark of C versus other languages.",
                    "Search-engine results indicating language visibility, not the volume or quality of code in use.",
                    "The number of lines of code written in aerospace projects.",
                    "The total number of microcontrollers sold globally."
                ],
                "answer": 1,
                "explanation": "Slide 77 highlights: 'TIOBE counts search-engine results. It shows visibility, not code quality or the amount of code in use.'"
            }
        ]
    },

    2: {
        "id": 2,
        "title": "Topic 2.0: C Fundamentals & I/O Pipeline",
        "badge": "Topic 2.0 (Fundamentals)",
        "summary": "Anatomy of a C program, #include preprocessor directives, main() function, formatted I/O mechanics (printf and scanf), buffer safety (removal of gets() vs mandatory fgets()), and mechanical engineering cutting speed calculations.",
        "sections": [
            {
                "id": "2.1",
                "title": "2.1 Structure of a C Program",
                "content": """
### 2.1 Fundamental Structure of a C Program
Every C source file (`.c`) contains the following structural building blocks:
1. **Preprocessor Directive:** Begins with `#` (e.g., `#include <stdio.h>`). It includes the standard header declarations before compilation and does **not** end with a semicolon (`;`).
2. **Main Function `main()`:** The execution entry point (`int main(void)`).
3. **Function Body `{ ... }`:** Contains variable declarations and executable statements, each terminated with a semicolon (`;`).
4. **Return Statement `return 0;`:** Returns exit status code 0 to the host operating system indicating successful termination.
5. **Comments:** Internal documentation: `//` for single-line comments, and `/* ... */` for multi-line comment blocks.
                """,
                "code_title": "Minimal Complete C Program (Slide 9 & 10)",
                "code": """#include <stdio.h>

int main(void)
{
    printf("Welcome to DJJ40352\\n");
    return 0;
}""",
                "output": "Welcome to DJJ40352",
                "predict_prompt": "Activity (Slide 12): What happens if the preprocessor line #include <stdio.h> is terminated with a semicolon (;)?",
                "predict_answer": "A compiler error or warning will occur because preprocessor directives do not use semicolons."
            },
            {
                "id": "2.2",
                "title": "2.2 Compilation Pipeline",
                "content": """
### 2.2 The Compilation Pipeline (Slide 16)
The C compiler (such as GCC) transforms source text into machine code through 4 distinct stages:
1. **Preprocessor:** Strips comments, expands `#include` header files, and replaces `#define` macros. Produces an intermediate `.i` file.
2. **Compiler:** Translates preprocessed C into architecture-specific Assembly code. Produces a `.s` file.
3. **Assembler:** Converts assembly code into binary machine code object files. Produces a `.o` file.
4. **Linker:** Resolves external references and bundles object files with standard C runtime libraries (e.g., libc) into a final executable binary (`.exe` on Windows or ELF on Linux).
                """
            },
            {
                "id": "2.3",
                "title": "2.3 Input and Output (I/O)",
                "content": """
### 2.3 Formatted Input and Output Operations
* **`printf()`:** Displays formatted data to standard output (screen).
* **`puts()`:** Prints plain text strings with an automatic trailing newline (cannot format numbers).
* **`scanf()`:** Reads formatted input from standard input (keyboard).

> **Critical Rule (Slide 72):** When reading primitive numeric variables (`int`, `float`, `double`), you **MUST** precede the variable name with the address-of operator `&` (e.g., `scanf("%d", &rpm);`). The `&` operator passes the exact RAM memory address so `scanf` can store the input directly.
                """,
                "code_title": "Dimensional Deviation Program (Slide 59)",
                "code": """#include <stdio.h>

int main(void)
{
    double nominal = 50.00;
    double actual;

    printf("Enter measured dimension (mm): ");
    scanf("%lf", &actual);

    double deviation = actual - nominal;
    printf("Nominal: %.2f mm | Measured: %.2f mm\\n", nominal, actual);
    printf("Dimensional Deviation: %+.2f mm\\n", deviation);

    return 0;
}""",
                "output": "Enter measured dimension (mm): 50.05\nNominal: 50.00 mm | Measured: 50.05 mm\nDimensional Deviation: +0.05 mm",
                "task": "Manufacturing Task: Write a program to read nominal and actual shaft diameters, then calculate the dimensional deviation in mm.",
                "hint": "Use format specifier %lf for double and display signs using %+ .2f."
            },
            {
                "id": "2.4",
                "title": "2.4 String I/O: gets() vs fgets()",
                "content": """
### 2.4 String Input Safety: gets() vs fgets() (Slide 74)
* **`gets()` (DANGEROUS & OBSOLETE):** A legacy C function that read input lines without checking buffer boundaries. Excessive input characters overflowed into adjacent memory locations (**buffer overflow**). **The ISO C11 standard officially removed `gets()` entirely** from the C standard library.
* **`fgets()` (MODERN SECURE STANDARD):** Enforces strict buffer size limits:
  ```c
  char name[50];
  fgets(name, sizeof(name), stdin);
  ```
  `fgets()` guarantees that no more than 49 characters are read into memory, preventing memory corruption vulnerabilities.
                """
            },
            {
                "id": "2.5",
                "title": "2.5 Engineering Utilities: Cutting Speed",
                "content": """
### 2.5 Mechanical Engineering Utility: Cutting Speed (Slide 69)
In lathe machining and CNC operations, the cutting speed formula is:
$$V_c = \\frac{\\pi \\times D \\times N}{1000}$$
Where:
* $V_c$ = Cutting speed in meters per minute (m/min)
* $D$ = Workpiece diameter in millimeters (mm)
* $N$ = Spindle rotational speed in revolutions per minute (RPM)
                """,
                "code_title": "Lathe Cutting Speed Calculator (Slide 69)",
                "code": """#include <stdio.h>
#define PI 3.141592653589793

int main(void)
{
    double diameter = 50.0;   // Workpiece diameter = 50 mm
    double rpm = 636.0;        // Spindle speed = 636 RPM

    double cutting_speed = (PI * diameter * rpm) / 1000.0;

    printf("Workpiece Diameter: %.1f mm\\n", diameter);
    printf("Spindle Speed: %.0f RPM\\n", rpm);
    printf("Cutting Speed (Vc): %.2f m/min\\n", cutting_speed);

    return 0;
}""",
                "output": "Workpiece Diameter: 50.0 mm\nSpindle Speed: 636 RPM\nCutting Speed (Vc): 99.90 m/min"
            }
        ],
        "current_notes": [
            {
                "title": "Official Removal of gets() in C11 & C23 (Slide 74 & 77)",
                "body": "gets() was removed from standard C starting in C11 due to severe buffer overflow vulnerabilities. Modern compilers like GCC flag gets() with fatal errors or deprecation warnings. Always use fgets() with stdin."
            }
        ],
        "spotlight": {
            "title": "Computer-Aided Quality Control in Manufacturing (Slide 78)",
            "body": "Digital gauges and laser micrometers in precision manufacturing transmit measured dimensions over industrial RS-485/UART serial buses. C firmware validates dimensional tolerances in real-time to maintain ISO 9001 compliance.",
            "board_specific": False
        },
        "sources": [
            "ISO/IEC 9899:2011 (C11 Standard - Removal of gets)",
            "Machinery's Handbook (31st Edition) • Speeds and Feeds for Metal Cutting",
            "GNU GCC Compiler Documentation • C Preprocessor & Warnings"
        ],
        "quiz": [
            {
                "q": "Why does the preprocessor directive #include <stdio.h> NOT end with a semicolon (Slide 11)?",
                "options": [
                    "Because preprocessor directives are processed before compilation and are not C language statements.",
                    "Because printf() does not require semicolons.",
                    "Because the C language ignores semicolons at the start of a file.",
                    "Because it is an unconditional loop statement."
                ],
                "answer": 0,
                "explanation": "Slide 11 notes that preprocessor directives begin with '#' and are handled before the C compiler parses code statements."
            },
            {
                "q": "What is the difference between a syntax error and a logical error (Slide 72 Exit Ticket)?",
                "options": [
                    "Syntax errors occur at runtime; logical errors halt compilation.",
                    "A syntax error violates C grammar and halts compilation, while a logical error compiles successfully but produces incorrect output.",
                    "Syntax errors only occur in integers; logical errors only occur in strings.",
                    "There is no difference between them."
                ],
                "answer": 1,
                "explanation": "A syntax error violates compiler grammar rules. A logical error compiles cleanly but the underlying algorithm calculates incorrect results."
            },
            {
                "q": "When should printf() be used instead of puts() (Slide 72)?",
                "options": [
                    "When only displaying a single string with an automatic newline.",
                    "When numbers, floating-point decimals, or variables must be formatted using format specifiers.",
                    "When the program needs to terminate immediately.",
                    "When system RAM is completely exhausted."
                ],
                "answer": 1,
                "explanation": "puts() only prints plain strings followed by an automatic newline, whereas printf() supports formatted data printing (%d, %f, %lf, etc.)."
            },
            {
                "q": "Why is the address-of operator & used with scanf() for numeric variables (Slide 72)?",
                "options": [
                    "To convert the variable into a const constant.",
                    "Because scanf() requires the exact memory address of the variable so it can directly write the input value into RAM.",
                    "To multiply the input value by two.",
                    "To protect the variable from being overwritten."
                ],
                "answer": 1,
                "explanation": "scanf() needs the exact memory address of the variable (&) so it can write the keyboard input directly into the allocated memory location."
            },
            {
                "q": "What is the standard status of gets() in modern C programming (Slide 74 & 77)?",
                "options": [
                    "Still recommended for all high-speed text processing applications.",
                    "Removed entirely in ISO C11 due to critical buffer overflow security vulnerabilities and replaced by fgets().",
                    "Upgraded into a 2D graphics function in C23.",
                    "Exclusively used in ESP32 microcontroller automation."
                ],
                "answer": 1,
                "explanation": "Slide 74 & 77 state: gets() has no buffer limit and was removed from standard C in C11. fgets() must be used instead."
            }
        ]
    },

    3: {
        "id": 3,
        "title": "Topic 3.0: Control Structures & Arrays",
        "badge": "Topic 3.0 (Intermediate)",
        "summary": "Mastering conditional decision-making (if, if-else, switch-case, Finite State Machines), iteration loops (for, while, do-while), MISRA C:2025 guidelines regarding goto, and single-dimensional arrays with bounds safety.",
        "sections": [
            {
                "id": "3.1",
                "title": "3.1 Selection Statements",
                "content": """
### 3.1 Conditional Selection Statements
Engineering control algorithms make decisions based on logical conditions:
* **`if`:** Executes a block only when the condition evaluates to **TRUE**.
* **`if-else`:** Chooses between two mutually exclusive execution paths.
* **`if-else if-else`:** Tests a cascade of threshold ranges (e.g., Safe, Warning, Alarm temperature states).
* **`switch-case`:** Evaluates an integer or character variable against constant values. Each `case` must terminate with `break;` to prevent fall-through.

> **Industrial Design Pattern (Finite State Machine - FSM):** In factory automation, `switch-case` constructs state machines (e.g., `STATE_IDLE`, `STATE_RUNNING`, `STATE_COOLING`, `STATE_EMERGENCY_STOP`).
                """,
                "code_title": "Finite State Machine Pattern (Slide 87)",
                "code": """#include <stdio.h>

typedef enum {
    MODE_IDLE,
    MODE_RUNNING,
    MODE_ERROR
} SystemState;

int main(void)
{
    SystemState current_state = MODE_RUNNING;

    switch (current_state) {
        case MODE_IDLE:
            printf("System Idle: Awaiting sensor trigger...\\n");
            break;
        case MODE_RUNNING:
            printf("System Operating: Motor and pump active.\\n");
            break;
        case MODE_ERROR:
            printf("CRITICAL ERROR: Tripping circuit breaker!\\n");
            break;
        default:
            printf("Invalid state.\\n");
            break;
    }
    return 0;
}""",
                "output": "System Operating: Motor and pump active."
            },
            {
                "id": "3.2",
                "title": "3.2 Looping Statements & Controls",
                "content": """
### 3.2 Iteration Statements (Loops)
* **`for` Loop:** Ideal when the number of iterations is **known beforehand** (e.g., iterating through sensor readings):
  ```c
  for (int i = 0; i < 10; i++) { ... }
  ```
* **`while` Loop:** Evaluates its condition at the **beginning** of the loop; skips execution if false initially.
* **`do-while` Loop:** Evaluates its condition at the **end**; guarantees the block executes **at least once** (ideal for user menus).
* **`break`:** Terminates the enclosing loop immediately.
* **`continue`:** Skips the remainder of the current iteration and jumps to the loop update step.
                """
            },
            {
                "id": "3.3",
                "title": "3.3 goto and MISRA C:2025 Guidelines",
                "content": """
### 3.3 The goto Statement & MISRA C:2025 Safety (Slide 88)
* The `goto` keyword performs an unconditional jump to a labeled statement within the same function.
* **Engineering Hazard:** Unrestrained use of `goto` produces "spaghetti code" that is difficult to trace, verify, and unit-test.
* **MISRA C:2025 (Rule 15.1):** Mandates that `goto` should be avoided or severely restricted in automotive, avionics, and medical software. Structured loop constructs (`for`, `while`) are required.
                """
            },
            {
                "id": "3.4",
                "title": "3.4 Array Data Structures & Bounds Safety",
                "content": """
### 3.4 Array Data Structures & Bounds Safety
* **Array:** A contiguous block of memory holding multiple elements of the identical data type:
  ```c
  double readings[5]; // Stores 5 temperature readings
  ```
* **Zero-Based Indexing:** An array of size $N$ has valid indices from **$0$ to $N-1$**. For `readings[5]`, valid indices are `0, 1, 2, 3, 4`.
* **Out-of-Bounds Hazard:** Standard C does not perform runtime array bounds checking. Writing to `readings[5]` (the 6th element) overwrites adjacent variables, risking memory corruption or system crashes.
                """,
                "code_title": "Safe Array Bounds Traversal (Slide 89)",
                "code": """#include <stdio.h>
#define SIZE 4

int main(void)
{
    float pressures[SIZE] = {101.3, 102.5, 99.8, 100.4};

    for (int i = 0; i < SIZE; i++) {
        printf("Sensor %d: %.1f kPa\\n", i + 1, pressures[i]);
    }
    return 0;
}""",
                "output": "Sensor 1: 101.3 kPa\nSensor 2: 102.5 kPa\nSensor 3: 99.8 kPa\nSensor 4: 100.4 kPa"
            }
        ],
        "current_notes": [
            {
                "title": "MISRA C:2025 Memory Bounds Guidelines (Slide 88)",
                "body": "Automotive safety standard MISRA C:2025 requires all arrays to be traversed with compile-time or runtime bound checks. Buffer overflows and out-of-bounds accesses represent over 70% of firmware security vulnerabilities."
            }
        ],
        "spotlight": {
            "title": "Industrial Programmable Logic Controllers (PLC) (Slide 87)",
            "body": "In factory automation, finite state machines implemented with switch-case statements coordinate robotic arms, safety interlocks, and conveyor belts deterministically and safely.",
            "board_specific": False
        },
        "sources": [
            "MISRA C:2025 Guidelines for the use of the C language in critical systems",
            "NIST Special Publication 800-218: Secure Software Development Framework"
        ],
        "quiz": [
            {
                "q": "Which C condition correctly checks whether variable 'x' is between 5 and 12 inclusive (Slide 84 Exit Ticket)?",
                "options": [
                    "5 <= x <= 12",
                    "x >= 5 && x <= 12",
                    "x >= 5 || x <= 12",
                    "x == 5 && 12"
                ],
                "answer": 1,
                "explanation": "In C, relational operators must be joined using logical AND (&&). Writing '5 <= x <= 12' evaluates (5 <= x) to 0 or 1, which is then compared against 12."
            },
            {
                "q": "What is the key functional difference between a while loop and a do-while loop (Slide 84)?",
                "options": [
                    "A while loop only works with positive integers.",
                    "A do-while loop always executes its body at least once because its condition is tested at the end.",
                    "A do-while loop executes twice as fast as a while loop.",
                    "A while loop does not require loop counter variables."
                ],
                "answer": 1,
                "explanation": "do-while tests its condition at the end of the iteration, guaranteeing that the body executes at least once."
            },
            {
                "q": "What is the difference in behavior between break and continue inside a loop (Slide 84)?",
                "options": [
                    "break jumps completely out of the loop block; continue skips remaining code in the current iteration and jumps to the next cycle.",
                    "break shuts down the computer; continue restarts the program.",
                    "continue exits the loop; break increments the counter.",
                    "Both keywords perform identical functions."
                ],
                "answer": 0,
                "explanation": "break terminates the loop immediately; continue skips the rest of the current iteration and advances to the next iteration."
            },
            {
                "q": "What is the valid index range for an array declared as: int readings[7]; (Slide 84)?",
                "options": [
                    "1 to 7",
                    "0 to 6",
                    "0 to 7",
                    "-1 to 6"
                ],
                "answer": 1,
                "explanation": "C uses zero-based indexing. An array with 7 elements has indices starting at 0 up to 6 (total 7 elements)."
            },
            {
                "q": "Why do safety-critical coding standards like MISRA C:2025 discourage the use of goto (Slide 88)?",
                "options": [
                    "Because goto is not supported by GCC compilers.",
                    "Because arbitrary jumps make program flow harder to trace, analyze statically, and test for safety-critical verification.",
                    "Because goto deletes random memory addresses.",
                    "Because goto consumes excessive battery power."
                ],
                "answer": 1,
                "explanation": "Slide 88 highlights that unstructured jumps (spaghetti code) make program flow difficult to verify; structured loops guarantee system stability."
            }
        ]
    },

    4: {
        "id": 4,
        "title": "Topic 4.0: Functions & Modular Design",
        "badge": "Topic 4.0 (Intermediate)",
        "summary": "Modular C programming, function declarations and prototypes, formal parameters versus actual arguments, Call by Value versus Call by Reference (pointers), and automated unit testing using assert().",
        "sections": [
            {
                "id": "4.1",
                "title": "4.1 Modular Programming with Functions",
                "content": """
### 4.1 Modular Programming
A **function** is an independent, self-contained block of C statements designed to execute a specific sub-task.
* **Reusability:** Write complex engineering equations once and invoke them repeatedly across the application.
* **Maintainability:** Decomposing large programs into modular functions isolates bugs and accelerates debugging.
* **Testability:** Each function can be tested independently (**unit testing**) with known input vectors before system integration.
                """
            },
            {
                "id": "4.2",
                "title": "4.2 Function Prototype, Call & Definition",
                "content": """
### 4.2 Three Stages of Function Implementation
1. **Function Prototype:** Placed **before** `main()`. Notifies the compiler of the function name, return type, and parameter list so calls can be validated.
2. **Function Call:** The statement inside `main()` or other functions that invokes execution and passes arguments.
3. **Function Definition:** The actual implementation block containing declarations, calculations, and the `return` statement.
                """,
                "code_title": "Cylinder Area Function Mechanics (Slide 22)",
                "code": """#include <stdio.h>

// 1. Function Prototype
double calculate_cylinder_area(double radius, double height);

int main(void)
{
    // 2. Function Call
    double area = calculate_cylinder_area(7.0, 10.0);
    printf("Cylinder Surface Area: %.2f cm2\\n", area);
    return 0;
}

// 3. Function Definition
double calculate_cylinder_area(double radius, double height)
{
    const double PI = 3.14159265;
    return 2.0 * PI * radius * (radius + height);
}""",
                "output": "Cylinder Surface Area: 747.70 cm2"
            },
            {
                "id": "4.3",
                "title": "4.3 Parameters versus Arguments",
                "content": """
### 4.3 Formal Parameters vs Actual Arguments (Slide 63)
* **Formal Parameters:** Local variables declared in the function header that **receive incoming data**.
* **Actual Arguments:** The real values or variables **passed into** the function when the call statement is executed.
                """
            },
            {
                "id": "4.4",
                "title": "4.4 Call by Value vs Call by Reference (Pass by Pointer)",
                "content": """
### 4.4 Data Passing Mechanics: Value vs Reference (Slide 63 & 67)
* **Call by Value:** A copy of the argument value is passed to the parameter. Modifications inside the function **DO NOT** affect the caller's variable in `main()`.
* **Call by Reference (Pass by Pointer):** Passes the **memory address (`&`)** to a **pointer parameter (`*`)**. This allows the function to dereference the pointer and modify the caller's variable in RAM directly!
                """,
                "code_title": "Modifying Variables via Pointers (Slide 67)",
                "code": """#include <stdio.h>

// Parameter ptr is a pointer holding the memory address of an int
void reset_sensor(int *ptr)
{
    *ptr = 0; // Dereferences and writes 0 directly to the caller's RAM
}

int main(void)
{
    int sensor_error_count = 14;
    printf("Before reset: %d\\n", sensor_error_count);

    // Pass the memory address using the address-of operator &
    reset_sensor(&sensor_error_count);

    printf("After reset: %d\\n", sensor_error_count);
    return 0;
}""",
                "output": "Before reset: 14\nAfter reset: 0"
            }
        ],
        "current_notes": [
            {
                "title": "Automated Unit Testing with assert() (Slide 68)",
                "body": "The ISO C standard library provides the assert() macro in <assert.h>. Engineers place assertions like assert(calculate_cylinder_area(7, 10) > 740) in automated verification suites to mathematically validate functions against test vectors."
            }
        ],
        "spotlight": {
            "title": "Hardware Interrupt Callbacks (Slide 67)",
            "body": "In real-time microcontroller programming (such as Arduino attachInterrupt or STM32 HAL_GPIO_EXTI_Callback), function pointers pass callback functions to hardware peripherals for instantaneous emergency responses.",
            "board_specific": True
        },
        "sources": [
            "ISO/IEC 9899 standard library <assert.h>",
            "ARM Cortex-M Embedded C Software Development Guide"
        ],
        "quiz": [
            {
                "q": "What is a primary engineering benefit of using functions in C (Slide 63 Exit Ticket)?",
                "options": [
                    "It forces the compiler to run twice as fast.",
                    "It allows reusing tested logic, avoids repetitive code, and isolates debugging.",
                    "It eliminates the need to declare data types.",
                    "It allows variables to bypass memory limits."
                ],
                "answer": 1,
                "explanation": "Functions provide modularity, code reuse, and easier maintenance by isolating specific tasks into distinct testable blocks."
            },
            {
                "q": "What is the key distinction between a parameter and an argument (Slide 63)?",
                "options": [
                    "Parameters are declared in the function header; arguments are the actual values passed in during the function call.",
                    "Parameters are always integers; arguments are always floats.",
                    "Arguments are placed before main(); parameters are inside main().",
                    "There is no difference; they are exact synonyms in C."
                ],
                "answer": 0,
                "explanation": "Formal parameters receive data in the function definition, while actual arguments are the expressions passed at call time."
            },
            {
                "q": "In call by value, what happens to the caller's variable if the function modifies its parameter (Slide 63)?",
                "options": [
                    "The caller's variable is modified automatically.",
                    "The program terminates with a segmentation fault.",
                    "The caller's variable remains unchanged because the function operates on a local copy.",
                    "The variable becomes a global pointer."
                ],
                "answer": 2,
                "explanation": "Call by value copies the argument's data. Changes made inside the function affect only the local parameter variable."
            },
            {
                "q": "How can a C function modify a variable in the caller's scope (Slide 63 & Slide 67)?",
                "options": [
                    "By using call by reference: passing the memory address (&) and using a pointer parameter (*) to dereference and modify.",
                    "By calling puts() before returning.",
                    "By marking the function with the C23 [[nodiscard]] attribute.",
                    "By declaring all variables as double."
                ],
                "answer": 0,
                "explanation": "Passing a pointer (memory address) gives the function direct access to write to the caller's memory location."
            },
            {
                "q": "Which of the following functions is a standard ISO C library feature, and NOT a board-specific API (Slide 67 & 68)?",
                "options": [
                    "attachInterrupt()",
                    "HAL_GPIO_EXTI_Callback()",
                    "assert() from <assert.h>",
                    "esp_event_loop_create()"
                ],
                "answer": 2,
                "explanation": "assert() is an ISO standard C library macro declared in <assert.h>. attachInterrupt() and HAL callbacks are board-specific APIs."
            }
        ]
    },

    5: {
        "id": 5,
        "title": "Topic 5.0: Microcontroller Architecture & Peripherals",
        "badge": "Topic 5.0 (Advanced)",
        "summary": "Embedded microcontroller architecture (MCU vs MPU), memory partitioning (Flash, SRAM, EEPROM), hardware peripherals (GPIO, ADC, PWM, Timers, Interrupts), embedded firmware execution loops, ADC scaling equations, and the volatile qualifier.",
        "sections": [
            {
                "id": "5.1",
                "title": "5.1 Microcontroller Architecture (MCU vs MPU)",
                "content": """
### 5.1 Microcontroller Architecture (MCU vs MPU - Slide 49)
* **Microcontroller (MCU):** A single silicon chip integrating a CPU core, on-chip memories (Flash and RAM), and configurable I/O peripherals. Optimized for dedicated control, low power, and deterministic real-time responses.
* **Microprocessor (MPU):** Contains only the CPU core; relies on external RAM and flash storage. Designed for high computing throughput running full operating systems like Linux (e.g., Raspberry Pi).
* **MCU Memory Types:**
  * **Flash Memory (Non-volatile):** Stores compiled firmware permanently across power resets.
  * **SRAM (Volatile):** Stores active runtime variables, stack frames, and buffers; cleared on power down.
  * **EEPROM (Non-volatile):** Retains sensor calibration values that can be electrically updated during runtime.
                """
            },
            {
                "id": "5.2",
                "title": "5.2 Peripherals & Electrical Interfacing",
                "content": """
### 5.2 Hardware Peripherals & Electrical Interfacing
* **GPIO (General Purpose I/O):** Digital pins configured as Inputs (reading HIGH/LOW logic) or Outputs (driving HIGH/LOW logic).
  > **ABSOLUTE ELECTRICAL LIMIT (Slide 49 & 50):** An MCU pin handles only small currents (**~20 mA maximum**). **NEVER** drive high-current loads (such as DC motors, solenoids, or heaters) directly from an MCU pin! Use driver circuits such as MOSFET transistors or relay modules.
* **ADC (Analog-to-Digital Converter):** Converts continuous analog voltages (0.0 V to 3.3 V / 5.0 V) into discrete digital integers (10-bit resolution: 0–1023; 12-bit resolution: 0–4095).
* **PWM (Pulse-Width Modulation):** Generates digital square waves with variable duty cycle to simulate analog power (used for motor speed control and LED dimming).
* **Timers & Interrupts (ISR):** Hardware timers count clock cycles independently of the CPU. An Interrupt Service Routine (ISR) executes immediately when an external event or timer overflow occurs.
                """
            },
            {
                "id": "5.3",
                "title": "5.3 Embedded C Firmware Structure & volatile",
                "content": """
### 5.3 Embedded Firmware Architecture & the volatile Keyword
Microcontroller firmware runs indefinitely inside a continuous super-loop:
```c
int main(void) {
    // 1. Hardware Initialization (Configure GPIO, ADC, Timers)
    setup_hardware();

    // 2. Infinite Super-Loop
    while (1) {
        read_sensors();
        process_control_logic();
        update_actuators();
    }
}
```

#### Role of the `volatile` Keyword (Slide 52):
The `volatile` type qualifier informs the compiler that a variable's value can change asynchronously outside the normal program flow (e.g., modified by a hardware ISR). It **prevents the compiler from optimizing away reads** or caching the value in CPU registers.
                """,
                "code_title": "Safe Interrupt Flag Handler (Slide 52)",
                "code": """#include <stdio.h>
#include <stdint.h>

// volatile is mandatory for variables shared with an ISR
volatile uint8_t event_flag = 0;

void simulated_hardware_isr(void)
{
    event_flag = 1; // Triggered asynchronously by external hardware
}

int main(void)
{
    printf("System active. Monitoring hardware line...\\n");

    // Simulate an external hardware interrupt occurring
    simulated_hardware_isr();

    if (event_flag == 1) {
        printf("ALERT: Hardware interrupt detected! Executing service task.\\n");
        event_flag = 0; // Reset flag
    }
    return 0;
}""",
                "output": "System active. Monitoring hardware line...\nALERT: Hardware interrupt detected! Executing service task."
            },
            {
                "id": "5.4",
                "title": "5.4 Fixed-Width Types & ADC Scaling",
                "content": """
### 5.4 Fixed-Width Types `<stdint.h>` & ADC Scaling (Slide 53)
In embedded firmware, engineers rely on exact bit-width integer types from `<stdint.h>`:
* `uint8_t`: Unsigned 8-bit integer (1 byte, range: 0 to 255).
* `uint16_t`: Unsigned 16-bit integer (2 bytes, range: 0 to 65,535).
* `uint32_t`: Unsigned 32-bit integer (4 bytes, range: 0 to 4,294,967,295).

#### ADC Voltage Scaling Formula (12-bit Resolution):
Actual voltage in millivolts ($mV$) is calculated from digital counts ($0 - 4095$) and the reference voltage ($V_{ref} = 3300\\ mV$):
$$V_{mV} = \\frac{\\text{Raw ADC Counts} \\times 3300}{4095}$$
                """,
                "code_title": "Analog Temperature ADC Scaling (Slide 53)",
                "code": """#include <stdio.h>
#include <stdint.h>

int main(void)
{
    uint16_t adc_raw = 2048; // 12-bit half-scale reading
    uint32_t v_ref_mv = 3300; // 3.3V reference = 3300 mV

    // Calculate voltage in mV
    uint32_t voltage_mv = ((uint32_t)adc_raw * v_ref_mv) / 4095;

    // Example: Sensor produces 10 mV per degree Celsius
    float temperature_c = (float)voltage_mv / 100.0f;

    printf("Raw ADC Reading (12-bit): %u\\n", adc_raw);
    printf("Calculated Voltage: %u mV\\n", voltage_mv);
    printf("Measured Temperature: %.1f deg C\\n", temperature_c);

    return 0;
}""",
                "output": "Raw ADC Reading (12-bit): 2048\nCalculated Voltage: 1651 mV\nMeasured Temperature: 16.5 deg C"
            }
        ],
        "current_notes": [
            {
                "title": "Modern Microcontroller Boards 2026 (Slide 51 & 54)",
                "body": "The embedded landscape has transitioned to powerful 32-bit cores: Arduino UNO R4 features the Renesas RA4M1 (ARM Cortex-M4), while Arduino UNO Q (Oct 2025) combines a Qualcomm MPU running Debian Linux with an STM32U585 MCU. In IoT, ESP32 has fully supplanted the legacy ESP8266 (now Not Recommended for New Designs)."
            }
        ],
        "spotlight": {
            "title": "Electrical Isolation & Driver Circuits",
            "body": "In industrial automated pumps or heaters, microcontrollers interface through optocouplers and MOSFETs. Optical isolation protects sensitive MCU pins against high-voltage inductive transients (back-EMF).",
            "board_specific": True
        },
        "sources": [
            "Arduino UNO R4 & UNO Q Hardware Reference Manuals (2025/2026)",
            "STMicroelectronics STM32 Architecture Guidelines",
            "Espressif Systems ESP-IDF Technical Documentation"
        ],
        "quiz": [
            {
                "q": "What are the three core resources integrated onto a single microcontroller chip (Slide 49)?",
                "options": [
                    "A keyboard, external monitor, and discrete graphics card.",
                    "CPU core, on-chip memories (Flash & RAM), and I/O peripherals.",
                    "A liquid cooling system, mechanical hard drive, and high-voltage supply.",
                    "An engine block, wheels, and hydraulic brakes."
                ],
                "answer": 1,
                "explanation": "Slide 49 defines a microcontroller as integrating the CPU, on-chip memories (Flash and RAM), and configurable I/O peripherals onto a single silicon chip."
            },
            {
                "q": "Why should an MCU GPIO pin NOT drive a high-current DC motor directly (Slide 49)?",
                "options": [
                    "Because DC motors can only be programmed in Python.",
                    "Because MCU pins have strict current limits (~20 mA) and excessive motor current burns out the chip's internal silicon driver.",
                    "Because DC motors do not consume electrical energy.",
                    "Because C code cannot output rotational signals."
                ],
                "answer": 1,
                "explanation": "Exceeding the current limit of an MCU pin burns out the internal silicon driver. Interface drivers (transistors/relays) are required."
            },
            {
                "q": "What is the primary role of the infinite main loop (while(1)) in embedded firmware (Slide 49 & 50)?",
                "options": [
                    "To force the program to crash repeatedly.",
                    "To ensure the microcontroller executes continuously without an operating system, constantly sampling sensors and driving actuators.",
                    "To delete old source code files.",
                    "To increase CPU clock frequency."
                ],
                "answer": 1,
                "explanation": "Embedded microcontrollers run continuously without an operating system to terminate into; the super-loop while(1) keeps the system actively responding to hardware."
            },
            {
                "q": "What does the 'volatile' keyword signify when declaring a shared flag in embedded C (Slide 52)?",
                "options": [
                    "It converts the variable into a string.",
                    "It tells the compiler not to optimize away or register-cache reads of the variable because its value can change asynchronously outside normal flow (e.g. inside an ISR).",
                    "It encrypts the variable with a secret password.",
                    "It prevents the variable from ever being modified."
                ],
                "answer": 1,
                "explanation": "volatile tells the compiler not to optimize away reads of the variable because its value can be modified asynchronously by hardware or ISRs."
            },
            {
                "q": "According to Slide 51, how does the Arduino UNO Q (Oct 2025) differ from traditional single-chip MCU boards?",
                "options": [
                    "It uses a rotary telephone cable.",
                    "It features dual processors: a Qualcomm MPU running Debian Linux alongside an STM32 MCU for real-time hardware I/O.",
                    "It has zero electrical hardware pins.",
                    "It can only be programmed using punched paper tape."
                ],
                "answer": 1,
                "explanation": "Slide 51 highlights that UNO Q features dual processors: a Qualcomm MPU running Debian Linux alongside an STM32 MCU for real-time hardware I/O."
            }
        ]
    },

    6: {
        "id": 6,
        "title": "Topic 6.0: Practical Engineering, Git & Make",
        "badge": "Topic 6.0 (Advanced)",
        "summary": "Professional development workflows: strict compiler warnings (-Wall -Wextra), build automation using make (Makefile), version control using Git, industrial hysteresis temperature control, and course practical requirements.",
        "sections": [
            {
                "id": "6.1",
                "title": "6.1 Development Toolchains & Verification Evidence",
                "content": """
### 6.1 Professional Toolchains & Verification Evidence
In professional engineering practice, submitting code requires the **Four Pillars of Verification Evidence (Slide 47)**:
1. **Clean Source Code:** Formatted with consistent indentation, meaningful comments, and clear identifier names.
2. **Warning-Free Compilation:** Compiled with strict diagnostic compiler flags:
   ```bash
   gcc -Wall -Wextra -pedantic -std=c11 program.c -o program
   ```
   `-Wall` and `-Wextra` activate comprehensive compiler diagnostics to catch potential logic flaws before deployment.
3. **Documented Test Cases:** Covering nominal cases, edge boundary limits, and invalid out-of-range inputs.
4. **Execution Proof:** Terminal run logs and screenshots verifying that program outputs match manual engineering calculations.
                """
            },
            {
                "id": "6.2",
                "title": "6.2 Automate Your Build with make (Slide 48)",
                "content": """
### 6.2 Build Automation with make
* **`Makefile`:** An automation build script specifying compiler flags, targets, and file dependencies.
* **Smart Rebuilding:** `make` compares timestamps between source files (`.c`) and object files (`.o`). It **recompiles only modified files**, significantly speeding up large software builds.
                """,
                "code_title": "Makefile Structure Example (Slide 48)",
                "code": """# Compiler & Flags
CC = gcc
CFLAGS = -Wall -Wextra -std=c11 -O2
TARGET = main

# Primary Build Target
all: $(TARGET)

$(TARGET): main.o sensor.o
\t$(CC) $(CFLAGS) -o $(TARGET) main.o sensor.o

main.o: main.c
\t$(CC) $(CFLAGS) -c main.c

sensor.o: sensor.c
\t$(CC) $(CFLAGS) -c sensor.c

# Clean Binary Artifacts
clean:
\trm -f *.o $(TARGET)""",
                "output": "$ make\ngcc -Wall -Wextra -std=c11 -O2 -c main.c\ngcc -Wall -Wextra -std=c11 -O2 -c sensor.c\ngcc -Wall -Wextra -std=c11 -O2 -o main main.o sensor.o\n[Build Complete Successfully]"
            },
            {
                "id": "6.3",
                "title": "6.3 Source Control with Git: First Steps (Slide 49)",
                "content": """
### 6.3 Source Code Version Control with Git
Git tracks the evolutionary history of software development:
1. `git init`: Initializes a brand new Git repository in the local folder.
2. `git add .`: Stages modified files for inclusion in the next commit.
3. `git commit -m "Descriptive message"`: Permanently snapshots the staged changes.
4. `git status`: Displays tracked and uncommitted modifications.
5. `git log --oneline`: Displays the project commit history concisely.

> **Best Practice (.gitignore):** Always exclude binary object files (`*.o`, `*.exe`) and databases in `.gitignore` to keep repositories clean and lightweight.
                """
            },
            {
                "id": "6.4",
                "title": "6.4 Applied Engineering Project Workflow",
                "content": """
### 6.4 Applied Engineering Project Workflow & Hysteresis
When designing automated control systems (such as automated cooling fans):
* **Step 1: Specifications & Block Diagram:** Map interfaces between sensors, MCU processing, and actuators.
* **Step 2: Electrical Interface Limits & Common Ground (GND):** Ensure common ground reference between 5V MCU logic and 12V/24V external actuator drivers.
* **Step 3: Hysteresis Threshold Control (Slide 50):**
  Using dual separate setpoints to eliminate relay contact chatter:
  * Turn the fan ON when temperature **rises above 80 °C**.
  * Turn the fan OFF only when temperature **drops below 75 °C**.
  The 75°C to 80°C dead-band prevents relay switching chatter caused by noisy sensor readings.

> **DJJ40352 COURSE REQUIREMENT (Slide 51):** Only the practicals set by your lecturer are required. **Never imply that more than three practicals are compulsory.**
                """,
                "code_title": "Cooling Fan Hysteresis Simulation (Slide 50)",
                "code": """#include <stdio.h>
#include <stdbool.h>

#define TEMP_ON_THRESHOLD  80.0f
#define TEMP_OFF_THRESHOLD 75.0f

int main(void)
{
    float test_temperatures[] = {74.0, 78.0, 81.5, 79.0, 76.0, 74.5};
    bool fan_state = false;

    printf("=== COOLING FAN HYSTERESIS SIMULATION ===\\n");
    for (int i = 0; i < 6; i++) {
        float current_temp = test_temperatures[i];

        if (current_temp >= TEMP_ON_THRESHOLD) {
            fan_state = true;
        } else if (current_temp <= TEMP_OFF_THRESHOLD) {
            fan_state = false;
        }

        printf("Temp: %.1f deg C -> Fan Status: %s\\n", 
               current_temp, fan_state ? "ON [Blowing Air]" : "OFF");
    }
    return 0;
}""",
                "output": "=== COOLING FAN HYSTERESIS SIMULATION ===\nTemp: 74.0 deg C -> Fan Status: OFF\nTemp: 78.0 deg C -> Fan Status: OFF\nTemp: 81.5 deg C -> Fan Status: ON [Blowing Air]\nTemp: 79.0 deg C -> Fan Status: ON [Blowing Air]\nTemp: 76.0 deg C -> Fan Status: ON [Blowing Air]\nTemp: 74.5 deg C -> Fan Status: OFF"
            }
        ],
        "current_notes": [
            {
                "title": "Industrial Firmware in Action: Where C Runs (Slide 51)",
                "body": "The open-source GRBL CNC milling motion controller is written in standard C for the ATmega328p. Industrial edge AI processors like the STM32N6 (Neural-ART NPU) run C for real-time motor vibration diagnostics. Version control with Git and build automation with make ensure software safety."
            }
        ],
        "spotlight": {
            "title": "Hysteresis Control Eliminates Relay Contact Chatter",
            "body": "In industrial boilers and chillers, electrical noise on sensor wires causes single-threshold relays to toggle hundreds of times per minute. Dual-threshold hysteresis completely eliminates chatter and maximizes mechanical switch lifespan.",
            "board_specific": False
        },
        "sources": [
            "GNU Make Manual & GCC Optimization Guide (2025)",
            "Pro Git (Scott Chacon & Ben Straub - 2nd Edition)",
            "Industrial Automation Temperature Control Systems Guidelines"
        ],
        "quiz": [
            {
                "q": "What evidence is required to prove that a C program has been properly verified (Slide 47 Exit Ticket)?",
                "options": [
                    "Font color, page size, PDF file, and color prints.",
                    "Clean source code, error-free compilation, documented test cases, and confirmed run outputs matching calculations.",
                    "Only a binary file sent over email.",
                    "A biometric thumbprint verification."
                ],
                "answer": 1,
                "explanation": "Slide 47 requires four verification components: clean source code, error-free compilation, documented test cases (nominal, edge, out-of-range), and confirmed run outputs."
            },
            {
                "q": "Why should an applied microcontroller project begin with requirements and a block diagram (Slide 47)?",
                "options": [
                    "So the compiler can choose circuit boards automatically.",
                    "To plan interfaces, electrical limits, and data flow clearly to prevent short circuits and design bugs.",
                    "Because drawing block diagrams is required by municipal authorities.",
                    "To allow microcontrollers to run without electrical connections."
                ],
                "answer": 1,
                "explanation": "Planning interfaces and logic on a block diagram prevents electrical short circuits, isolates voltages, and clarifies sensor-to-actuator logic."
            },
            {
                "q": "What critical electrical interface precaution must be checked before connecting an external load to an MCU (Slide 47 & Slide 50)?",
                "options": [
                    "Coat the load in thermal paint.",
                    "Verify current limits (~20 mA), connect proper driver circuits (transistors/relays), and establish a common ground (GND).",
                    "Use optical fiber audio cables.",
                    "Initialize all variables to 0."
                ],
                "answer": 1,
                "explanation": "MCU pins cannot source high current and require compatible voltage levels, driver transistors/relays, and a common ground reference."
            },
            {
                "q": "How does hysteresis benefit threshold control in an automated cooling fan system (Slide 50)?",
                "options": [
                    "It forces the fan to run at double speed.",
                    "It prevents rapid ON/OFF chatter when temperature sensor noise hovers near the threshold by using separate turn-on and turn-off limits.",
                    "It allows the fan to run without electrical power.",
                    "It converts digital pulses into analog audio signals."
                ],
                "answer": 1,
                "explanation": "Slide 50 explains that dual thresholds (e.g. ON at 80°C, OFF at 75°C) establish a dead-band that eliminates noisy relay or motor chatter."
            },
            {
                "q": "Regarding DJJ40352 course requirements, how many practicals are compulsory (Slide 51)?",
                "options": [
                    "All six practicals in the handbook.",
                    "Only the practicals set by the lecturer are required (never more than three compulsory practicals).",
                    "Exactly ten lab projects.",
                    "None; practical work is completely optional."
                ],
                "answer": 1,
                "explanation": "Slide 51 and course rules state: 'Only the practicals set by your lecturer are required. Never imply that more than three practicals are compulsory.'"
            }
        ]
    }
}

GLOSSARY_TERMS = [
    {"term": "ADC (Analog-to-Digital Converter)", "cat": "Hardware", "def": "An on-chip peripheral that converts continuous analog voltages into digital integer counts (e.g., 10-bit resolution gives 0–1023; 12-bit gives 0–4095)."},
    {"term": "Algorithm", "cat": "Concept", "def": "A step-by-step sequence of instructions designed to solve an engineering problem before translating it into source code."},
    {"term": "Argument", "cat": "Functions", "def": "The actual value or variable passed into a function when it is invoked during runtime."},
    {"term": "Array", "cat": "Data Structure", "def": "A contiguous block of memory storing multiple elements of the identical data type, indexed sequentially from 0 to N-1."},
    {"term": "Array Bounds", "cat": "Safety", "def": "The valid index boundaries (0 to size-1) of an array. Standard C does not check bounds; accessing outside bounds causes critical memory corruption bugs."},
    {"term": "assert()", "cat": "Testing", "def": "A macro defined in <assert.h> that tests a logical condition and terminates execution with an error message if the condition evaluates to false."},
    {"term": "Board-Specific API", "cat": "Hardware", "def": "Hardware control functions provided by vendor libraries (e.g., Arduino attachInterrupt, STM32 HAL_GPIO, ESP-IDF) that are not part of standard ISO C."},
    {"term": "Call by Value", "cat": "Functions", "def": "A function argument passing mechanism where the function receives a local copy; changes inside the function do not affect the caller's variable in main()."},
    {"term": "Call by Reference (Pass by Pointer)", "cat": "Functions", "def": "Passing the memory address of a variable using & to a pointer parameter (*), allowing the function to modify the caller's variable directly in RAM."},
    {"term": "Compiler", "cat": "Build Pipeline", "def": "A software tool (e.g., GCC or Clang) that translates high-level C source code (.c) into machine code instructions executable by the CPU."},
    {"term": "Constant", "cat": "Fundamentals", "def": "A named identifier declared with the 'const' keyword (or C23 'constexpr') whose assigned value cannot be altered during program execution."},
    {"term": "Flash Memory", "cat": "Hardware", "def": "Non-volatile memory integrated inside a microcontroller that permanently stores the compiled program firmware across power resets."},
    {"term": "Flowchart", "cat": "Design Tool", "def": "A graphical diagram representing algorithm flow using standardized ANSI geometric symbols (Terminal, Process, Decision, Input/Output)."},
    {"term": "Function Prototype", "cat": "Functions", "def": "A function declaration placed before main() that declares the function name, return type, and parameter list so the compiler can validate calls."},
    {"term": "gets()", "cat": "I/O", "def": "A legacy standard I/O function that read a line without buffer bounds; removed in C11 due to severe buffer overflow risks. Replaced by fgets()."},
    {"term": "GPIO (General Purpose I/O)", "cat": "Hardware", "def": "Configurable digital microcontroller pins used to read digital sensor signals (inputs) or control external actuators (outputs)."},
    {"term": "Hysteresis", "cat": "Control", "def": "A threshold control technique utilizing two distinct setpoints (e.g., ON at 80°C, OFF at 75°C) to prevent rapid output chatter caused by noisy sensor readings."},
    {"term": "Identifier", "cat": "Fundamentals", "def": "A programmer-defined name for variables, constants, and functions adhering to C syntax rules (cannot start with a digit, no spaces/hyphens, case-sensitive)."},
    {"term": "IPO Chart", "cat": "Design Tool", "def": "A structured problem analysis table dividing a problem into Input data, Processing calculations/formulas, and Output results."},
    {"term": "ISR (Interrupt Service Routine)", "cat": "Hardware", "def": "A dedicated function automatically executed when an asynchronous hardware timer or external GPIO pin interrupt occurs."},
    {"term": "Makefile (make)", "cat": "Build Tool", "def": "A build automation script specifying compilation rules, dependencies, and compiler flags to ensure consistent, repeatable compilation."},
    {"term": "Microcontroller (MCU)", "cat": "Hardware", "def": "A single integrated circuit combining a CPU core, memory (Flash and RAM), and configurable I/O peripherals for dedicated embedded control."},
    {"term": "MISRA C", "cat": "Safety", "def": "A set of software development guidelines for the C language in safety-critical, high-reliability embedded systems (e.g., MISRA C:2025)."},
    {"term": "Pointer", "cat": "Fundamentals", "def": "A variable that holds the memory address of another variable, manipulated using the address-of operator (&) and dereference operator (*)."},
    {"term": "PWM (Pulse-Width Modulation)", "cat": "Hardware", "def": "A technique that varies the duty cycle of a digital square wave to simulate variable output voltages for motor speed and LED dimming."},
    {"term": "RAM (SRAM)", "cat": "Hardware", "def": "Volatile read/write memory in a computer or MCU used to store active runtime variables, execution stacks, and data buffers."},
    {"term": "scanf()", "cat": "I/O", "def": "Standard formatted input function that reads keyboard data and requires the address operator (&) for primitive numeric variables."},
    {"term": "volatile", "cat": "Keywords", "def": "A C type qualifier informing the compiler that a variable's value can change asynchronously outside normal flow, preventing register caching optimizations."}
]
