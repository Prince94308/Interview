const DATA_PART_7 = [
  // ============================================================
  // TOPIC: advanced (12 questions — 3 Basic, 5 Medium, 4 Advanced)
  // ============================================================

  {
    topic: "advanced",
    level: "Basic",
    type: "Theory",
    question: "What are the four access modifiers in Java? Explain their scope.",
    answer: "Java has four access modifiers that control visibility. **private** means accessible only within the same class. **default** (no keyword) means accessible within the same **package**. **protected** means accessible within the same package AND in subclasses of other packages. **public** means accessible from **everywhere**. Think of it as levels of security — private is a personal diary, default is a family secret, protected is shared with close relatives even if they live elsewhere, and public is a newspaper anyone can read. Choosing the right modifier follows the principle of **least privilege** — expose only what is necessary.",
    realWorld: "Like security clearance levels in an office — intern (private), department (default), manager (protected), and public announcement (public).",
    code: "public class Employee {\n\tprivate String ssn;        // only this class\n\tString department;         // same package (default)\n\tprotected double salary;   // same package + subclasses\n\tpublic String name;        // everywhere\n}"
  },
  {
    topic: "advanced",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between static and instance members in Java?",
    answer: "**Static** members belong to the **class** itself, not to any particular object. They are shared across all instances and can be accessed using the class name. **Instance** members belong to a specific **object** — each object gets its own copy. Static methods cannot access instance variables directly because they don't know which object you mean. A common use of static is for **utility methods** like Math.sqrt() or for **constants** like Math.PI. Instance members store object-specific state like a person's name or age. Use static when the data is common to all objects.",
    realWorld: "Static is like a school's name — same for all students. Instance is like each student's roll number — unique to each.",
    code: "class Counter {\n\tstatic int totalCount = 0;  // shared by all\n\tint myId;                   // unique per object\n\n\tCounter() {\n\t\ttotalCount++;\n\t\tmyId = totalCount;\n\t}\n}"
  },
  {
    topic: "advanced",
    level: "Basic",
    type: "Theory",
    question: "Explain the difference between final, finally, and finalize in Java.",
    answer: "These three sound similar but are completely different. **final** is a keyword used to make a variable constant, a method non-overridable, or a class non-extendable. **finally** is a block used with try-catch that **always executes** whether an exception occurs or not — perfect for cleanup like closing files or database connections. **finalize()** is a method called by the **Garbage Collector** before destroying an object, giving it a last chance to release resources. However, finalize() is **deprecated** since Java 9 because it is unpredictable and slow. Use try-with-resources instead for cleanup.",
    realWorld: "final is a permanent tattoo, finally is locking the door before leaving no matter what, and finalize is a last wish before the end.",
    code: "final int MAX = 100;  // constant\n\ntry {\n\tint x = 10 / 0;\n} catch (Exception e) {\n\tSystem.out.println(\"Error\");\n} finally {\n\tSystem.out.println(\"Always runs\");\n}"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Coding",
    question: "What is autoboxing and unboxing in Java? What is the Integer caching trick with == comparison?",
    answer: "**Autoboxing** is automatic conversion of a primitive to its wrapper class (int → Integer). **Unboxing** is the reverse (Integer → int). Java does this silently when needed. The tricky part is **Integer caching** — Java caches Integer objects for values **-128 to 127**. So when you compare two Integer objects with == in this range, it returns true because they point to the **same cached object**. Beyond this range, == returns false because new objects are created. This is a very popular interview trap. Always use **.equals()** for comparing wrapper objects to be safe.",
    realWorld: "Like a library reusing the same copy of popular books (values -128 to 127) instead of buying new ones each time.",
    code: "Integer a = 127, b = 127;\nSystem.out.println(a == b);      // true (cached)\n\nInteger c = 128, d = 128;\nSystem.out.println(c == d);      // false (new objects)\nSystem.out.println(c.equals(d)); // true (value comparison)"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Scenario",
    question: "How does Garbage Collection work in Java? What are GC roots and what are the main types of garbage collectors?",
    answer: "**Garbage Collection** automatically frees memory by destroying objects that are no longer **reachable**. The GC starts from **GC roots** — these are references from local variables, static fields, active threads, and JNI references. Any object reachable from a root is alive; unreachable objects are garbage. Java has several collectors: **Serial GC** (single-threaded, for small apps), **Parallel GC** (multi-threaded, default in Java 8), **G1 GC** (divides heap into regions, default since Java 9, balances throughput and latency), and **ZGC/Shenandoah** for ultra-low pause times. You cannot force GC — System.gc() is just a request.",
    realWorld: "Like a city's waste management — the truck (GC) collects bins (objects) that no one in the neighborhood (GC roots) is using anymore."
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Coding",
    question: "How do you create an immutable class in Java? Why is String immutable?",
    answer: "To create an **immutable class**: make the class **final**, make all fields **private final**, don't provide setters, initialize everything in the constructor, and return **deep copies** of mutable fields. **String** is immutable for three reasons: **security** (used in class loading, network connections), **thread safety** (can be shared freely between threads), and **String pool optimization** (multiple references can share one object safely). Once a String is created, its value never changes. If you modify it, a new String object is created. This design is fundamental to Java's reliability and performance.",
    realWorld: "An immutable class is like a printed certificate — once issued, you can read it but never alter it. Any change means issuing a new one.",
    code: "public final class Money {\n\tprivate final double amount;\n\tprivate final String currency;\n\n\tpublic Money(double amount, String currency) {\n\t\tthis.amount = amount;\n\t\tthis.currency = currency;\n\t}\n\n\tpublic double getAmount() { return amount; }\n\tpublic String getCurrency() { return currency; }\n\t// No setters!\n}"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Theory",
    question: "Explain Java memory management — Heap vs Stack, Method Area, and String Pool.",
    answer: "Java memory is divided into key areas. The **Stack** stores method calls, local variables, and references — it is fast, thread-specific, and follows LIFO order. The **Heap** stores all **objects** and is shared across threads — it is managed by the Garbage Collector. Inside the heap, the **String Pool** (also called intern pool) caches string literals so identical strings share one object. The **Method Area** (part of Metaspace since Java 8) stores class metadata, static variables, and method bytecode. When you say `String s = \"hello\"`, \"hello\" goes to the String Pool. When you say `new String(\"hello\")`, a new object is created in the heap.",
    realWorld: "Stack is like sticky notes on your desk (temporary), Heap is like a warehouse (long-term storage), and String Pool is a shared bookshelf for common books."
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Scenario",
    question: "Java is pass-by-value. Then how can we modify an object inside a method?",
    answer: "Java is **always pass-by-value**, but the trick is understanding **what** is passed. For primitives, the actual value is copied — changes inside the method don't affect the original. For objects, the **reference value** (memory address) is copied — not the object itself. So both the caller and the method point to the **same object** in the heap. That is why you can modify the object's fields. However, if you reassign the reference inside the method (like `obj = new Object()`), the original reference outside is not affected because only the local copy of the reference changed. This confuses many developers.",
    realWorld: "Like giving someone a copy of your house address — they can go in and rearrange furniture (modify object), but if they write a new address on their paper, your paper still has the original address.",
    code: "void changeName(Person p) {\n\tp.setName(\"Bob\");   // modifies original object\n\tp = new Person(\"Alice\"); // local ref change, no effect outside\n}\n\nPerson person = new Person(\"John\");\nchangeName(person);\nSystem.out.println(person.getName()); // Bob"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Theory",
    question: "What is a marker interface in Java? Give examples and explain its modern alternative.",
    answer: "A **marker interface** is an interface with **no methods** — it acts like a tag or label to provide metadata about a class. The JVM or framework checks if a class implements this interface and behaves accordingly. Classic examples are **Serializable** (tells JVM the object can be serialized), **Cloneable** (allows object cloning), and **Remote** (marks objects for RMI). The modern alternative is **annotations** like @Override or custom annotations, which are more flexible because they can carry additional data. Marker interfaces still have an advantage — they define a **type**, so you can use them in method signatures for compile-time checking.",
    realWorld: "Like wearing a VIP wristband at a concert — it has no functionality itself, but security checks it to give you special access."
  },
  {
    topic: "advanced",
    level: "Advanced",
    type: "Coding",
    question: "What is the difference between shallow copy and deep copy in Java? How do you implement deep cloning?",
    answer: "**Shallow copy** copies the object but shares the **same references** to internal objects — changes to nested objects affect both copies. **Deep copy** creates completely **independent copies** of all nested objects too. By default, Object.clone() performs a shallow copy. To do deep cloning, you override clone() and manually clone all mutable fields, or you can use **serialization** (serialize and deserialize the object). Deep copy is essential when your object contains mutable reference fields like lists or custom objects. Without it, modifying one copy accidentally corrupts the other — a common source of bugs.",
    realWorld: "Shallow copy is like copying a document that contains links — both documents point to the same links. Deep copy is like copying the document AND duplicating all linked pages.",
    code: "class Address implements Cloneable {\n\tString city;\n\tpublic Address clone() throws CloneNotSupportedException {\n\t\treturn (Address) super.clone();\n\t}\n}\n\nclass Person implements Cloneable {\n\tString name;\n\tAddress address;\n\n\tpublic Person clone() throws CloneNotSupportedException {\n\t\tPerson copy = (Person) super.clone();\n\t\tcopy.address = address.clone(); // deep copy\n\t\treturn copy;\n\t}\n}"
  },
  {
    topic: "advanced",
    level: "Advanced",
    type: "Coding",
    question: "How are enums more powerful in Java compared to other languages? Can an enum have methods and constructors?",
    answer: "Java **enums** are much more than named constants — they are full-fledged **classes**. Each enum constant is an instance of the enum type. Enums can have **constructors** (always private), **fields**, **methods**, and even implement **interfaces**. They are inherently **singleton**, **thread-safe**, and **serializable**. Enums cannot be extended because they implicitly extend java.lang.Enum. You can use enums to implement the **Strategy pattern**, define state machines, or replace complex if-else chains. The values() method returns all constants, and valueOf() converts a string to the matching constant. Enums are ideal for fixed sets of related constants.",
    realWorld: "Like a traffic signal — it has exactly three states (RED, YELLOW, GREEN), each with its own behavior (stop, slow down, go).",
    code: "enum Priority {\n\tLOW(1), MEDIUM(5), HIGH(10);\n\n\tprivate final int value;\n\n\tPriority(int value) { this.value = value; }\n\n\tpublic int getValue() { return value; }\n\n\tpublic boolean isUrgent() { return this == HIGH; }\n}\n\n// Usage\nPriority p = Priority.HIGH;\nSystem.out.println(p.getValue());  // 10\nSystem.out.println(p.isUrgent()); // true"
  },
  {
    topic: "advanced",
    level: "Advanced",
    type: "Scenario",
    question: "What are annotations in Java? How do you create a custom annotation and when would you use one?",
    answer: "**Annotations** are metadata tags that provide information to the compiler, JVM, or frameworks without changing the program logic. Built-in examples include **@Override** (compile-time check), **@Deprecated** (marks outdated code), and **@SuppressWarnings** (suppresses compiler warnings). You create custom annotations using **@interface**. You specify **retention** (SOURCE, CLASS, or RUNTIME) and **target** (METHOD, FIELD, TYPE, etc.). Frameworks like Spring and Hibernate rely heavily on runtime annotations — for example, @Autowired tells Spring to inject a dependency. Annotations combined with **reflection** enable powerful, declarative programming without boilerplate code.",
    realWorld: "Annotations are like sticky notes on a document — they don't change the content but give the reader (compiler/framework) special instructions.",
    code: "@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\npublic @interface LogExecutionTime {\n\tString value() default \"method\";\n}\n\n// Usage\nclass Service {\n\t@LogExecutionTime(\"processOrder\")\n\tpublic void processOrder() {\n\t\t// business logic\n\t}\n}"
  },

  // ============================================================
  // TOPIC: faq (13 questions — 2 Basic, 5 Medium, 6 Advanced)
  // All 13 are Scenario type. At least 6 have code.
  // ============================================================

  {
    topic: "faq",
    level: "Basic",
    type: "Scenario",
    question: "What is the difference between == and equals() in Java? What will this code print: String a = \"hello\"; String b = new String(\"hello\"); System.out.println(a == b); System.out.println(a.equals(b));",
    answer: "The **==** operator compares **references** (memory addresses), while **equals()** compares **values** (content). When you write `String a = \"hello\"`, Java creates it in the **String Pool**. But `new String(\"hello\")` forces a new object on the **heap**, even if the same value exists in the pool. So `a == b` is **false** because they point to different memory locations. But `a.equals(b)` is **true** because the content is identical. A classic trap: `String x = \"hi\"; String y = \"hi\";` — here `x == y` is true because both refer to the same pooled object.",
    realWorld: "== checks if two people live at the same address. equals() checks if they have the same name — same content, possibly different houses.",
    code: "String a = \"hello\";\nString b = new String(\"hello\");\nSystem.out.println(a == b);       // false (different objects)\nSystem.out.println(a.equals(b));  // true  (same content)\n\nString x = \"hi\";\nString y = \"hi\";\nSystem.out.println(x == y);       // true  (same pool object)"
  },
  {
    topic: "faq",
    level: "Basic",
    type: "Scenario",
    question: "What is the difference between throw and throws in Java? Can you throw a checked exception without declaring it?",
    answer: "**throw** is used inside a method to **actually throw** an exception object — it is an action. **throws** is used in the method **signature** to declare that the method might throw certain exceptions — it is a warning to the caller. You use `throw new IOException(\"error\")` to create and throw an exception. You use `throws IOException` in the method declaration. For **checked exceptions**, you must either handle them with try-catch or declare them with throws. For **unchecked exceptions** (RuntimeException and its subclasses), the throws declaration is optional. You cannot throw a checked exception without declaring or catching it — the compiler will stop you.",
    realWorld: "throw is actually throwing a ball at someone. throws is putting up a warning sign that says 'balls may be thrown here — be ready to catch.'",
    code: "// throws = declaration\npublic void readFile() throws IOException {\n\t// throw = action\n\tthrow new IOException(\"File not found\");\n}\n\n// Caller must handle it\ntry {\n\treadFile();\n} catch (IOException e) {\n\tSystem.out.println(e.getMessage());\n}"
  },
  {
    topic: "faq",
    level: "Medium",
    type: "Scenario",
    question: "What happens when you override equals() but forget to override hashCode()? What bugs can it cause?",
    answer: "This is a classic bug. The **contract** says: if two objects are equal via equals(), they **must** have the same hashCode(). If you break this rule, **hash-based collections** like HashMap and HashSet malfunction. For example, you add an object to a HashSet, then create another object with the same fields — equals() returns true, but hashCode() gives a different value. The HashSet stores both because it checks the **hash bucket first**. Similarly, HashMap.get() may fail to find your key even though an equal key exists. This is why IDEs always warn you to override both together.",
    realWorld: "Like filing documents by color (hashCode) and then checking content (equals). If two identical documents get different color folders, you will never find the duplicate.",
    code: "class Person {\n\tString name;\n\tPerson(String name) { this.name = name; }\n\n\t@Override\n\tpublic boolean equals(Object o) {\n\t\treturn name.equals(((Person)o).name);\n\t}\n\t// hashCode NOT overridden!\n}\n\nSet<Person> set = new HashSet<>();\nset.add(new Person(\"Alice\"));\nset.add(new Person(\"Alice\"));\nSystem.out.println(set.size()); // 2! (should be 1)"
  },
  {
    topic: "faq",
    level: "Medium",
    type: "Scenario",
    question: "Can we override static methods in Java? What is method hiding?",
    answer: "No, static methods **cannot be overridden** — they can only be **hidden**. Overriding is a runtime concept based on **polymorphism**, but static methods are resolved at **compile time** based on the reference type, not the object type. If a subclass defines a static method with the same signature as the parent, it **hides** the parent's method. The key difference: with overriding, `Parent ref = new Child(); ref.method()` calls the Child's version. With method hiding, it calls the **Parent's** version because the reference type is Parent. This is why static methods don't participate in polymorphism and should be called using the class name.",
    realWorld: "Overriding is like a child developing their own personality (runtime behavior). Method hiding is like a child having the same name as the parent — depending on who you ask for, you get a different person.",
    code: "class Parent {\n\tstatic void greet() { System.out.println(\"Parent\"); }\n}\nclass Child extends Parent {\n\tstatic void greet() { System.out.println(\"Child\"); }\n}\n\nParent ref = new Child();\nref.greet();  // \"Parent\" (method hiding, NOT overriding)\n\nChild.greet(); // \"Child\" (resolved by class name)"
  },
  {
    topic: "faq",
    level: "Medium",
    type: "Scenario",
    question: "Why is String made immutable in Java? What would break if String were mutable?",
    answer: "String is immutable for three critical reasons. First, **security** — Strings are used for file paths, database URLs, class names, and network connections. If someone could mutate a String after a security check, they could change the file path or URL being accessed. Second, **String Pool optimization** — multiple references safely share one String object because no one can change it. If Strings were mutable, changing one reference would corrupt all others pointing to the same pool entry. Third, **thread safety** — immutable objects are inherently safe to share across threads without synchronization. Also, String's **hashCode is cached** because the value never changes, making HashMap lookups faster.",
    realWorld: "Like a government-issued ID number — once assigned, it never changes. If it could change, all systems referencing it would break."
  },
  {
    topic: "faq",
    level: "Medium",
    type: "Scenario",
    question: "What is the diamond problem and how does Java solve it?",
    answer: "The **diamond problem** occurs when a class inherits from two classes that both have a method with the same signature, inherited from a common ancestor — forming a diamond shape. Java avoids this by **not allowing multiple class inheritance**. But with Java 8 **default methods** in interfaces, the problem resurfaced. If two interfaces have the same default method and a class implements both, the compiler throws an error and forces you to **explicitly override** the method and choose which version to call using `InterfaceA.super.method()`. This design gives you the benefits of multiple inheritance while keeping the resolution rules clear and predictable.",
    realWorld: "Like a child with two parents giving conflicting instructions — Java says 'you must decide yourself which parent's advice to follow.'",
    code: "interface A {\n\tdefault void hello() { System.out.println(\"A\"); }\n}\ninterface B {\n\tdefault void hello() { System.out.println(\"B\"); }\n}\n\nclass C implements A, B {\n\t@Override\n\tpublic void hello() {\n\t\tA.super.hello(); // explicitly choose A's version\n\t}\n}"
  },
  {
    topic: "faq",
    level: "Medium",
    type: "Scenario",
    question: "When should you use an abstract class vs an interface? What are the key differences since Java 8?",
    answer: "Use an **abstract class** when classes share a common **state** (fields) and behavior — it represents an **\"is-a\"** relationship with partial implementation. Use an **interface** when you want to define a **contract** or capability — it represents a **\"can-do\"** relationship. Since Java 8, interfaces can have **default** and **static** methods, and since Java 9, **private** methods too. Key differences: abstract classes can have **constructors**, instance fields, and any access modifier. Interfaces only have public abstract methods (plus defaults) and public static final fields. A class can implement **multiple interfaces** but extend only **one** abstract class.",
    realWorld: "Abstract class is like a vehicle blueprint (shared engine, wheels). Interface is like a license (Drivable, Flyable) — any vehicle type can get one."
  },
  {
    topic: "faq",
    level: "Advanced",
    type: "Scenario",
    question: "How does HashMap handle hash collisions internally? What changed in Java 8?",
    answer: "HashMap uses an **array of buckets**. When two keys have the same hash (collision), they are stored in the **same bucket**. Before Java 8, each bucket was a **linked list** — on collision, the new entry was added to the list, and searching was **O(n)**. In Java 8, when a bucket's linked list grows beyond **8 entries** (and the array has 64+ buckets), it converts to a **balanced red-black tree**, making worst-case search **O(log n)** instead of O(n). When the tree shrinks below **6 entries**, it converts back to a linked list. The key's **hashCode()** determines the bucket, and **equals()** finds the exact entry within the bucket.",
    realWorld: "Like a filing cabinet — if too many files end up in one drawer (collision), Java 8 reorganizes that drawer with alphabetical dividers (tree) for faster lookup.",
    code: "// Two keys with same hashCode land in same bucket\nMap<String, Integer> map = new HashMap<>();\nmap.put(\"Aa\", 1);  // hashCode of \"Aa\" = 2112\nmap.put(\"BB\", 2);  // hashCode of \"BB\" = 2112 (collision!)\n\n// Both stored in same bucket\n// Java 8+: converts to tree if bucket size > 8"
  },
  {
    topic: "faq",
    level: "Advanced",
    type: "Scenario",
    question: "What is a memory leak in Java? How can it happen if Java has Garbage Collection?",
    answer: "A **memory leak** in Java occurs when objects are no longer needed but still have a **reachable reference**, so the Garbage Collector cannot collect them. Common causes: adding objects to a **static collection** and never removing them, unclosed **resources** (streams, connections), **listeners/callbacks** registered but never unregistered, inner classes holding implicit references to outer classes, and improper use of **ThreadLocal** variables. Over time, leaked objects accumulate, consuming heap memory until you get an **OutOfMemoryError**. Tools like **VisualVM**, **JProfiler**, or heap dump analysis help detect leaks. Prevention includes using try-with-resources, weak references, and careful lifecycle management.",
    realWorld: "Like a hotel where guests check in but never check out — rooms (memory) fill up, and eventually no new guests can be accommodated.",
    code: "// Memory leak example: static list keeps growing\nclass Cache {\n\tstatic List<Object> data = new ArrayList<>();\n\n\tvoid addToCache(Object obj) {\n\t\tdata.add(obj);  // never removed!\n\t}\n\t// Objects in 'data' are always reachable via\n\t// the static field — GC can NEVER collect them\n}"
  },
  {
    topic: "faq",
    level: "Advanced",
    type: "Scenario",
    question: "What is the difference between Comparable and Comparator? When would you choose one over the other?",
    answer: "**Comparable** defines the **natural ordering** of a class — you implement it inside the class itself by overriding **compareTo()**. There is only one natural ordering per class. **Comparator** defines **custom orderings** externally — you create separate Comparator classes or lambdas, allowing **multiple** sort strategies. Use Comparable when there is one obvious way to sort (like sorting Students by ID). Use Comparator when you need flexibility (sort by name, age, or GPA). Comparable uses `Collections.sort(list)`, while Comparator uses `Collections.sort(list, comparator)`. Since Java 8, Comparators are easily created with **Comparator.comparing()** and chained with **thenComparing()**.",
    realWorld: "Comparable is like a default alphabetical order in a dictionary. Comparator is like choosing to sort your bookshelf by color, size, or author — multiple options.",
    code: "// Comparable — natural ordering\nclass Student implements Comparable<Student> {\n\tString name; int age;\n\tpublic int compareTo(Student o) {\n\t\treturn this.age - o.age; // natural order by age\n\t}\n}\n\n// Comparator — custom ordering\nComparator<Student> byName = Comparator.comparing(s -> s.name);\nComparator<Student> byAgeThenName =\n\tComparator.comparingInt((Student s) -> s.age)\n\t\t.thenComparing(s -> s.name);"
  },
  {
    topic: "faq",
    level: "Advanced",
    type: "Scenario",
    question: "Can a constructor be private in Java? How is it used in the Singleton pattern?",
    answer: "Yes, a **private constructor** prevents other classes from creating instances using `new`. This is the foundation of the **Singleton pattern** — ensuring only **one instance** of a class exists. The class creates its own instance internally and provides a public static method (usually **getInstance()**) to access it. Private constructors are also used in **utility classes** (like Math or Collections) that only have static methods and should never be instantiated. For thread-safe singletons, use the **enum approach** (simplest), **double-checked locking**, or the **Bill Pugh pattern** using a static inner class that leverages classloader thread safety.",
    realWorld: "Like a country having only one president at a time — the system ensures only one instance exists, and everyone accesses the same person through a designated channel.",
    code: "class Singleton {\n\tprivate static Singleton instance;\n\n\tprivate Singleton() {} // private constructor\n\n\tpublic static Singleton getInstance() {\n\t\tif (instance == null) {\n\t\t\tinstance = new Singleton();\n\t\t}\n\t\treturn instance;\n\t}\n}\n\n// Best approach — enum singleton\nenum AppConfig {\n\tINSTANCE;\n\tpublic void loadConfig() { /* ... */ }\n}"
  },
  {
    topic: "faq",
    level: "Advanced",
    type: "Scenario",
    question: "What is a covariant return type in Java? How does it work with method overriding?",
    answer: "**Covariant return type** allows an overriding method in a subclass to return a **more specific type** (subtype) than the method in the parent class. Before Java 5, the return type had to be exactly the same. Now, if the parent method returns `Animal`, the child can return `Dog` (since Dog extends Animal). This is valid because a Dog **is-an** Animal, so any code expecting an Animal can safely receive a Dog. It avoids the need for explicit casting at the call site and makes APIs cleaner. It only works with **non-primitive** return types and only when the return type is a **subclass** of the original.",
    realWorld: "Like a factory — the parent says 'I produce vehicles' and the child says 'I produce cars specifically.' A car is still a vehicle, so the contract is fulfilled.",
    code: "class Animal {\n\tAnimal create() {\n\t\treturn new Animal();\n\t}\n}\n\nclass Dog extends Animal {\n\t@Override\n\tDog create() {  // covariant return type\n\t\treturn new Dog();\n\t}\n}\n\nDog d = new Dog().create(); // no casting needed!"
  },
  {
    topic: "faq",
    level: "Advanced",
    type: "Scenario",
    question: "What will the following code print? Explain step by step: String s1 = \"Java\"; String s2 = \"Java\"; String s3 = new String(\"Java\"); System.out.println(s1 == s2); System.out.println(s1 == s3); System.out.println(s1 == s3.intern());",
    answer: "This prints **true, false, true**. Here is why: `s1 = \"Java\"` creates a String in the **String Pool**. `s2 = \"Java\"` finds the same literal already in the pool and **reuses** it — so s1 and s2 point to the same object, hence `s1 == s2` is **true**. `s3 = new String(\"Java\")` forces a **new object** on the heap — different memory location — so `s1 == s3` is **false**. `s3.intern()` returns the reference from the **String Pool** for \"Java\", which is the same object s1 points to — so `s1 == s3.intern()` is **true**. The **intern()** method is key to understanding String Pool behavior in tricky interview questions.",
    realWorld: "Like a phone directory — String Pool is the directory. Literal strings check the directory first. 'new String' buys a new phone line even if the number already exists. intern() looks up the directory entry.",
    code: "String s1 = \"Java\";              // Pool\nString s2 = \"Java\";              // Same pool reference\nString s3 = new String(\"Java\");  // New heap object\n\nSystem.out.println(s1 == s2);           // true\nSystem.out.println(s1 == s3);           // false\nSystem.out.println(s1 == s3.intern());  // true\nSystem.out.println(s1.equals(s3));      // true"
  }
];
