const DATA_PART_9 = [
  {
    topic: "oop",
    level: "Medium",
    type: "Theory",
    question: "What is Constructor Chaining?",
    answer: "**Constructor Chaining** is the process of calling one constructor from another constructor with respect to current object. It can be done within the same class using `this()` or from the base class using `super()`. This avoids duplicate code when you have multiple overloaded constructors.",
    realWorld: "Like calling a customer service center. The front desk asks for your ID, then transfers you to the technical department who uses that ID to fix your specific problem.",
    code: "class Employee {\n    Employee() {\n        this(\"Unknown\"); // Calls parameterized constructor\n    }\n    Employee(String name) {\n        System.out.println(name);\n    }\n}"
  },
  {
    topic: "exceptions",
    level: "Medium",
    type: "Coding",
    question: "What is try-with-resources in Java?",
    answer: "Introduced in Java 7, **try-with-resources** is a try statement that declares one or more resources (objects that must be closed after the program is finished). It ensures that each resource is closed automatically at the end of the statement, preventing resource leaks. The resource must implement the `AutoCloseable` interface.",
    realWorld: "Like a hotel key card that automatically expires and locks the door at checkout time, so you don't have to remember to lock it yourself.",
    code: "try (BufferedReader br = new BufferedReader(new FileReader(\"test.txt\"))) {\n    System.out.println(br.readLine());\n} catch (IOException e) {\n    e.printStackTrace();\n} // br is closed automatically here"
  },
  {
    topic: "strings",
    level: "Medium",
    type: "Scenario",
    question: "Scenario: If a string is created using `new String(\"Hello\")`, how many objects are created?",
    answer: "It creates **two** objects if \"Hello\" is not already in the String pool. One object is created in the **String Constant Pool** for the literal \"Hello\". The second object is created in the **Heap** memory area due to the `new` keyword. The reference variable will point to the object in the Heap.",
    realWorld: "Like printing a master copy of a photo (pool) and then making a photocopy (heap) for someone to hold.",
    code: "String s = new String(\"Hello\"); // Creates 2 objects"
  },
  {
    topic: "strings",
    level: "Basic",
    type: "Theory",
    question: "Why is StringBuilder preferred over String for concatenation in loops?",
    answer: "Because **String is immutable**. Every time you concatenate a String in a loop using `+`, it creates a brand new String object, copying the old contents and discarding the previous object, which wastes memory and CPU. **StringBuilder is mutable** and appends to the existing buffer, making it much faster.",
    realWorld: "Like writing a book. String is like rewriting the entire book every time you add a sentence. StringBuilder is like writing normally on the next blank page.",
    code: "StringBuilder sb = new StringBuilder(\"Hello\");\nfor(int i=0; i<10; i++) {\n    sb.append(i);\n}"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Scenario",
    question: "Scenario: What happens if you insert an element into a HashMap and its key's hashCode() changes later?",
    answer: "If the state of an object changes such that its `hashCode()` changes after it was inserted as a key into a **HashMap**, you will **lose access** to that entry. The HashMap will look in the wrong bucket when you try to retrieve it using `get()`. Keys in HashMaps should always be immutable.",
    realWorld: "Like hiding your keys in room 10, but then changing the room number on the door to 12. You'll never find the keys when you look for room 10.",
    code: ""
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between break and continue?",
    answer: "The **break** statement immediately terminates the loop entirely and transfers control to the statement following the loop. The **continue** statement skips the rest of the current iteration and forces the loop to proceed to the next iteration.",
    realWorld: "If you are inspecting a box of apples. 'Break' means stopping inspection entirely and leaving work. 'Continue' means throwing away a bad apple and immediately grabbing the next one.",
    code: "for(int i=0; i<5; i++) {\n    if (i == 2) continue; // Skips 2\n    if (i == 4) break;    // Stops loop at 4\n}"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Scenario",
    question: "Can we overload a main() method in Java?",
    answer: "Yes, you can **overload the main() method** by providing different parameter types (e.g., `main(int args)`). However, the JVM always looks for the exact signature `public static void main(String[] args)` as the starting point. If you want the overloaded methods to execute, you must call them explicitly from the original main method.",
    realWorld: "Like a building with multiple doors. You can build as many doors as you want, but the mailman (JVM) only knows how to use the front door with the specific mailbox.",
    code: "public static void main(String[] args) {\n    main(10); // Calls overloaded main\n}\npublic static void main(int x) {\n    System.out.println(x);\n}"
  },
  {
    topic: "exceptions",
    level: "Advanced",
    type: "Scenario",
    question: "What is the difference between ClassNotFoundException and NoClassDefFoundError?",
    answer: "**ClassNotFoundException** is a checked exception thrown when an application tries to load a class at runtime (e.g., using `Class.forName()`) but the class is not on the classpath. **NoClassDefFoundError** is an Error thrown when a class was present during compilation, but is missing at runtime (e.g., the .class file was deleted).",
    realWorld: "ClassNotFound is trying to call a phone number that doesn't exist. NoClassDefFound is trying to call your friend's number, but they threw their phone in a lake.",
    code: ""
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between fail-fast and fail-safe iterators?",
    answer: "**Fail-fast** iterators (like ArrayList) operate directly on the collection and immediately throw `ConcurrentModificationException` if the collection is modified during iteration. **Fail-safe** iterators (like ConcurrentHashMap) operate on a clone of the collection and will not throw an exception if the original collection is modified.",
    realWorld: "Fail-fast is trying to read a book while someone is tearing pages out (it crashes). Fail-safe is reading a photocopy of the book, so you don't care if the original is destroyed.",
    code: ""
  },
  {
    topic: "multithreading",
    level: "Medium",
    type: "Theory",
    question: "What is deadlock and how can you prevent it?",
    answer: "**Deadlock** occurs when two or more threads are blocked forever, waiting for each other to release locks. Thread A holds Lock 1 and waits for Lock 2, while Thread B holds Lock 2 and waits for Lock 1. To prevent it, you should avoid nested locks, avoid holding locks indefinitely, and always acquire locks in a consistent, ordered sequence.",
    realWorld: "Like two cars facing each other on a narrow one-lane bridge. Neither can move forward until the other backs up, so they both sit there forever.",
    code: ""
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "How do you find the maximum value in a List using Streams?",
    answer: "You can use the `max()` terminal operation on a Stream, passing a **Comparator**. Alternatively, if it is a list of primitives or wrappers like Integers, you can map it to an `IntStream` and use the built-in `max()` method without a comparator. It returns an `Optional`.",
    realWorld: "Like having a robot scan a line of students and automatically pointing out the tallest one.",
    code: "List<Integer> list = Arrays.asList(10, 20, 5, 30);\nint max = list.stream()\n              .max(Integer::compareTo)\n              .orElse(-1);\n// OR\nint max2 = list.stream()\n               .mapToInt(v -> v)\n               .max().orElse(-1);"
  },
  {
    topic: "arrays",
    level: "Basic",
    type: "Theory",
    question: "What is an ArrayIndexOutOfBoundsException?",
    answer: "It is an unchecked exception thrown when an application attempts to access an array with an **invalid index**—an index that is either negative or greater than or equal to the size of the array.",
    realWorld: "Like trying to open locker number 11 in a gym that only has 10 lockers.",
    code: "int[] arr = new int[5];\narr[5] = 10; // Throws ArrayIndexOutOfBoundsException"
  },
  {
    topic: "java-basics",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between == and .equals()?",
    answer: "In Java, `==` is an operator that compares **memory locations** (references) for objects, meaning it checks if both variables point to the exact same object in memory. `.equals()` is a method that can be overridden to compare the **actual content** or state of two objects.",
    realWorld: "== asks 'Are these two people the exact same human?'. equals() asks 'Do these two people have the same name and age?'",
    code: "String s1 = new String(\"A\");\nString s2 = new String(\"A\");\nSystem.out.println(s1 == s2);      // false (different objects)\nSystem.out.println(s1.equals(s2)); // true (same content)"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Scenario",
    question: "Why should we not use Floating-point numbers for currency calculations?",
    answer: "Floating-point types (`float` and `double`) represent numbers as fractions of powers of 2. They cannot accurately represent base-10 decimals like 0.1, leading to **precision loss** and rounding errors during calculations. For currency, you should always use **BigDecimal**.",
    realWorld: "Like trying to divide a pie into exactly 3 pieces. 0.3333 doesn't mathematically add up perfectly to 1.0, and in banking, those missing fractions of pennies matter.",
    code: "System.out.println(1.03 - 0.42); // Prints 0.6100000000000001\n// Use BigDecimal instead"
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is Encapsulation?",
    answer: "**Encapsulation** is the mechanism of wrapping data (variables) and code acting on the data (methods) together as a single unit. In Java, it is achieved by declaring variables of a class as `private` and providing public `getter` and `setter` methods to read and modify the values securely.",
    realWorld: "Like a medical capsule. The medicine (data) is hidden inside the shell (methods). You consume the capsule, not the raw powder.",
    code: "class Person {\n    private String name;\n    public String getName() { return name; }\n    public void setName(String n) { this.name = n; }\n}"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between shallow copy and deep copy?",
    answer: "A **shallow copy** copies the primitive fields, but for object references, it only copies the memory address, meaning both the original and clone point to the same nested objects. A **deep copy** creates completely independent copies of all nested objects as well.",
    realWorld: "Shallow copy is like giving someone a copy of your house key (they share your house). Deep copy is building an exact replica of your house and giving them the key to the replica.",
    code: ""
  },
  {
    topic: "java8",
    level: "Basic",
    type: "Theory",
    question: "What is the Optional class used for?",
    answer: "**Optional** is a container object used to contain not-null objects. It is a wrapper that was introduced in Java 8 to represent a value that may or may not be present, effectively eliminating **NullPointerExceptions**. You must explicitly check if the value is present before using it.",
    realWorld: "Like an empty gift box. It clearly tells you there might be something inside, or it might be empty, forcing you to look inside before trying to play with the toy.",
    code: "Optional<String> name = Optional.ofNullable(getName());\nname.ifPresent(n -> System.out.println(n));"
  },
  {
    topic: "multithreading",
    level: "Medium",
    type: "Coding",
    question: "How do you create a thread pool in Java?",
    answer: "You create a thread pool using the **Executors** utility class, which returns an **ExecutorService**. Common types are `newFixedThreadPool()`, `newCachedThreadPool()`, and `newSingleThreadExecutor()`. You submit `Runnable` or `Callable` tasks to the service, and it reuses threads to execute them.",
    realWorld: "Like a restaurant having 5 waiters (threads). Instead of hiring a new waiter for every single customer (task), the 5 waiters continuously serve the customers in a queue.",
    code: "ExecutorService executor = Executors.newFixedThreadPool(5);\nexecutor.submit(() -> System.out.println(\"Task executed\"));\nexecutor.shutdown();"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between Set and List?",
    answer: "A **List** is an ordered collection that allows duplicate elements and maintains insertion order (accessed via index). A **Set** is an unordered collection that does **not** allow duplicate elements. It is used when you need to ensure uniqueness.",
    realWorld: "A List is like a line at a movie theater; people stand in order and twins (duplicates) can be in line. A Set is like a club VIP list; names are unordered, and you can only be on the list once.",
    code: "List<String> l = new ArrayList<>(); l.add(\"A\"); l.add(\"A\"); // Allowed\nSet<String> s = new HashSet<>(); s.add(\"A\"); s.add(\"A\"); // Only stores one \"A\""
  },
  {
    topic: "faq",
    level: "Advanced",
    type: "Scenario",
    question: "What happens if an exception is thrown inside a finally block?",
    answer: "If an exception is thrown in a `finally` block, it suppresses the original exception thrown from the `try` block. This is dangerous because the original root cause of the failure is lost. To prevent this, you should always handle exceptions carefully inside the `finally` block itself, or use Java 7's try-with-resources.",
    realWorld: "Like being taken to the hospital for a broken leg, but the ambulance crashes. You only report the crash to the doctor, completely forgetting about the broken leg.",
    code: ""
  }
];
