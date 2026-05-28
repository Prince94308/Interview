const DATA_PART_5 = [
  // ===== BASIC (7) =====
  {
    topic: "java8",
    level: "Basic",
    type: "Theory",
    question: "What is a lambda expression in Java 8? How is it related to functional interfaces?",
    answer: "A **lambda expression** is a short block of code that represents an **anonymous function** — it has parameters and a body but no name. The syntax is **(parameters) -> { body }**. Lambdas only work with **functional interfaces**, which are interfaces having exactly **one abstract method**. The lambda provides the implementation of that single method. For example, **Runnable** has one method `run()`, so you can write `() -> System.out.println(\"Hello\")` instead of creating a full anonymous class. Lambdas make code **shorter and more readable**.",
    realWorld: "Think of a lambda like a sticky note with quick instructions — instead of writing a full letter (anonymous class), you jot down just the action needed.",
    code: "// Without lambda\nRunnable r1 = new Runnable() {\n\t@Override\n\tpublic void run() {\n\t\tSystem.out.println(\"Hello\");\n\t}\n};\n\n// With lambda\nRunnable r2 = () -> System.out.println(\"Hello\");\nr2.run();"
  },
  {
    topic: "java8",
    level: "Basic",
    type: "Theory",
    question: "What is a Functional Interface? Name some built-in functional interfaces in Java 8.",
    answer: "A **functional interface** is an interface with exactly **one abstract method**. It can have multiple **default** or **static** methods, but only one abstract method. You mark it with the **@FunctionalInterface** annotation to let the compiler enforce this rule. Java 8 provides many built-in ones in `java.util.function`: **Predicate<T>** tests a condition and returns boolean, **Function<T,R>** takes input and returns output, **Consumer<T>** takes input but returns nothing, and **Supplier<T>** takes nothing but returns a value. These are the building blocks for lambdas.",
    realWorld: "A functional interface is like a job posting with exactly one role to fill — you can have extra perks (default methods), but only one main position is open.",
    code: "@FunctionalInterface\ninterface Greeting {\n\tvoid sayHello(String name);\n}\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tGreeting g = name -> System.out.println(\"Hello, \" + name);\n\t\tg.sayHello(\"Alice\"); // Hello, Alice\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Basic",
    type: "Coding",
    question: "Write a Java 8 code snippet using forEach() to iterate over a list of strings and print each in uppercase.",
    answer: "The **forEach()** method was added to **Iterable** interface in Java 8 as a **default method**. It takes a **Consumer** as an argument and performs the given action on each element. You can use it with a **lambda** or **method reference**. It replaces the traditional for-each loop with a more **functional style**. The internal iteration is handled by the collection itself, so the code is cleaner. It works on all **collections** and also on **streams**.",
    realWorld: "It's like a tour guide (forEach) taking each tourist (element) to a landmark (action) one by one — you just tell the guide what to do at each stop.",
    code: "import java.util.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<String> names = Arrays.asList(\"alice\", \"bob\", \"charlie\");\n\n\t\t// Using lambda\n\t\tnames.forEach(name -> System.out.println(name.toUpperCase()));\n\n\t\t// Using method reference\n\t\tnames.stream()\n\t\t\t.map(String::toUpperCase)\n\t\t\t.forEach(System.out::println);\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Basic",
    type: "Theory",
    question: "What is a Method Reference in Java 8? What are the different types?",
    answer: "A **method reference** is a shorthand for a lambda expression that simply calls an existing method. The syntax uses **double colon (::)** operator. There are four types: **Static method reference** like `Math::max`, **Instance method reference on a particular object** like `myObj::getName`, **Instance method reference on an arbitrary object** like `String::toUpperCase` where the first parameter becomes the calling object, and **Constructor reference** like `ArrayList::new`. Method references make code **more readable** when the lambda just delegates to an existing method.",
    realWorld: "Instead of saying 'take this and give it to the chef to cook' (lambda), you just say 'let the chef cook it' (method reference) — same result, fewer words.",
    code: "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\t// Static method reference\n\t\tBiFunction<Integer, Integer, Integer> max = Math::max;\n\n\t\t// Instance method on arbitrary object\n\t\tFunction<String, String> upper = String::toUpperCase;\n\n\t\t// Constructor reference\n\t\tSupplier<List<String>> listMaker = ArrayList::new;\n\n\t\tSystem.out.println(max.apply(5, 10));   // 10\n\t\tSystem.out.println(upper.apply(\"hi\")); // HI\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Basic",
    type: "Theory",
    question: "What are default and static methods in interfaces? Why were they added in Java 8?",
    answer: "**Default methods** let you add method implementations directly in an interface using the **default** keyword. **Static methods** in interfaces work like static methods in classes — called via the interface name. They were added mainly for **backward compatibility**: Java needed to add new methods like `forEach()` to existing interfaces like **Iterable** without breaking millions of existing implementations. Without default methods, every class implementing that interface would need to be updated. Default methods provide a **fallback implementation** that classes can optionally override.",
    realWorld: "Default methods are like a restaurant adding a new free side dish to the menu — existing customers don't have to order it, but it's there if they want it.",
    code: "interface Vehicle {\n\t// Abstract method\n\tvoid start();\n\n\t// Default method\n\tdefault void honk() {\n\t\tSystem.out.println(\"Beep beep!\");\n\t}\n\n\t// Static method\n\tstatic int getWheelCount() {\n\t\treturn 4;\n\t}\n}\n\nclass Car implements Vehicle {\n\tpublic void start() {\n\t\tSystem.out.println(\"Car started\");\n\t}\n}\n\n// Usage: new Car().honk(); // Beep beep!\n// Vehicle.getWheelCount(); // 4"
  },
  {
    topic: "java8",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between a Stream and a Collection in Java 8?",
    answer: "A **Collection** is an in-memory data structure that holds **all elements**. You can add, remove, and access elements repeatedly. A **Stream** is a **pipeline of operations** on data — it doesn't store elements. Key differences: Collections use **external iteration** (you loop), Streams use **internal iteration** (stream handles it). Streams are **lazy** — intermediate operations run only when a terminal operation is called. Streams can be consumed **only once**; Collections can be iterated multiple times. Streams support easy **parallelism** with `parallelStream()`. Collections focus on **data storage**, Streams focus on **data processing**.",
    realWorld: "A Collection is like a water tank (stores water), while a Stream is like a water pipe (processes water flowing through it without storing it)."
  },
  {
    topic: "java8",
    level: "Basic",
    type: "Theory",
    question: "What is the Optional class in Java 8? Why was it introduced?",
    answer: "**Optional** is a container class that may or may not hold a **non-null** value. It was introduced to avoid **NullPointerException** and make code more expressive. Instead of returning null, methods return `Optional.empty()`. You create it with **Optional.of(value)** for non-null values, or **Optional.ofNullable(value)** when the value might be null. You check with **isPresent()**, get the value with **get()**, or provide a default with **orElse()**. The **ifPresent()** method executes code only if value exists. It forces developers to **think about the null case** explicitly.",
    realWorld: "Optional is like a gift box — it might contain a gift or be empty. You always check before reaching inside, avoiding the surprise of finding nothing.",
    code: "import java.util.Optional;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tOptional<String> name = Optional.ofNullable(getName());\n\n\t\t// Safe access\n\t\tString result = name.orElse(\"Unknown\");\n\t\tname.ifPresent(n -> System.out.println(\"Hello, \" + n));\n\n\t\tSystem.out.println(result);\n\t}\n\n\tstatic String getName() {\n\t\treturn null; // simulating no value\n\t}\n}"
  },

  // ===== MEDIUM (10) =====
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "Using Stream API, filter a list of integers to keep only even numbers, double each, and collect them into a list.",
    answer: "The **Stream API** lets you chain operations in a **pipeline**. Here, **filter()** is an intermediate operation that keeps elements matching a condition. **map()** transforms each element — here we double it. **collect()** is a terminal operation that gathers results into a collection using **Collectors.toList()**. The stream is **lazy** — filter and map don't execute until collect triggers the pipeline. This declarative style clearly states **what** you want, not **how** to loop. Each operation returns a new stream, enabling **method chaining**.",
    realWorld: "It's like a factory assembly line — items pass through a quality check (filter), then a modification station (map), and finally get boxed up (collect).",
    code: "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);\n\n\t\tList<Integer> result = numbers.stream()\n\t\t\t.filter(n -> n % 2 == 0)      // keep even: 2,4,6,8,10\n\t\t\t.map(n -> n * 2)               // double: 4,8,12,16,20\n\t\t\t.collect(Collectors.toList());\n\n\t\tSystem.out.println(result); // [4, 8, 12, 16, 20]\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Theory",
    question: "What is variable capture in lambda expressions? What restriction applies to captured variables?",
    answer: "**Variable capture** means a lambda can use variables from its **enclosing scope** — local variables, method parameters, and instance/static fields. However, local variables used inside a lambda must be **effectively final**, meaning their value is never changed after initialization. You don't need to explicitly write `final`, but you cannot reassign them. This restriction exists because the lambda might execute **later on a different thread**, and Java avoids shared mutable state issues. Instance and static fields don't have this restriction since they live on the **heap**, not the stack.",
    realWorld: "It's like taking a photo of a whiteboard (capturing a variable) — if someone keeps erasing and rewriting, your photo becomes unreliable. So Java says: don't change it after the photo is taken.",
    code: "public class Main {\n\tpublic static void main(String[] args) {\n\t\tString greeting = \"Hello\"; // effectively final\n\t\tint count = 5;             // effectively final\n\n\t\tRunnable r = () -> {\n\t\t\tSystem.out.println(greeting + \" \" + count);\n\t\t};\n\t\tr.run();\n\n\t\t// count = 10; // ERROR! Would make 'count' not effectively final\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "Write code using Predicate, Function, and Consumer functional interfaces to validate, transform, and print a string.",
    answer: "**Predicate<T>** has a `test()` method returning **boolean** — great for conditions. **Function<T,R>** has `apply()` that takes input type T and returns type R — perfect for transformations. **Consumer<T>** has `accept()` that takes input but returns **nothing** — ideal for side effects like printing. These three interfaces cover the most common lambda patterns: **checking**, **converting**, and **consuming**. You can also chain Predicates with **and()**, **or()**, **negate()**, and chain Functions with **andThen()** and **compose()**.",
    realWorld: "Predicate is a security guard checking your ID, Function is a translator converting your language, and Consumer is a speaker announcing your name — each has one job.",
    code: "import java.util.function.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tPredicate<String> isLongEnough = s -> s.length() >= 3;\n\t\tFunction<String, String> toUpper = String::toUpperCase;\n\t\tConsumer<String> printer = System.out::println;\n\n\t\tString input = \"hello\";\n\n\t\tif (isLongEnough.test(input)) {\n\t\t\tString transformed = toUpper.apply(input);\n\t\t\tprinter.accept(transformed); // HELLO\n\t\t}\n\n\t\t// Chaining predicates\n\t\tPredicate<String> startsWithH = s -> s.startsWith(\"h\");\n\t\tboolean result = isLongEnough.and(startsWithH).test(input);\n\t\tSystem.out.println(result); // true\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "How does the reduce() terminal operation work in streams? Write an example to find the sum and max of a list.",
    answer: "**reduce()** combines all stream elements into a **single result** by repeatedly applying a **binary operator**. It takes an optional **identity** (starting value) and a **BinaryOperator**. With identity, it returns the result directly. Without identity, it returns an **Optional** since the stream might be empty. The operation must be **associative** — meaning `(a op b) op c == a op (b op c)` — for correct results, especially in parallel streams. Common uses include **summing, finding max/min, concatenating strings**, and building aggregated results.",
    realWorld: "Reduce is like folding a long paper strip accordion-style — you keep combining two sections until you have one final folded piece.",
    code: "import java.util.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<Integer> nums = Arrays.asList(3, 7, 2, 9, 1);\n\n\t\t// Sum with identity\n\t\tint sum = nums.stream()\n\t\t\t.reduce(0, Integer::sum);\n\t\tSystem.out.println(\"Sum: \" + sum); // 22\n\n\t\t// Max without identity (returns Optional)\n\t\tOptional<Integer> max = nums.stream()\n\t\t\t.reduce(Integer::max);\n\t\tmax.ifPresent(m -> System.out.println(\"Max: \" + m)); // 9\n\n\t\t// String concatenation\n\t\tString joined = List.of(\"a\",\"b\",\"c\").stream()\n\t\t\t.reduce(\"\", (a, b) -> a + b);\n\t\tSystem.out.println(joined); // abc\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "Write code to demonstrate all three types of method references: static, instance, and constructor reference.",
    answer: "**Static method reference** uses `ClassName::staticMethod` — maps directly to a static method call. **Instance method reference on a particular object** uses `object::instanceMethod` — binds to a specific object. **Instance method on arbitrary object** uses `ClassName::instanceMethod` — the first stream element becomes the calling object. **Constructor reference** uses `ClassName::new` — creates new objects. The compiler matches the method reference to the functional interface's abstract method signature. Method references are just **syntactic sugar** for lambdas but improve readability significantly.",
    realWorld: "Method references are like speed-dial on a phone — instead of dialing the full number each time (lambda), you press one button that already knows where to call.",
    code: "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\t// 1. Static method reference\n\t\tFunction<String, Integer> parser = Integer::parseInt;\n\t\tSystem.out.println(parser.apply(\"42\")); // 42\n\n\t\t// 2. Instance method on particular object\n\t\tString prefix = \"Hello\";\n\t\tPredicate<String> checker = prefix::startsWith;\n\n\t\t// 3. Instance method on arbitrary object\n\t\tList<String> names = Arrays.asList(\"bob\", \"alice\");\n\t\tnames.stream()\n\t\t\t.map(String::toUpperCase) // each string calls its own toUpperCase\n\t\t\t.forEach(System.out::println);\n\n\t\t// 4. Constructor reference\n\t\tSupplier<ArrayList<String>> listFactory = ArrayList::new;\n\t\tArrayList<String> list = listFactory.get();\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "How do you use Optional's map() and flatMap() methods? Show an example with nested Optionals.",
    answer: "**Optional.map()** applies a function to the value inside Optional and wraps the result in a **new Optional**. If the original is empty, it returns **Optional.empty()**. **Optional.flatMap()** is used when the mapping function itself returns an Optional — it avoids **double wrapping** (Optional<Optional<T>>). Use `map()` when the function returns a **plain value**, and `flatMap()` when it returns an **Optional**. This is similar to `map()` vs `flatMap()` in streams. These methods let you chain transformations **safely** without null checks.",
    realWorld: "map() is like opening a gift box and wrapping the content in a new box. flatMap() is like opening a box that contains another box — and taking out just the inner box, not a box-inside-a-box.",
    code: "import java.util.Optional;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tOptional<String> name = Optional.of(\"Alice\");\n\n\t\t// map: transform value\n\t\tOptional<Integer> length = name.map(String::length);\n\t\tSystem.out.println(length.get()); // 5\n\n\t\t// flatMap: when function returns Optional\n\t\tOptional<String> upper = name.flatMap(n -> \n\t\t\tn.length() > 3 ? Optional.of(n.toUpperCase()) : Optional.empty()\n\t\t);\n\t\tSystem.out.println(upper.orElse(\"N/A\")); // ALICE\n\n\t\t// Chaining with flatMap\n\t\tOptional<String> city = Optional.of(\"user1\")\n\t\t\t.flatMap(Main::findUser)\n\t\t\t.flatMap(Main::findCity);\n\t\tSystem.out.println(city.orElse(\"Unknown\"));\n\t}\n\n\tstatic Optional<String> findUser(String id) {\n\t\treturn Optional.of(\"Alice\");\n\t}\n\tstatic Optional<String> findCity(String user) {\n\t\treturn Optional.of(\"New York\");\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Theory",
    question: "Explain the Java 8 Date/Time API. Why was it introduced over the old Date and Calendar classes?",
    answer: "Java 8 introduced the **java.time** package with **immutable** and **thread-safe** date/time classes. **LocalDate** stores date only (2024-01-15), **LocalTime** stores time only (10:30:00), and **LocalDateTime** stores both. The old `Date` class was **mutable** and not thread-safe. `Calendar` was confusing — months started from 0, it was verbose, and not intuitive. The new API follows **ISO-8601** standards, has clear method names like `plusDays()`, `minusHours()`, and supports **time zones** with `ZonedDateTime`. It also offers **Period** for date-based durations and **Duration** for time-based durations.",
    realWorld: "The old Date class was like an unreliable watch that anyone could reset — the new API is like a tamper-proof digital clock that's always accurate and consistent.",
    code: "import java.time.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tLocalDate date = LocalDate.now();\n\t\tLocalTime time = LocalTime.of(10, 30);\n\t\tLocalDateTime dateTime = LocalDateTime.of(date, time);\n\n\t\tSystem.out.println(\"Date: \" + date);        // 2024-01-15\n\t\tSystem.out.println(\"Time: \" + time);        // 10:30\n\t\tSystem.out.println(\"DateTime: \" + dateTime);\n\n\t\t// Immutable operations\n\t\tLocalDate nextWeek = date.plusWeeks(1);\n\t\tLocalDate birthday = LocalDate.of(1995, Month.MAY, 15);\n\t\tPeriod age = Period.between(birthday, date);\n\t\tSystem.out.println(\"Age: \" + age.getYears() + \" years\");\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "Use Collectors.groupingBy() to group a list of employees by department. Show the result.",
    answer: "**Collectors.groupingBy()** is a powerful collector that groups stream elements by a **classification function** and returns a **Map**. The key is the group identifier, and the value is a **List** of elements in that group. You can also pass a **downstream collector** as a second argument — like `Collectors.counting()` to count per group or `Collectors.mapping()` to transform values. It's similar to SQL's **GROUP BY** clause. This is one of the most frequently used collectors in real-world Java applications for **data aggregation and reporting**.",
    realWorld: "groupingBy is like sorting mail into different mailboxes by department — each department gets its own box with all relevant letters inside.",
    code: "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<String[]> employees = List.of(\n\t\t\tnew String[]{\"Alice\", \"Engineering\"},\n\t\t\tnew String[]{\"Bob\", \"HR\"},\n\t\t\tnew String[]{\"Charlie\", \"Engineering\"},\n\t\t\tnew String[]{\"Diana\", \"HR\"},\n\t\t\tnew String[]{\"Eve\", \"Finance\"}\n\t\t);\n\n\t\tMap<String, List<String>> byDept = employees.stream()\n\t\t\t.collect(Collectors.groupingBy(\n\t\t\t\te -> e[1],                          // classifier: department\n\t\t\t\tCollectors.mapping(e -> e[0], Collectors.toList()) // downstream\n\t\t\t));\n\n\t\tbyDept.forEach((dept, names) -> \n\t\t\tSystem.out.println(dept + \": \" + names));\n\t\t// Engineering: [Alice, Charlie]\n\t\t// HR: [Bob, Diana]\n\t\t// Finance: [Eve]\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Scenario",
    question: "You have a list of sentences and need to get a list of all unique words sorted alphabetically. How would you solve this using Stream API?",
    answer: "This is a classic use case for **flatMap()**. First, stream the list of sentences. Use **flatMap()** to split each sentence into words and flatten them into a single stream. Then apply **distinct()** to remove duplicates and **sorted()** to sort alphabetically. Finally, **collect()** into a list. The key insight is that `map()` would give you a `Stream<String[]>` (stream of arrays), but **flatMap()** gives you a `Stream<String>` (flat stream of words). This pattern is essential when you need to **flatten nested structures**.",
    realWorld: "It's like emptying multiple bags of mixed candies onto one table (flatMap), removing duplicates (distinct), arranging by name (sorted), and putting them in a new bag (collect).",
    code: "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<String> sentences = Arrays.asList(\n\t\t\t\"java is great\",\n\t\t\t\"python is great too\",\n\t\t\t\"java and python are popular\"\n\t\t);\n\n\t\tList<String> uniqueWords = sentences.stream()\n\t\t\t.flatMap(sentence -> Arrays.stream(sentence.split(\" \")))\n\t\t\t.distinct()\n\t\t\t.sorted()\n\t\t\t.collect(Collectors.toList());\n\n\t\tSystem.out.println(uniqueWords);\n\t\t// [and, are, great, is, java, popular, python, too]\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Scenario",
    question: "A class implements two interfaces, both having a default method with the same signature. What happens? How do you resolve it?",
    answer: "This causes a **compilation error** because the compiler doesn't know which default method to use — it's called the **diamond problem**. To resolve it, the implementing class **must override** the conflicting method and provide its own implementation. Inside the overridden method, you can explicitly call a specific interface's default method using **InterfaceName.super.methodName()** syntax. If one interface **extends** the other, the more specific (child) interface's method wins. This is Java's way of handling **multiple inheritance of behavior** safely — it forces you to make an explicit choice.",
    realWorld: "It's like two managers giving you different instructions for the same task — you must decide which instruction to follow and tell them your decision.",
    code: "interface Flyable {\n\tdefault void move() {\n\t\tSystem.out.println(\"Flying\");\n\t}\n}\n\ninterface Swimmable {\n\tdefault void move() {\n\t\tSystem.out.println(\"Swimming\");\n\t}\n}\n\n// Must override to resolve conflict\nclass Duck implements Flyable, Swimmable {\n\t@Override\n\tpublic void move() {\n\t\t// Explicitly choose one or combine both\n\t\tFlyable.super.move();\n\t\tSwimmable.super.move();\n\t\tSystem.out.println(\"Duck can do both!\");\n\t}\n}"
  },

  // ===== ADVANCED (8) =====
  {
    topic: "java8",
    level: "Advanced",
    type: "Coding",
    question: "Write a stream pipeline that finds the second-highest salary from a list of employees, handling the case where the list might have duplicates.",
    answer: "To find the **second-highest** salary, you first use **map()** to extract salaries, then **distinct()** to remove duplicates. Sort in **descending order** using `Comparator.reverseOrder()` or `sorted((a,b) -> b-a)`. Then **skip(1)** to skip the highest and **findFirst()** to get the second. The result is wrapped in **Optional** since the list might have fewer than 2 distinct salaries. This demonstrates combining multiple stream operations — **map, distinct, sorted, skip, findFirst** — into an elegant pipeline that replaces complex imperative loops.",
    realWorld: "It's like a race podium — you line everyone up by speed, remove ties, skip the gold medalist, and the next person gets silver.",
    code: "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<Integer> salaries = Arrays.asList(\n\t\t\t50000, 80000, 80000, 60000, 90000, 70000, 90000\n\t\t);\n\n\t\tOptional<Integer> secondHighest = salaries.stream()\n\t\t\t.distinct()                             // remove duplicates\n\t\t\t.sorted(Comparator.reverseOrder())       // descending: 90000, 80000, 70000...\n\t\t\t.skip(1)                                 // skip highest\n\t\t\t.findFirst();                            // get second\n\n\t\tsecondHighest.ifPresent(s -> \n\t\t\tSystem.out.println(\"Second highest: \" + s)); // 80000\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Scenario",
    question: "When should you use parallel streams and when should you avoid them? What are the pitfalls?",
    answer: "Use **parallel streams** when you have a **large dataset**, the operations are **CPU-intensive** and **stateless**, and the data source supports efficient splitting (like **ArrayList** or arrays). Avoid them for **small datasets** (overhead exceeds benefit), **IO-bound** operations, operations with **shared mutable state**, and **order-dependent** logic. Parallel streams use the common **ForkJoinPool** by default, which is shared across the application — a slow parallel stream can starve other tasks. **LinkedList** splits poorly. Operations like **reduce** must use **associative** functions. Always **measure** performance before assuming parallel is faster.",
    realWorld: "Parallel streams are like opening multiple checkout lanes at a store — it helps when there's a long line (big data) but wastes resources when there are only 2 customers (small data).",
    code: "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<Integer> largeList = IntStream.rangeClosed(1, 10_000_000)\n\t\t\t.boxed().collect(Collectors.toList());\n\n\t\t// Good: large data, CPU-bound, stateless\n\t\tlong sum = largeList.parallelStream()\n\t\t\t.mapToLong(Integer::longValue)\n\t\t\t.sum();\n\n\t\t// BAD: shared mutable state\n\t\tList<Integer> unsafeList = new ArrayList<>();\n\t\t// largeList.parallelStream()\n\t\t//     .forEach(unsafeList::add); // Race condition!\n\n\t\t// Safe alternative\n\t\tList<Integer> safeList = largeList.parallelStream()\n\t\t\t.collect(Collectors.toList()); // Thread-safe\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Coding",
    question: "Show how to use Collectors.partitioningBy() and Collectors.joining() with practical examples.",
    answer: "**partitioningBy()** is a special case of groupingBy that splits elements into **exactly two groups** based on a **Predicate** — a `Map<Boolean, List<T>>` with keys `true` and `false`. It's useful for binary classification. **joining()** concatenates stream elements into a single **String** with an optional **delimiter, prefix, and suffix**. It's perfect for building CSV rows, SQL IN clauses, or display strings. Both are terminal collectors used with `collect()`. partitioningBy also accepts a **downstream collector** for further processing of each partition.",
    realWorld: "partitioningBy is like separating laundry into whites and colors (two piles). joining is like stringing beads together with knots (delimiters) between them.",
    code: "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8);\n\n\t\t// partitioningBy: split into even/odd\n\t\tMap<Boolean, List<Integer>> partitioned = numbers.stream()\n\t\t\t.collect(Collectors.partitioningBy(n -> n % 2 == 0));\n\t\tSystem.out.println(\"Even: \" + partitioned.get(true));  // [2, 4, 6, 8]\n\t\tSystem.out.println(\"Odd: \" + partitioned.get(false));  // [1, 3, 5, 7]\n\n\t\t// joining: build a formatted string\n\t\tList<String> langs = Arrays.asList(\"Java\", \"Python\", \"Go\");\n\t\tString csv = langs.stream()\n\t\t\t.collect(Collectors.joining(\", \"));\n\t\tString withBrackets = langs.stream()\n\t\t\t.collect(Collectors.joining(\" | \", \"[\", \"]\"));\n\n\t\tSystem.out.println(csv);          // Java, Python, Go\n\t\tSystem.out.println(withBrackets); // [Java | Python | Go]\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Scenario",
    question: "You are building a user profile service. A user may or may not have an address, and an address may or may not have a zip code. How would you safely extract the zip code using Optional?",
    answer: "This is a classic **Optional chaining** problem. Instead of nested null checks like `if(user != null && user.getAddress() != null && ...)`, you use **flatMap()** to chain Optional-returning methods. Each `flatMap()` call unwraps the Optional and passes the value to the next function. If any step returns **empty**, the entire chain short-circuits to `Optional.empty()`. Finally, use **orElse()** to provide a default value. This eliminates **pyramid of doom** null checking and makes the code **linear and readable**. It's a functional approach to handling **absence of values** at multiple levels.",
    realWorld: "It's like following a chain of references — ask the hotel for the guest, ask the guest for their wallet, ask the wallet for the ID. If anything is missing, you just say 'not found'.",
    code: "import java.util.Optional;\n\nclass User {\n\tprivate Address address;\n\tOptional<Address> getAddress() { return Optional.ofNullable(address); }\n\tUser(Address a) { this.address = a; }\n}\n\nclass Address {\n\tprivate String zipCode;\n\tOptional<String> getZipCode() { return Optional.ofNullable(zipCode); }\n\tAddress(String zip) { this.zipCode = zip; }\n}\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tUser user = new User(new Address(\"10001\"));\n\n\t\t// Safe chaining with flatMap\n\t\tString zip = Optional.of(user)\n\t\t\t.flatMap(User::getAddress)\n\t\t\t.flatMap(Address::getZipCode)\n\t\t\t.orElse(\"No zip code\");\n\n\t\tSystem.out.println(\"Zip: \" + zip); // 10001\n\n\t\t// When address is null\n\t\tUser user2 = new User(null);\n\t\tString zip2 = Optional.of(user2)\n\t\t\t.flatMap(User::getAddress)\n\t\t\t.flatMap(Address::getZipCode)\n\t\t\t.orElse(\"No zip code\");\n\n\t\tSystem.out.println(\"Zip: \" + zip2); // No zip code\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Theory",
    question: "What is the difference between map() and flatMap() in streams? When would you use each?",
    answer: "**map()** applies a function to each element and returns a stream of results — it's a **one-to-one** transformation. **flatMap()** applies a function that returns a stream for each element and then **flattens** all those streams into a single stream — it's a **one-to-many** transformation. Use `map()` when each element maps to exactly **one** output element. Use `flatMap()` when each element maps to **zero or more** elements, like splitting strings into words, or when the mapping function returns a **stream, collection, or Optional**. flatMap effectively does `map()` + `flatten()` in one step.",
    realWorld: "map() is like translating each book title to another language (one title → one title). flatMap() is like opening each book and extracting all chapters (one book → many chapters), then listing all chapters together.",
    code: "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<List<Integer>> nested = Arrays.asList(\n\t\t\tArrays.asList(1, 2, 3),\n\t\t\tArrays.asList(4, 5),\n\t\t\tArrays.asList(6, 7, 8)\n\t\t);\n\n\t\t// map: Stream<List<Integer>> - still nested!\n\t\tnested.stream()\n\t\t\t.map(list -> list.size())\n\t\t\t.forEach(System.out::println); // 3, 2, 3\n\n\t\t// flatMap: Stream<Integer> - flattened!\n\t\tList<Integer> flat = nested.stream()\n\t\t\t.flatMap(Collection::stream)\n\t\t\t.collect(Collectors.toList());\n\t\tSystem.out.println(flat); // [1, 2, 3, 4, 5, 6, 7, 8]\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Theory",
    question: "How do lambda expressions differ from anonymous inner classes? What are the advantages of lambdas?",
    answer: "Key differences: **Lambdas** work only with functional interfaces (one abstract method), anonymous classes work with **any interface or abstract class**. Lambdas don't create a new **scope** — `this` refers to the enclosing class, not the lambda itself. Anonymous classes create their own scope where `this` refers to the anonymous class instance. Lambdas are compiled to **invokedynamic** bytecode (more efficient), anonymous classes generate a separate **.class file**. Lambdas cannot have **instance variables** or **constructors**. Lambdas produce **cleaner, shorter** code. Performance-wise, lambdas have **less overhead** since the JVM optimizes them at runtime.",
    realWorld: "A lambda is like texting a quick reply (lightweight, fast), while an anonymous class is like writing a formal letter (more structure, more overhead) — both deliver the message, but one is more efficient.",
    code: "import java.util.function.Consumer;\n\npublic class Main {\n\tString name = \"Main\";\n\n\tvoid demo() {\n\t\t// Anonymous class: 'this' = anonymous class instance\n\t\tConsumer<String> anon = new Consumer<String>() {\n\t\t\tString name = \"Anon\";\n\t\t\tpublic void accept(String s) {\n\t\t\t\tSystem.out.println(this.name); // \"Anon\"\n\t\t\t}\n\t\t};\n\n\t\t// Lambda: 'this' = enclosing class (Main)\n\t\tConsumer<String> lambda = s -> {\n\t\t\tSystem.out.println(this.name); // \"Main\"\n\t\t};\n\n\t\tanon.accept(\"\");\n\t\tlambda.accept(\"\");\n\t}\n\n\tpublic static void main(String[] args) {\n\t\tnew Main().demo();\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Coding",
    question: "Write a program using Java 8 Date/Time API to calculate the number of days between two dates, find the next Friday, and format a date as a custom string.",
    answer: "The **java.time** API provides rich methods for date calculations. **ChronoUnit.DAYS.between()** or **Period.between()** calculates the gap between dates. **TemporalAdjusters.next()** finds the next occurrence of a day like **FRIDAY**. **DateTimeFormatter** lets you create custom patterns like \"dd-MMM-yyyy\". All these classes are **immutable** — operations return new objects. The API also supports **parsing** strings back to dates using `LocalDate.parse()`. These features replace the old, error-prone `SimpleDateFormat` which was **not thread-safe**.",
    realWorld: "It's like a smart calendar app — you ask 'how many days till vacation?', 'when is the next Friday?', or 'show the date in this format' and it answers instantly.",
    code: "import java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\nimport java.time.temporal.TemporalAdjusters;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tLocalDate start = LocalDate.of(2024, 1, 1);\n\t\tLocalDate end = LocalDate.of(2024, 12, 31);\n\n\t\t// Days between two dates\n\t\tlong days = ChronoUnit.DAYS.between(start, end);\n\t\tSystem.out.println(\"Days in 2024: \" + days); // 365\n\n\t\t// Find next Friday\n\t\tLocalDate today = LocalDate.now();\n\t\tLocalDate nextFriday = today.with(\n\t\t\tTemporalAdjusters.next(DayOfWeek.FRIDAY));\n\t\tSystem.out.println(\"Next Friday: \" + nextFriday);\n\n\t\t// Custom formatting\n\t\tDateTimeFormatter formatter = \n\t\t\tDateTimeFormatter.ofPattern(\"dd-MMM-yyyy\");\n\t\tSystem.out.println(today.format(formatter)); // 28-May-2024\n\n\t\t// Parse string to date\n\t\tLocalDate parsed = LocalDate.parse(\"15-Jan-2024\", formatter);\n\t\tSystem.out.println(parsed); // 2024-01-15\n\t}\n}"
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Scenario",
    question: "In a microservice, you receive a list of Order objects. Each order has a list of items, and each item has a price. How would you use streams to find the total revenue, the most expensive item across all orders, and group orders by status?",
    answer: "This combines **flatMap, reduce, max, and groupingBy** in a real-world scenario. To get total revenue, **flatMap** all items across orders, then **mapToDouble** prices and call **sum()**. For the most expensive item, flatMap items and use **max()** with a comparator. For grouping by status, use **Collectors.groupingBy()**. The key is **flatMap** — it flattens the nested structure (orders → items) into a single stream. This pattern is extremely common in **e-commerce, finance, and reporting** services where you aggregate data from nested domain objects.",
    realWorld: "It's like a mall manager analyzing all shops — flatten each shop's receipts into one pile, sum up total sales, find the biggest single purchase, and sort receipts by payment method.",
    code: "import java.util.*;\nimport java.util.stream.*;\n\nclass Item {\n\tString name; double price;\n\tItem(String n, double p) { name = n; price = p; }\n}\n\nclass Order {\n\tString status; List<Item> items;\n\tOrder(String s, List<Item> i) { status = s; items = i; }\n}\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tList<Order> orders = List.of(\n\t\t\tnew Order(\"PAID\", List.of(new Item(\"Laptop\", 999.0), new Item(\"Mouse\", 25.0))),\n\t\t\tnew Order(\"PENDING\", List.of(new Item(\"Phone\", 699.0))),\n\t\t\tnew Order(\"PAID\", List.of(new Item(\"Tablet\", 450.0)))\n\t\t);\n\n\t\t// Total revenue\n\t\tdouble total = orders.stream()\n\t\t\t.flatMap(o -> o.items.stream())\n\t\t\t.mapToDouble(i -> i.price).sum();\n\t\tSystem.out.println(\"Total: $\" + total); // 2173.0\n\n\t\t// Most expensive item\n\t\torders.stream()\n\t\t\t.flatMap(o -> o.items.stream())\n\t\t\t.max(Comparator.comparingDouble(i -> i.price))\n\t\t\t.ifPresent(i -> System.out.println(\"Most expensive: \" + i.name));\n\n\t\t// Group by status\n\t\tMap<String, List<Order>> byStatus = orders.stream()\n\t\t\t.collect(Collectors.groupingBy(o -> o.status));\n\t\tbyStatus.forEach((s, o) -> System.out.println(s + \": \" + o.size() + \" orders\"));\n\t}\n}"
  }
];
