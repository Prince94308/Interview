const DATA_PART_8 = [
  {
    topic: "oop",
    level: "Advanced",
    type: "Scenario",
    question: "Scenario: You need to prevent a class from being subclassed but you don't want to use the 'final' keyword. How can you achieve this?",
    answer: "You can prevent a class from being subclassed by making all of its **constructors private**. When a class has only private constructors, no other class can invoke them, which is required during object creation of a subclass (the subclass constructor implicitly calls the superclass constructor).",
    realWorld: "Like a secure vault that cannot be replicated because the blueprint (constructor) is kept completely secret.",
    code: "public class SecureClass {\n    private SecureClass() {\n        // Private constructor\n    }\n    \n    public static SecureClass getInstance() {\n        return new SecureClass();\n    }\n}"
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Scenario",
    question: "How does the Liskov Substitution Principle (LSP) apply to method overriding in Java?",
    answer: "LSP states that objects of a superclass should be replaceable with objects of its subclasses without breaking the application. In Java method overriding, this is enforced by two rules: 1) The overridden method cannot throw new or broader **checked exceptions**. 2) The overriding method cannot have a **more restrictive access modifier**.",
    realWorld: "If you replace a standard light bulb with a smart LED bulb, it still must fit in the same socket and turn on with the switch.",
    code: "class Parent {\n    public void doWork() throws IOException {}\n}\n\nclass Child extends Parent {\n    // Valid: throws same exception\n    // Valid: access modifier is public (same or less restrictive)\n    @Override\n    public void doWork() throws IOException {}\n}"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Scenario",
    question: "Scenario: You are designing a cache system where the least recently used (LRU) elements should be evicted. Which collection would you use?",
    answer: "You should use **LinkedHashMap**. By passing `true` for the `accessOrder` parameter in its constructor, it maintains the elements in the order they were accessed. You can also override the **removeEldestEntry()** method to automatically remove the oldest element when the map exceeds a specific size.",
    realWorld: "Like a browser history cache that automatically deletes the oldest visited page when it reaches maximum capacity.",
    code: "import java.util.LinkedHashMap;\nimport java.util.Map;\n\nclass LRUCache<K, V> extends LinkedHashMap<K, V> {\n    private int capacity;\n    \n    public LRUCache(int capacity) {\n        super(capacity, 0.75f, true);\n        this.capacity = capacity;\n    }\n    \n    @Override\n    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {\n        return size() > capacity;\n    }\n}"
  },
  {
    topic: "multithreading",
    level: "Advanced",
    type: "Scenario",
    question: "What is a 'ThreadLocal' variable and in what scenarios is it useful?",
    answer: "**ThreadLocal** provides thread-local variables. Each thread that accesses one (via its get or set method) has its own, independently initialized copy of the variable. It's highly useful for storing user sessions, database connections, or transaction contexts in web applications without passing them along explicitly.",
    realWorld: "Like giving every worker their own personal notepad so they don't have to share and overwrite each other's notes.",
    code: "public class ThreadLocalDemo {\n    private static ThreadLocal<Integer> threadLocalId = ThreadLocal.withInitial(() -> 1);\n    \n    public static void main(String[] args) {\n        threadLocalId.set(100);\n        System.out.println(threadLocalId.get()); // Prints 100\n    }\n}"
  },
  {
    topic: "java-basics",
    level: "Advanced",
    type: "Scenario",
    question: "Scenario: Can you explain the difference between pass-by-value and pass-by-reference, and which one does Java use?",
    answer: "Java is strictly **pass-by-value**. When passing a primitive type, the value is copied. When passing an object, the **reference** (the memory address) is copied and passed by value. So, you can modify the object's contents inside a method, but you cannot change the original reference to point to a new object.",
    realWorld: "Like giving someone a copy of a remote control. They can change the TV channel (modify object), but they can't replace your TV (reassign reference).",
    code: "void modify(int x, List<String> list) {\n    x = 10; // Caller's x is unchanged\n    list.add(\"A\"); // Caller's list is modified\n    list = new ArrayList<>(); // Caller's list is unchanged\n}"
  },
  {
    topic: "multithreading",
    level: "Advanced",
    type: "Theory",
    question: "What is the difference between CyclicBarrier and CountDownLatch?",
    answer: "**CountDownLatch** allows one or more threads to wait until a set of operations being performed in other threads completes. It cannot be reused once the count reaches zero. **CyclicBarrier** allows a set of threads to all wait for each other to reach a common barrier point. It can be reused after the waiting threads are released.",
    realWorld: "CountDownLatch is like waiting for all 3 of your friends to arrive before you start eating. CyclicBarrier is like a bus that only leaves when all 50 seats are filled, and does it again for the next trip.",
    code: ""
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Coding",
    question: "How do you make an ArrayList read-only in Java?",
    answer: "You can make an ArrayList read-only (unmodifiable) by using the **Collections.unmodifiableList()** method. This method returns an unmodifiable view of the specified list. Any attempt to modify the returned list, whether direct or via its iterator, result in an **UnsupportedOperationException**.",
    realWorld: "Like saving a document as a PDF; people can read it, but they can no longer edit the text.",
    code: "List<String> list = new ArrayList<>();\nlist.add(\"Java\");\n\nList<String> readOnlyList = Collections.unmodifiableList(list);\nreadOnlyList.add(\"Python\"); // Throws UnsupportedOperationException"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Theory",
    question: "What is the internal mechanism of ConcurrentHashMap in Java 8?",
    answer: "In Java 8, **ConcurrentHashMap** abandoned segment-based locking. Instead, it uses **Compare-And-Swap (CAS)** operations and synchronized blocks at the node/bucket level. It synchronizes only the specific bin (bucket) being updated, heavily reducing thread contention. Like HashMap, it converts linked lists to red-black trees when a bucket has too many elements.",
    realWorld: "Instead of locking the whole library when checking out a book (Hashtable), or locking an entire floor (Java 7), it only locks the specific shelf you are taking the book from.",
    code: ""
  },
  {
    topic: "java8",
    level: "Advanced",
    type: "Scenario",
    question: "How does the default method in interfaces solve the diamond problem?",
    answer: "If a class implements two interfaces that contain a **default method** with the same signature, a conflict occurs (the diamond problem). Java solves this by forcing the implementing class to **override** the method and explicitly choose which interface's method to call using `InterfaceName.super.methodName()`.",
    realWorld: "If two managers give you conflicting instructions, you must step in, resolve the conflict, and explicitly decide whose instruction to follow.",
    code: "interface A { default void show() { System.out.println(\"A\"); } }\ninterface B { default void show() { System.out.println(\"B\"); } }\n\nclass C implements A, B {\n    public void show() {\n        A.super.show(); // Explicitly calls A's show\n    }\n}"
  },
  {
    topic: "strings",
    level: "Advanced",
    type: "Scenario",
    question: "Scenario: What happens when you call String.intern() on a dynamically created string?",
    answer: "When **String.intern()** is called, if the String Constant Pool already contains a string equal to this `String` object, the reference from the pool is returned. If not, this `String` object is added to the pool, and a reference to it is returned. This is used to optimize memory by ensuring all equal strings share the same memory location.",
    realWorld: "Like checking if a book is in the local library. If it is, you borrow it. If not, you buy a copy, donate it to the library, and then borrow it.",
    code: "String s1 = new String(\"hello\");\nString s2 = s1.intern();\nString s3 = \"hello\";\n\nSystem.out.println(s1 == s2); // false\nSystem.out.println(s2 == s3); // true"
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Scenario",
    question: "Can an abstract class have a constructor? If yes, why?",
    answer: "Yes, an **abstract class can have a constructor**. Although you cannot instantiate an abstract class directly, the constructor is called when a concrete subclass is instantiated. It is used to initialize the fields declared in the abstract class so the subclass can use them properly.",
    realWorld: "Like the chassis of a car. You can't drive a chassis alone, but the chassis has essential parts that must be built first before you can attach the body and engine to make a drivable car.",
    code: "abstract class Animal {\n    String name;\n    Animal(String name) {\n        this.name = name;\n    }\n}\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name); // Calls abstract class constructor\n    }\n}"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Coding",
    question: "What is an Anonymous Inner Class in Java?",
    answer: "An **Anonymous Inner Class** is a class without a name that is declared and instantiated in a single statement. It is typically used to implement an interface or extend a class on the fly, providing a quick way to override methods without creating a separate named subclass.",
    realWorld: "Like a disposable temporary badge printed for a one-time visitor, instead of creating a permanent employee ID card.",
    code: "Runnable r = new Runnable() {\n    @Override\n    public void run() {\n        System.out.println(\"Running anonymous inner class\");\n    }\n};\nnew Thread(r).start();"
  },
  {
    topic: "exceptions",
    level: "Advanced",
    type: "Scenario",
    question: "Scenario: What happens if a finally block also throws an exception?",
    answer: "If a **finally** block throws an exception, it suppresses the original exception thrown in the try or catch block (unless handled carefully). The method will terminate abruptly, and the caller will only see the exception thrown from the finally block, completely losing the original error context. This is generally considered bad practice.",
    realWorld: "Like getting a flat tire on the road, and while calling a tow truck, your phone catches on fire. You only tell the mechanic about the phone fire, forgetting the tire entirely.",
    code: "try {\n    throw new IOException(\"Original Error\");\n} finally {\n    throw new RuntimeException(\"Error in finally\"); // Hides IOException\n}"
  },
  {
    topic: "advanced",
    level: "Advanced",
    type: "Theory",
    question: "What is the volatile keyword in Java?",
    answer: "The **volatile** keyword is used to mark a Java variable as being stored in main memory. This means every read of a volatile variable will be read from the computer's main memory, and not from the CPU cache. It guarantees visibility of changes to variables across threads.",
    realWorld: "Like writing a message on a public whiteboard instead of a personal notebook. Everyone immediately sees the updated message without having to sync their notes.",
    code: "class SharedResource {\n    private volatile boolean flag = true;\n    \n    public void stop() {\n        flag = false;\n    }\n}"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Theory",
    question: "What is Double Checked Locking in Singleton?",
    answer: "**Double Checked Locking** is a technique to reduce the overhead of synchronization in lazy-initialization Singleton. It checks if the instance is initialized without locking, and if it's null, it synchronizes the block and checks again. This ensures thread-safety while only incurring the synchronization cost once.",
    realWorld: "Like checking if the store is open through the window. Only if it looks closed do you walk up and shake the door handle to confirm.",
    code: "public class Singleton {\n    private static volatile Singleton instance;\n    private Singleton() {}\n    public static Singleton getInstance() {\n        if (instance == null) {\n            synchronized (Singleton.class) {\n                if (instance == null) {\n                    instance = new Singleton();\n                }\n            }\n        }\n        return instance;\n    }\n}"
  },
  {
    topic: "java8",
    level: "Medium",
    type: "Coding",
    question: "How do you group a list of objects by a specific property using Java 8 Streams?",
    answer: "You can group elements using the **Collectors.groupingBy()** method inside the `collect()` terminal operation. It takes a classifier function and returns a `Map` where the keys are the property values, and the values are lists of objects that share that property.",
    realWorld: "Like sorting a mixed basket of fruits by putting all apples in one box, bananas in another, and oranges in a third.",
    code: "List<Employee> emps = getEmployees();\nMap<String, List<Employee>> byDept = emps.stream()\n    .collect(Collectors.groupingBy(Employee::getDepartment));"
  },
  {
    topic: "multithreading",
    level: "Advanced",
    type: "Theory",
    question: "What is the difference between wait() and sleep()?",
    answer: "**wait()** is called on an object and releases the lock, allowing other threads to enter the synchronized block. It is defined in the `Object` class. **sleep()** is called on a Thread, pauses execution, but **does not release the lock**. It is defined in the `Thread` class.",
    realWorld: "sleep() is like taking a nap on the couch while holding the TV remote tightly. wait() is like taking a nap and leaving the remote on the table for others to use.",
    code: ""
  },
  {
    topic: "file-handling",
    level: "Medium",
    type: "Theory",
    question: "What is transient keyword in Java?",
    answer: "The **transient** keyword is used during serialization. If you define any data member as transient, it will not be serialized (saved to the byte stream). When the object is deserialized, the transient variable gets initialized with its default value (e.g., null for objects, 0 for integers).",
    realWorld: "Like packing a suitcase for a trip but explicitly leaving your perishable groceries behind. When you unpack, the grocery space is empty.",
    code: "class User implements Serializable {\n    private String username;\n    private transient String password; // Will not be serialized\n}"
  },
  {
    topic: "advanced",
    level: "Medium",
    type: "Theory",
    question: "What is a Marker Interface?",
    answer: "A **Marker Interface** is an interface that has no methods or constants inside it. It provides run-time type information about objects, so the compiler and JVM have additional information about the object. Examples include **Serializable** and **Cloneable**.",
    realWorld: "Like putting a 'Fragile' sticker on a box. The sticker doesn't do anything itself, but it tells the shipping handlers to treat the box differently.",
    code: "public interface Serializable {\n    // No methods or fields\n}"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Scenario",
    question: "How does a TreeSet sort objects of a custom class?",
    answer: "A **TreeSet** requires a way to compare the objects. The custom class must either implement the **Comparable** interface (and override `compareTo()`), or you must pass a **Comparator** to the TreeSet's constructor. If neither is provided, it throws a `ClassCastException` at runtime.",
    realWorld: "Like a self-sorting bookshelf. It only works if you tell the shelf *how* to sort the books (by author, title, or color).",
    code: "TreeSet<Person> set1 = new TreeSet<>(); // Person must implement Comparable\nTreeSet<Person> set2 = new TreeSet<>(new AgeComparator()); // Uses Comparator"
  }
];
