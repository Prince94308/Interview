const DATA_PART_1 = [
  // ===== TOPIC 1: java-basics (18 questions) =====
  // 7 Basic, 7 Medium, 4 Advanced
  // At least 5 Coding, 3 Scenario-based

  {
    topic: "java-basics",
    level: "Basic",
    type: "Theory",
    question: "What is Java and why is it called a platform-independent language?",
    answer: "Java is a **high-level**, **object-oriented** programming language developed by **Sun Microsystems** (now owned by Oracle). It is called **platform-independent** because Java code is compiled into **bytecode** by the Java compiler. This bytecode is not specific to any operating system. Instead, it runs on the **Java Virtual Machine (JVM)**, which is available for every major platform. So you write your code once, and it can run on Windows, Mac, or Linux without changes. This is known as the **\"Write Once, Run Anywhere\" (WORA)** principle.",
    realWorld: "Think of bytecode like a universal movie file — no matter what TV brand you have, a media player (JVM) can play it."
  },
  {
    topic: "java-basics",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between JDK, JRE, and JVM?",
    answer: "**JVM (Java Virtual Machine)** is the engine that actually runs Java bytecode. It is platform-specific — each OS has its own JVM. **JRE (Java Runtime Environment)** includes the JVM plus **core libraries** needed to run Java applications. If you only want to run a Java program, you need JRE. **JDK (Java Development Kit)** includes the JRE plus **development tools** like the compiler (javac), debugger, and other utilities. If you want to develop Java programs, you need JDK. So the relationship is: **JDK ⊃ JRE ⊃ JVM**.",
    realWorld: "JVM is like a car engine, JRE is the full car you can drive, and JDK is the car plus the mechanic's toolkit to build and repair it."
  },
  {
    topic: "java-basics",
    level: "Basic",
    type: "Theory",
    question: "What are the primitive data types in Java?",
    answer: "Java has **8 primitive data types**. For whole numbers: **byte** (1 byte), **short** (2 bytes), **int** (4 bytes), and **long** (8 bytes). For decimal numbers: **float** (4 bytes) and **double** (8 bytes). For single characters: **char** (2 bytes, stores Unicode). For true/false values: **boolean** (1 bit conceptually). The most commonly used are **int** for integers, **double** for decimals, **boolean** for conditions, and **char** for characters. Primitives are stored directly in **stack memory** and are faster than reference types.",
    realWorld: "Primitive types are like fixed-size containers — a shoebox for shoes, a jar for cookies. Each has a specific size and purpose."
  },
  {
    topic: "java-basics",
    level: "Basic",
    type: "Coding",
    question: "Write a simple Java program that prints 'Hello, World!' to the console.",
    answer: "Every Java program needs a **class** and a **main method** as the entry point. The class name should match the file name. **System.out.println()** is used to print output to the console. The **main method** signature is always **public static void main(String[] args)** — public so JVM can access it, static so no object is needed, void because it returns nothing. The **String[] args** parameter allows command-line arguments to be passed to the program.",
    realWorld: "The main method is like the front door of a house — it's the only way the JVM knows how to enter your program.",
    code: "public class HelloWorld {\n\tpublic static void main(String[] args) {\n\t\tSystem.out.println(\"Hello, World!\");\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Basic",
    type: "Coding",
    question: "How do you declare variables of different data types in Java? Show examples.",
    answer: "In Java, you declare a variable by specifying the **data type** followed by the **variable name**, and optionally assign a value. For primitives, the value is stored directly. For **reference types** like String, the variable holds a reference to an object in **heap memory**. Variable names must start with a letter, underscore, or dollar sign — not a digit. Java is **strongly typed**, meaning once you declare a variable's type, you cannot store a different type in it without explicit casting.",
    realWorld: "Declaring a variable is like labeling a jar in your kitchen — once you write 'Sugar' on it, everyone knows what goes inside.",
    code: "public class Variables {\n\tpublic static void main(String[] args) {\n\t\tint age = 25;\n\t\tdouble salary = 50000.50;\n\t\tchar grade = 'A';\n\t\tboolean isActive = true;\n\t\tString name = \"Rahul\";\n\t\t\n\t\tSystem.out.println(name + \" is \" + age + \" years old.\");\n\t\tSystem.out.println(\"Salary: \" + salary);\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between primitive and reference data types in Java?",
    answer: "**Primitive types** store actual values directly in **stack memory**. They are the 8 built-in types like int, double, boolean, etc. They have fixed sizes and are very fast to access. **Reference types** store the **memory address** (reference) of an object that lives in **heap memory**. Examples include String, arrays, and any class you create. When you assign a reference variable to another, both point to the **same object**. Primitives have **default values** (0, false, etc.) when used as class fields, while reference types default to **null**.",
    realWorld: "A primitive is like holding cash in your hand — you have the actual value. A reference is like holding a locker key — the key points to where the real stuff is stored."
  },
  {
    topic: "java-basics",
    level: "Basic",
    type: "Coding",
    question: "How do you take user input using Scanner in Java?",
    answer: "The **Scanner** class from **java.util** package is used to read user input. You create a Scanner object by passing **System.in** which represents the keyboard. Use **nextInt()** for integers, **nextDouble()** for decimals, **nextLine()** for full strings, and **next()** for a single word. Always remember to **close the scanner** after use to prevent resource leaks. One common pitfall is mixing **nextInt()** and **nextLine()** — after nextInt(), a leftover newline character stays in the buffer, so you may need an extra nextLine() call.",
    realWorld: "Scanner is like a waiter taking your order — it listens to what you type and writes it down for the program to use.",
    code: "import java.util.Scanner;\n\npublic class UserInput {\n\tpublic static void main(String[] args) {\n\t\tScanner sc = new Scanner(System.in);\n\t\t\n\t\tSystem.out.print(\"Enter your name: \");\n\t\tString name = sc.nextLine();\n\t\t\n\t\tSystem.out.print(\"Enter your age: \");\n\t\tint age = sc.nextInt();\n\t\t\n\t\tSystem.out.println(\"Hello \" + name + \", you are \" + age + \" years old.\");\n\t\tsc.close();\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Basic",
    type: "Theory",
    question: "What are the different types of comments in Java?",
    answer: "Java supports three types of comments. **Single-line comments** start with **//** and everything after it on that line is ignored by the compiler. **Multi-line comments** start with **/*** and end with ***/** — useful for commenting out blocks of code. **Javadoc comments** start with **/****  and end with ***/** — these are special comments used to generate **API documentation**. Javadoc supports tags like **@param**, **@return**, and **@author**. Comments don't affect program execution but are crucial for code readability and team collaboration.",
    realWorld: "Comments are like sticky notes on your code — they help you and your teammates understand what the code does without reading every line."
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between widening and narrowing type casting in Java?",
    answer: "**Widening (implicit) casting** happens automatically when you convert a smaller type to a larger type. For example, int to double. There is no data loss, so Java does it for you. The order is: byte → short → int → long → float → double. **Narrowing (explicit) casting** is when you convert a larger type to a smaller type, like double to int. This can cause **data loss**, so you must do it manually using **(targetType)** syntax. Java will not do narrowing automatically because it wants to protect you from losing data unexpectedly.",
    realWorld: "Widening is like pouring water from a small glass into a big bucket — easy and safe. Narrowing is like pouring from a bucket into a glass — you might spill some.",
    code: "public class TypeCasting {\n\tpublic static void main(String[] args) {\n\t\t// Widening (automatic)\n\t\tint num = 100;\n\t\tdouble d = num; // int to double\n\t\tSystem.out.println(\"Widened: \" + d); // 100.0\n\t\t\n\t\t// Narrowing (manual)\n\t\tdouble price = 99.99;\n\t\tint rounded = (int) price; // double to int\n\t\tSystem.out.println(\"Narrowed: \" + rounded); // 99\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Theory",
    question: "Explain the 'final' keyword in Java. Where can it be used?",
    answer: "The **final** keyword can be used in three places. A **final variable** becomes a **constant** — once assigned, its value cannot change. A **final method** cannot be **overridden** by subclasses, which is useful when you want to lock down critical logic. A **final class** cannot be **extended** (inherited from) at all — String and Math are examples of final classes. For reference types, final means the **reference** cannot change, but the **object's internal state** can still be modified. Use final to make your intentions clear and improve code safety.",
    realWorld: "Final is like writing in permanent marker — once you write a value, you can't erase or change it. The writing is locked in forever."
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Theory",
    question: "What is the 'static' keyword in Java and when should you use it?",
    answer: "The **static** keyword means something belongs to the **class** itself, not to any specific object. A **static variable** is shared across all instances — if one object changes it, all objects see the change. A **static method** can be called without creating an object, like **Math.sqrt()**. Static methods cannot access **instance variables** or **this** keyword because they run at the class level. A **static block** runs once when the class is first loaded, useful for initialization. Use static when the behavior or data is common to all objects.",
    realWorld: "A static variable is like the Wi-Fi password in an office — it's shared by everyone, and if the admin changes it, everyone gets the new one."
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Coding",
    question: "Demonstrate the use of all types of operators in Java: arithmetic, relational, logical, bitwise, and ternary.",
    answer: "Java has several operator categories. **Arithmetic operators** (+, -, *, /, %) perform math. **Relational operators** (==, !=, >, <, >=, <=) compare values and return boolean. **Logical operators** (&&, ||, !) combine boolean expressions — && is short-circuit AND, || is short-circuit OR. **Bitwise operators** (&, |, ^, ~, <<, >>) work on individual bits of integers. The **ternary operator** (condition ? value1 : value2) is a compact if-else. Understanding **operator precedence** is important to avoid bugs in complex expressions.",
    realWorld: "Operators are the verbs of programming — they tell the computer what action to perform on your data, just like '+' tells a calculator to add.",
    code: "public class Operators {\n\tpublic static void main(String[] args) {\n\t\t// Arithmetic\n\t\tint a = 10, b = 3;\n\t\tSystem.out.println(\"Sum: \" + (a + b));    // 13\n\t\tSystem.out.println(\"Mod: \" + (a % b));    // 1\n\t\t\n\t\t// Relational\n\t\tSystem.out.println(\"a > b: \" + (a > b));  // true\n\t\t\n\t\t// Logical\n\t\tboolean x = true, y = false;\n\t\tSystem.out.println(\"AND: \" + (x && y));   // false\n\t\t\n\t\t// Bitwise\n\t\tSystem.out.println(\"a & b: \" + (a & b));  // 2\n\t\t\n\t\t// Ternary\n\t\tString result = (a > b) ? \"a is greater\" : \"b is greater\";\n\t\tSystem.out.println(result);\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Scenario",
    question: "You're working on a banking application and a developer used 'double' to store account balances. Customers are complaining about small rounding errors in transactions. What is the problem and how would you fix it?",
    answer: "The problem is that **float** and **double** use **binary floating-point** representation and cannot precisely represent many decimal fractions like 0.1 or 0.01. This causes tiny rounding errors that accumulate over multiple transactions, leading to incorrect balances. The fix is to use **BigDecimal** class from **java.math** package for all monetary calculations. BigDecimal stores numbers as exact **decimal values** and supports precise arithmetic. Always create BigDecimal from **String** (not double) to avoid inheriting the same precision issues. This is a well-known best practice in financial software.",
    realWorld: "It's like measuring flour with a cup that's slightly off — one scoop is fine, but after 100 scoops, your recipe is noticeably wrong."
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Scenario",
    question: "A junior developer wrote a method that takes a String parameter and modifies it inside the method, but the original String in the calling code doesn't change. Why?",
    answer: "This happens because **String is immutable** in Java. When you \"modify\" a String inside a method, you're actually creating a **new String object** and pointing the local reference to it. The original reference in the calling code still points to the **old object**. Java is **pass-by-value** — for reference types, it passes a **copy of the reference**, not the reference itself. So reassigning inside the method only changes the local copy. To work around this, you can return the new String, use **StringBuilder**, or wrap the String in a mutable object.",
    realWorld: "It's like giving someone a photocopy of your house address — if they write a new address on their copy, your original paper still has the old address."
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Coding",
    question: "What is the difference between System.out.print(), System.out.println(), and System.out.printf()? Show examples.",
    answer: "**print()** outputs text without adding a new line at the end — the cursor stays on the same line. **println()** outputs text and moves the cursor to the **next line** automatically. **printf()** is used for **formatted output**, similar to C language. It uses format specifiers like **%d** for integers, **%f** for decimals, **%s** for strings, and **%.2f** to control decimal places. printf() gives you fine control over how your output looks, which is great for generating reports or aligning columns of data neatly.",
    realWorld: "print is like texting without hitting enter, println is texting and hitting enter, and printf is crafting a perfectly formatted email.",
    code: "public class OutputDemo {\n\tpublic static void main(String[] args) {\n\t\t// print - no newline\n\t\tSystem.out.print(\"Hello \");\n\t\tSystem.out.print(\"World\");\n\t\tSystem.out.println(); // manual newline\n\t\t\n\t\t// println - adds newline\n\t\tSystem.out.println(\"Hello World\");\n\t\t\n\t\t// printf - formatted output\n\t\tString name = \"Rahul\";\n\t\tint age = 25;\n\t\tdouble salary = 50000.758;\n\t\tSystem.out.printf(\"Name: %s, Age: %d%n\", name, age);\n\t\tSystem.out.printf(\"Salary: %.2f%n\", salary); // 50000.76\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Advanced",
    type: "Theory",
    question: "What happens internally when the JVM executes a Java program? Explain the class loading mechanism.",
    answer: "When you run a Java program, the **JVM** goes through several steps. First, the **Class Loader** subsystem loads the .class file into memory. It has three loaders: **Bootstrap** (loads core Java classes), **Extension** (loads extension classes), and **Application** (loads your classes). The loaded bytecode is then **verified** by the Bytecode Verifier for security. Next, the **Execution Engine** processes it — the **Interpreter** reads bytecode line by line, and the **JIT (Just-In-Time) compiler** optimizes hot code into native machine code for better performance. The **Garbage Collector** automatically reclaims unused memory in the heap.",
    realWorld: "It's like a restaurant: the host (class loader) seats you, the waiter (interpreter) takes your order, and the chef (JIT) prepares optimized dishes for regular customers."
  },
  {
    topic: "java-basics",
    level: "Advanced",
    type: "Scenario",
    question: "You have a constant configuration value that should never change and must be accessible without creating an object. How would you implement this in Java? What combination of keywords would you use?",
    answer: "You should declare the variable as **public static final**. **static** ensures it belongs to the class, so no object creation is needed. **final** ensures the value cannot be changed after assignment. By convention, constant names use **UPPER_SNAKE_CASE**. For example: **public static final double TAX_RATE = 0.18;**. This is the standard Java pattern for constants. If you have many related constants, consider using an **enum** instead. You can also group constants in a dedicated **utility class** with a **private constructor** to prevent instantiation.",
    realWorld: "It's like the speed limit sign on a highway — everyone can see it (public), it applies to the road itself not individual cars (static), and it doesn't change (final).",
    code: "public class AppConfig {\n\tpublic static final String APP_NAME = \"MyBankApp\";\n\tpublic static final double TAX_RATE = 0.18;\n\tpublic static final int MAX_LOGIN_ATTEMPTS = 3;\n\t\n\t// Private constructor prevents instantiation\n\tprivate AppConfig() {}\n\t\n\tpublic static void main(String[] args) {\n\t\tSystem.out.println(\"App: \" + AppConfig.APP_NAME);\n\t\tSystem.out.println(\"Tax: \" + AppConfig.TAX_RATE);\n\t\t// AppConfig.TAX_RATE = 0.20; // Compile error!\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Advanced",
    type: "Theory",
    question: "What are bitwise operators in Java and when would you use them in real-world applications?",
    answer: "**Bitwise operators** work on individual **bits** of integer values. **& (AND)** returns 1 if both bits are 1. **| (OR)** returns 1 if either bit is 1. **^ (XOR)** returns 1 if bits are different. **~ (NOT)** flips all bits. **<< (left shift)** multiplies by powers of 2, and **>> (right shift)** divides by powers of 2. Real-world uses include **permission systems** (Linux file permissions use bitmasks), **flag management** (combining multiple boolean options into one integer), **encryption algorithms**, and **performance optimization** where bit shifts replace multiplication/division.",
    realWorld: "Bitwise operations are like light switches on a panel — each switch (bit) controls one feature independently, and you can flip or check them individually.",
    code: "public class BitwiseDemo {\n\tpublic static void main(String[] args) {\n\t\t// Permission system using bitmask\n\t\tfinal int READ = 4;    // 100\n\t\tfinal int WRITE = 2;   // 010\n\t\tfinal int EXECUTE = 1; // 001\n\t\t\n\t\tint userPermission = READ | WRITE; // 110 = 6\n\t\t\n\t\t// Check if user has READ permission\n\t\tboolean canRead = (userPermission & READ) != 0;\n\t\tSystem.out.println(\"Can read: \" + canRead); // true\n\t\t\n\t\t// Check if user has EXECUTE permission\n\t\tboolean canExec = (userPermission & EXECUTE) != 0;\n\t\tSystem.out.println(\"Can execute: \" + canExec); // false\n\t}\n}"
  },
  {
    topic: "java-basics",
    level: "Advanced",
    type: "Coding",
    question: "What is the difference between var keyword (Java 10+) and explicitly declaring types? Show examples and limitations.",
    answer: "The **var** keyword (introduced in **Java 10**) enables **local variable type inference**. The compiler infers the type from the assigned value, so you don't have to write it explicitly. It only works for **local variables** with an initializer — you cannot use var for method parameters, return types, or class fields. It also cannot be initialized with **null** alone since the compiler can't infer the type. var improves readability for long generic types like **Map<String, List<Integer>>** but should be avoided when the type isn't obvious from the right-hand side.",
    realWorld: "var is like saying 'give me one of those' while pointing at a cake — the baker (compiler) figures out you want a cake. But you must be pointing at something!",
    code: "import java.util.List;\nimport java.util.ArrayList;\nimport java.util.Map;\nimport java.util.HashMap;\n\npublic class VarDemo {\n\tpublic static void main(String[] args) {\n\t\t// var infers the type\n\t\tvar name = \"Rahul\";          // inferred as String\n\t\tvar age = 25;                 // inferred as int\n\t\tvar scores = new ArrayList<Integer>(); // inferred\n\t\t\n\t\t// Useful for complex generics\n\t\tvar map = new HashMap<String, List<Integer>>();\n\t\t\n\t\t// These will NOT compile:\n\t\t// var x;           // no initializer\n\t\t// var y = null;     // can't infer type\n\t\t\n\t\tSystem.out.println(name.getClass().getSimpleName()); // String\n\t}\n}"
  },

  // ===== TOPIC 2: control-statements (12 questions) =====
  // 4 Basic, 5 Medium, 3 Advanced
  // At least 4 Coding, 2 Scenario-based

  {
    topic: "control-statements",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between if, if-else, and nested if statements in Java?",
    answer: "An **if** statement checks a single condition — if it's true, the code block runs; otherwise, nothing happens. **if-else** adds an alternative — if the condition is true, the first block runs; if false, the else block runs. One of the two blocks will **always** execute. **Nested if** means placing an if statement **inside** another if statement, creating multiple levels of checks. Each level narrows down the condition further. Use simple if for one check, if-else for two-way decisions, and nested if when decisions depend on previous conditions being true first.",
    realWorld: "If is like checking 'Is it raining?' before taking an umbrella. If-else is adding 'otherwise wear sunglasses.' Nested if is 'If raining, then check if heavy rain — take a raincoat.'"
  },
  {
    topic: "control-statements",
    level: "Basic",
    type: "Coding",
    question: "Write a Java program to check if a number is positive, negative, or zero using if-else-if ladder.",
    answer: "An **if-else-if ladder** lets you check multiple conditions in sequence. Java evaluates each condition from top to bottom and executes the **first block** whose condition is true. Once a match is found, the remaining conditions are **skipped**. This is more efficient than writing separate if statements because it avoids unnecessary checks. Always place the **most likely condition first** for better performance. The final **else** acts as a catch-all default case for any remaining scenarios.",
    realWorld: "It's like a sorting machine at a factory — each item goes through checkpoints one by one, and the first matching bin catches it.",
    code: "import java.util.Scanner;\n\npublic class NumberCheck {\n\tpublic static void main(String[] args) {\n\t\tScanner sc = new Scanner(System.in);\n\t\tSystem.out.print(\"Enter a number: \");\n\t\tint num = sc.nextInt();\n\t\t\n\t\tif (num > 0) {\n\t\t\tSystem.out.println(num + \" is Positive\");\n\t\t} else if (num < 0) {\n\t\t\tSystem.out.println(num + \" is Negative\");\n\t\t} else {\n\t\t\tSystem.out.println(\"The number is Zero\");\n\t\t}\n\t\tsc.close();\n\t}\n}"
  },
  {
    topic: "control-statements",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between for loop, while loop, and do-while loop?",
    answer: "A **for loop** is best when you know the **exact number of iterations** in advance. It combines initialization, condition, and update in one line. A **while loop** is used when you **don't know** how many times the loop will run — it checks the condition **before** each iteration. A **do-while loop** is similar to while, but it checks the condition **after** execution, so the body runs **at least once** guaranteed. All three loops can achieve the same result, but choosing the right one makes your code more readable and expresses your intent clearly.",
    realWorld: "For loop is like doing 10 pushups — you know the count. While loop is like eating until you're full — you check each time. Do-while is like trying food before deciding — you taste at least once."
  },
  {
    topic: "control-statements",
    level: "Basic",
    type: "Coding",
    question: "Write a Java program to print multiplication table of a given number using a for loop.",
    answer: "A **for loop** has three parts: **initialization** (runs once at start), **condition** (checked before each iteration), and **update** (runs after each iteration). Here we initialize i to 1, loop while i is less than or equal to 10, and increment i by 1 each time. Inside the loop body, we multiply the given number by the loop counter. Using **printf** with format specifiers helps align the output neatly. The for loop is ideal here because we know we need exactly **10 iterations** for a standard multiplication table.",
    realWorld: "A for loop is like a teacher calling roll — they start at student 1, call each name, and stop after the last student on the list.",
    code: "import java.util.Scanner;\n\npublic class MultiplicationTable {\n\tpublic static void main(String[] args) {\n\t\tScanner sc = new Scanner(System.in);\n\t\tSystem.out.print(\"Enter a number: \");\n\t\tint num = sc.nextInt();\n\t\t\n\t\tSystem.out.println(\"Multiplication Table of \" + num + \":\");\n\t\tfor (int i = 1; i <= 10; i++) {\n\t\t\tSystem.out.printf(\"%d x %d = %d%n\", num, i, num * i);\n\t\t}\n\t\tsc.close();\n\t}\n}"
  },
  {
    topic: "control-statements",
    level: "Medium",
    type: "Theory",
    question: "What is a switch statement in Java? How does fall-through behavior work?",
    answer: "A **switch** statement evaluates an expression and matches it against multiple **case** labels. When a match is found, the code under that case executes. Without a **break** statement, execution **falls through** to the next case — this means all subsequent cases run until a break is encountered or the switch ends. This fall-through is sometimes used intentionally to group cases that share the same logic. The **default** case runs when no case matches. Switch works with **byte, short, int, char, String** (Java 7+), and **enums**. It's cleaner than long if-else-if chains for discrete value matching.",
    realWorld: "Switch is like an elevator — you press a floor button (case). Fall-through is like an elevator with broken buttons that doesn't stop until someone hits the emergency brake (break)."
  },
  {
    topic: "control-statements",
    level: "Medium",
    type: "Coding",
    question: "Write a Java program using switch-case to determine the day type (weekday or weekend) from a day name.",
    answer: "In this example, we use **switch with String** (available since **Java 7**). The switch compares the input string against each case label. Notice how multiple cases can **fall through** to share the same code block — Monday through Friday all execute the weekday logic. We convert the input to **lowercase** using **toLowerCase()** to make the comparison **case-insensitive**. The **default** case handles invalid inputs. This approach is much cleaner than writing seven separate if-else-if conditions for each day of the week.",
    realWorld: "It's like a receptionist sorting visitors — VIP guests (weekend) go to the lounge, regular visitors (weekday) go to the conference room, and unknown names get turned away (default).",
    code: "import java.util.Scanner;\n\npublic class DayType {\n\tpublic static void main(String[] args) {\n\t\tScanner sc = new Scanner(System.in);\n\t\tSystem.out.print(\"Enter day name: \");\n\t\tString day = sc.nextLine().toLowerCase();\n\t\t\n\t\tswitch (day) {\n\t\t\tcase \"monday\":\n\t\t\tcase \"tuesday\":\n\t\t\tcase \"wednesday\":\n\t\t\tcase \"thursday\":\n\t\t\tcase \"friday\":\n\t\t\t\tSystem.out.println(day + \" is a Weekday\");\n\t\t\t\tbreak;\n\t\t\tcase \"saturday\":\n\t\t\tcase \"sunday\":\n\t\t\t\tSystem.out.println(day + \" is a Weekend\");\n\t\t\t\tbreak;\n\t\t\tdefault:\n\t\t\t\tSystem.out.println(\"Invalid day name!\");\n\t\t}\n\t\tsc.close();\n\t}\n}"
  },
  {
    topic: "control-statements",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between break and continue statements in Java?",
    answer: "**break** immediately **terminates** the entire loop or switch block and moves execution to the statement after the loop. It's used when you've found what you're looking for and there's no reason to keep looping. **continue** skips the **current iteration** and jumps to the next iteration of the loop — the loop itself keeps running. In a for loop, continue goes to the update step; in while/do-while, it goes back to the condition check. Both can make code harder to read if overused, so use them sparingly and consider restructuring your logic if you need many break/continue statements.",
    realWorld: "Break is like leaving a movie theater because you didn't like the film — you're done. Continue is like skipping a boring scene but staying to watch the rest."
  },
  {
    topic: "control-statements",
    level: "Medium",
    type: "Coding",
    question: "Write a Java program to print all prime numbers between 1 and 50 using nested loops with break.",
    answer: "To check if a number is **prime**, we use a **nested loop**. The outer loop goes through each number from 2 to 50. The inner loop checks if the number is divisible by any value from 2 to its **square root** (optimization — no factor can be larger than the square root). If a divisor is found, we use **break** to exit the inner loop early since we already know it's not prime. A boolean flag **isPrime** tracks whether any divisor was found. This approach is efficient because it avoids unnecessary iterations using both the square root optimization and early exit with break.",
    realWorld: "Finding primes is like checking job applicants — if one red flag (divisor) is found, you reject the candidate immediately (break) instead of reading their entire resume.",
    code: "public class PrimeNumbers {\n\tpublic static void main(String[] args) {\n\t\tSystem.out.println(\"Prime numbers between 1 and 50:\");\n\t\t\n\t\tfor (int num = 2; num <= 50; num++) {\n\t\t\tboolean isPrime = true;\n\t\t\t\n\t\t\tfor (int i = 2; i <= Math.sqrt(num); i++) {\n\t\t\t\tif (num % i == 0) {\n\t\t\t\t\tisPrime = false;\n\t\t\t\t\tbreak; // no need to check further\n\t\t\t\t}\n\t\t\t}\n\t\t\t\n\t\t\tif (isPrime) {\n\t\t\t\tSystem.out.print(num + \" \");\n\t\t\t}\n\t\t}\n\t}\n}"
  },
  {
    topic: "control-statements",
    level: "Medium",
    type: "Scenario",
    question: "A developer is processing a list of transactions. Some transactions are flagged as 'invalid'. They want to skip invalid ones and process only valid ones. Which control statement should they use and why?",
    answer: "The developer should use **continue** inside the loop. When the loop encounters an invalid transaction, the **continue** statement skips the rest of the loop body for that iteration and moves to the next transaction. This keeps the code clean because the main processing logic stays at the normal indentation level, rather than being wrapped inside an if block. The alternative is using an if statement to wrap all processing code, but with many processing steps, continue leads to flatter, more readable code. This pattern is called the **\"early skip\"** or **\"guard clause\"** pattern.",
    realWorld: "It's like a quality inspector on an assembly line — when they spot a defective item, they push it aside (continue) and move on to inspect the next item without stopping the whole line."
  },
  {
    topic: "control-statements",
    level: "Advanced",
    type: "Coding",
    question: "What are Java 14+ switch expressions? How are they different from traditional switch? Show an example.",
    answer: "**Switch expressions** (introduced as preview in Java 12, finalized in **Java 14**) improve the traditional switch in several ways. They use the **arrow syntax (->)** which eliminates fall-through, so no break is needed. They can **return a value** using the **yield** keyword or directly through arrow expressions. They also enforce **exhaustiveness** — all possible cases must be covered. Multiple labels can be combined with commas. This makes switch expressions more concise, safer (no accidental fall-through), and functional in style, allowing assignment directly to a variable.",
    realWorld: "Traditional switch is like an old rotary phone where you might accidentally dial extra numbers. Switch expressions are like a smartphone where you tap exactly what you want — clean and precise.",
    code: "public class SwitchExpression {\n\tpublic static void main(String[] args) {\n\t\tint dayNum = 3;\n\t\t\n\t\t// Java 14+ Switch Expression\n\t\tString dayName = switch (dayNum) {\n\t\t\tcase 1 -> \"Monday\";\n\t\t\tcase 2 -> \"Tuesday\";\n\t\t\tcase 3 -> \"Wednesday\";\n\t\t\tcase 4 -> \"Thursday\";\n\t\t\tcase 5 -> \"Friday\";\n\t\t\tcase 6, 7 -> \"Weekend\";\n\t\t\tdefault -> \"Invalid day\";\n\t\t};\n\t\t\n\t\tSystem.out.println(\"Day: \" + dayName); // Wednesday\n\t\t\n\t\t// With yield for complex logic\n\t\tString type = switch (dayNum) {\n\t\t\tcase 1, 2, 3, 4, 5 -> {\n\t\t\t\tSystem.out.println(\"Processing weekday...\");\n\t\t\t\tyield \"Weekday\";\n\t\t\t}\n\t\t\tcase 6, 7 -> \"Weekend\";\n\t\t\tdefault -> \"Unknown\";\n\t\t};\n\t\tSystem.out.println(\"Type: \" + type);\n\t}\n}"
  },
  {
    topic: "control-statements",
    level: "Advanced",
    type: "Theory",
    question: "What is a labeled break in Java? How does it differ from a regular break in nested loops?",
    answer: "A regular **break** only exits the **innermost** loop it is placed in. When you have nested loops, sometimes you need to break out of **all loops at once** — this is where **labeled break** comes in. You place a **label** (an identifier followed by a colon) before the outer loop, and then use **break labelName** to exit directly to that labeled loop. Without labeled break, you would need boolean flags and extra condition checks to achieve the same result, which makes code messy. Java also supports **labeled continue**, which skips to the next iteration of the labeled outer loop.",
    realWorld: "Regular break is like leaving one room in a building. Labeled break is like pulling the fire alarm — you exit the entire building at once, no matter which room you're in.",
    code: "public class LabeledBreak {\n\tpublic static void main(String[] args) {\n\t\t// Finding first pair that sums to target\n\t\tint[] nums = {2, 4, 6, 8, 10};\n\t\tint target = 10;\n\t\t\n\t\touterLoop:\n\t\tfor (int i = 0; i < nums.length; i++) {\n\t\t\tfor (int j = i + 1; j < nums.length; j++) {\n\t\t\t\tif (nums[i] + nums[j] == target) {\n\t\t\t\t\tSystem.out.printf(\"Pair found: %d + %d = %d%n\",\n\t\t\t\t\t\tnums[i], nums[j], target);\n\t\t\t\t\tbreak outerLoop; // exits both loops\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n}"
  },
  {
    topic: "control-statements",
    level: "Advanced",
    type: "Scenario",
    question: "You need to build a simple menu-driven calculator that keeps running until the user chooses to exit. Which loop is best suited and why? Implement it.",
    answer: "A **do-while loop** is the best choice here because the menu should display **at least once** before checking if the user wants to exit. The loop body shows the menu, takes user input, performs the chosen operation, and then the condition checks if the user selected the exit option. Using a while loop would require duplicating the menu display code before the loop or using a flag variable. do-while naturally fits any **menu-driven** application where you want to show options first and then decide whether to continue.",
    realWorld: "It's like a restaurant where the waiter brings the menu first (do), you order and eat, then they ask 'Anything else?' (while condition). You always get to see the menu at least once.",
    code: "import java.util.Scanner;\n\npublic class Calculator {\n\tpublic static void main(String[] args) {\n\t\tScanner sc = new Scanner(System.in);\n\t\tint choice;\n\t\t\n\t\tdo {\n\t\t\tSystem.out.println(\"\\n--- Calculator Menu ---\");\n\t\t\tSystem.out.println(\"1. Add\");\n\t\t\tSystem.out.println(\"2. Subtract\");\n\t\t\tSystem.out.println(\"3. Multiply\");\n\t\t\tSystem.out.println(\"4. Exit\");\n\t\t\tSystem.out.print(\"Choose option: \");\n\t\t\tchoice = sc.nextInt();\n\t\t\t\n\t\t\tif (choice >= 1 && choice <= 3) {\n\t\t\t\tSystem.out.print(\"Enter two numbers: \");\n\t\t\t\tdouble a = sc.nextDouble();\n\t\t\t\tdouble b = sc.nextDouble();\n\t\t\t\t\n\t\t\t\tdouble result = switch (choice) {\n\t\t\t\t\tcase 1 -> a + b;\n\t\t\t\t\tcase 2 -> a - b;\n\t\t\t\t\tcase 3 -> a * b;\n\t\t\t\t\tdefault -> 0;\n\t\t\t\t};\n\t\t\t\tSystem.out.printf(\"Result: %.2f%n\", result);\n\t\t\t} else if (choice != 4) {\n\t\t\t\tSystem.out.println(\"Invalid option!\");\n\t\t\t}\n\t\t} while (choice != 4);\n\t\t\n\t\tSystem.out.println(\"Goodbye!\");\n\t\tsc.close();\n\t}\n}"
  }
];
