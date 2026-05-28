const DATA_PART_4 = [
  // ======================== BASIC (10) ========================
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What is the Java Collections Framework? Explain its hierarchy.",
    answer: "The **Collections Framework** is a unified architecture for storing and manipulating groups of objects. At the top is the **Iterable** interface, followed by **Collection**. Collection branches into three main interfaces: **List** (ordered, allows duplicates), **Set** (no duplicates), and **Queue** (FIFO ordering). Separately, the **Map** interface handles key-value pairs and does NOT extend Collection. Common implementations include **ArrayList**, **HashSet**, **HashMap**, **LinkedList**, and **PriorityQueue**. This framework provides ready-made data structures so we don't have to write them from scratch, along with utility methods for sorting, searching, and synchronization.",
    realWorld: "Think of it like a kitchen organizer — List is a numbered shelf (ordered), Set is a jar of unique spices (no duplicates), and Map is a labeled drawer (key-value pairs).",
    code: "// Hierarchy overview\n// Iterable -> Collection -> List, Set, Queue\n// Map (separate hierarchy)\n\nList<String> list = new ArrayList<>();\nSet<String> set = new HashSet<>();\nMap<String, Integer> map = new HashMap<>();\nQueue<String> queue = new LinkedList<>();"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between Collection and Collections in Java?",
    answer: "**Collection** is a root **interface** in the Collections Framework. It defines the basic contract for data structures like List, Set, and Queue — methods like add(), remove(), size(), and iterator(). On the other hand, **Collections** is a **utility class** in java.util package. It contains only **static methods** that operate on or return collections. These include sort(), reverse(), unmodifiableList(), synchronizedList(), and more. So in simple terms — Collection is the blueprint that tells what a collection should do, while Collections is a helper toolbox that provides useful operations on those collections.",
    realWorld: "Collection is like the concept of 'vehicle' (defines what a vehicle is), while Collections is like a mechanic's toolbox (provides tools to work on vehicles).",
    code: "// Collection - interface\nCollection<String> col = new ArrayList<>();\ncol.add(\"Hello\");\n\n// Collections - utility class\nList<Integer> nums = new ArrayList<>(Arrays.asList(3, 1, 2));\nCollections.sort(nums);        // [1, 2, 3]\nCollections.reverse(nums);     // [3, 2, 1]\nCollections.max(nums);         // 3"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What are the differences between ArrayList and LinkedList?",
    answer: "**ArrayList** internally uses a **dynamic array**. It's great for **random access** (get by index is O(1)) but slow for **insertion/deletion** in the middle because elements must be shifted. **LinkedList** uses a **doubly linked list** where each node points to the next and previous. It's faster for **insertion/deletion** (O(1) if you have the reference) but slower for **random access** (O(n)) since it must traverse nodes. ArrayList has better **cache locality** because elements are stored in contiguous memory. For most use cases, ArrayList is preferred unless you frequently add/remove elements from the beginning or middle.",
    realWorld: "ArrayList is like numbered seats in a cinema (easy to find seat 50, hard to insert a new seat). LinkedList is like a chain of train coaches (easy to attach/detach a coach, but you must walk through to reach coach 10).",
    code: "ArrayList<String> arrayList = new ArrayList<>();\narrayList.add(\"A\");          // O(1) amortized\narrayList.get(0);             // O(1) - fast random access\n\nLinkedList<String> linkedList = new LinkedList<>();\nlinkedList.addFirst(\"B\");     // O(1) - fast insertion at head\nlinkedList.get(5);            // O(n) - slow random access"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Coding",
    question: "Write code to create an ArrayList, add elements, remove an element, and iterate using different methods.",
    answer: "We can create an **ArrayList**, add elements with **add()**, remove with **remove()** (by index or object), and iterate using a **for-each loop**, **Iterator**, or **forEach()** with lambda. The remove(int) method removes by **index**, while remove(Object) removes the first occurrence of that object. When iterating and removing simultaneously, always use **Iterator.remove()** to avoid **ConcurrentModificationException**. The enhanced for loop internally uses an Iterator but doesn't expose the remove capability safely.",
    realWorld: "Like managing a grocery list on your phone — you add items, cross off (remove) what you've bought, and scroll through (iterate) to see what's left.",
    code: "List<String> fruits = new ArrayList<>();\nfruits.add(\"Apple\");\nfruits.add(\"Banana\");\nfruits.add(\"Cherry\");\nfruits.add(\"Banana\");\n\nfruits.remove(1);            // Removes by index -> removes \"Banana\"\nfruits.remove(\"Cherry\");     // Removes by object\n\n// For-each loop\nfor (String fruit : fruits) {\n\tSystem.out.println(fruit);\n}\n\n// Iterator (safe removal)\nIterator<String> it = fruits.iterator();\nwhile (it.hasNext()) {\n\tif (it.next().equals(\"Apple\")) it.remove();\n}\n\n// Lambda forEach\nfruits.forEach(f -> System.out.println(f));"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What is HashSet? How is it different from LinkedHashSet and TreeSet?",
    answer: "**HashSet** stores unique elements with **no guaranteed order**. It uses **hashing** internally and offers O(1) for add, remove, and contains. **LinkedHashSet** extends HashSet and maintains **insertion order** by using a linked list internally alongside the hash table. It's slightly slower due to the extra linked list overhead. **TreeSet** implements **SortedSet** and stores elements in **sorted (natural) order** using a Red-Black tree. It offers O(log n) for basic operations. Choose HashSet for fastest performance, LinkedHashSet when order matters, and TreeSet when you need sorted elements.",
    realWorld: "HashSet is like tossing unique marbles into a bag (no order). LinkedHashSet is like placing them in a row as you add them. TreeSet is like arranging them by size automatically.",
    code: "Set<String> hashSet = new HashSet<>();\nhashSet.add(\"Banana\"); hashSet.add(\"Apple\"); hashSet.add(\"Cherry\");\n// Output order: unpredictable\n\nSet<String> linkedHS = new LinkedHashSet<>();\nlinkedHS.add(\"Banana\"); linkedHS.add(\"Apple\"); linkedHS.add(\"Cherry\");\n// Output: Banana, Apple, Cherry (insertion order)\n\nSet<String> treeSet = new TreeSet<>();\ntreeSet.add(\"Banana\"); treeSet.add(\"Apple\"); treeSet.add(\"Cherry\");\n// Output: Apple, Banana, Cherry (sorted)"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What is HashMap? How does it store data?",
    answer: "**HashMap** stores data as **key-value pairs** using the **Map** interface. Internally, it uses an **array of buckets** (called a table). When you put a key-value pair, the key's **hashCode()** is computed, and a bucket index is determined using hashing. The entry (key + value) is stored in that bucket. If two keys map to the same bucket (called a **collision**), entries are stored as a **linked list** (or a **tree** in Java 8+ when the list gets long). HashMap allows **one null key** and multiple null values. It's **not synchronized** and not thread-safe by default.",
    realWorld: "Think of HashMap like a library filing system — each book (value) has a unique call number (key), and the hash determines which shelf (bucket) the book goes on.",
    code: "Map<String, Integer> map = new HashMap<>();\nmap.put(\"Alice\", 90);\nmap.put(\"Bob\", 85);\nmap.put(null, 0);           // null key allowed\n\nSystem.out.println(map.get(\"Alice\")); // 90\nSystem.out.println(map.containsKey(\"Bob\")); // true\nmap.remove(\"Bob\");\nSystem.out.println(map.size()); // 2"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Coding",
    question: "Write code to iterate a HashMap using entrySet, keySet, and values.",
    answer: "HashMap can be iterated in three ways. **entrySet()** returns a Set of Map.Entry objects giving access to both key and value — this is the most efficient way. **keySet()** returns only keys, and you call get(key) to fetch values (slightly less efficient due to extra lookup). **values()** returns only the values without keys. In Java 8+, you can also use **forEach()** with a BiConsumer lambda. For ordered iteration, use **LinkedHashMap** (insertion order) or **TreeMap** (sorted by key).",
    realWorld: "Like reading a phone contact list — entrySet shows name AND number together, keySet shows only names (you look up the number), and values shows only numbers.",
    code: "Map<String, Integer> scores = new HashMap<>();\nscores.put(\"Alice\", 90);\nscores.put(\"Bob\", 85);\nscores.put(\"Charlie\", 92);\n\n// 1. Using entrySet (most efficient)\nfor (Map.Entry<String, Integer> entry : scores.entrySet()) {\n\tSystem.out.println(entry.getKey() + \" = \" + entry.getValue());\n}\n\n// 2. Using keySet\nfor (String key : scores.keySet()) {\n\tSystem.out.println(key + \" = \" + scores.get(key));\n}\n\n// 3. Using values\nfor (Integer val : scores.values()) {\n\tSystem.out.println(val);\n}\n\n// 4. Java 8 forEach\nscores.forEach((k, v) -> System.out.println(k + \" = \" + v));"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Coding",
    question: "Write code to sort a List of strings and a List of integers using Collections.sort().",
    answer: "**Collections.sort()** sorts a List in **natural order** — alphabetical for strings and ascending for numbers. It uses **TimSort** algorithm internally (a hybrid of merge sort and insertion sort) with O(n log n) time complexity. The list elements must implement the **Comparable** interface (String and Integer already do). For reverse order, pass **Collections.reverseOrder()** as a second argument. In Java 8+, you can also use **List.sort()** method directly. The sort is **stable**, meaning equal elements maintain their relative order.",
    realWorld: "Like arranging books on a shelf — Collections.sort() arranges them alphabetically by default, and reverseOrder() flips them to Z-A.",
    code: "// Sort strings\nList<String> names = new ArrayList<>(Arrays.asList(\"Charlie\", \"Alice\", \"Bob\"));\nCollections.sort(names);\nSystem.out.println(names); // [Alice, Bob, Charlie]\n\n// Sort integers\nList<Integer> nums = new ArrayList<>(Arrays.asList(5, 2, 8, 1));\nCollections.sort(nums);\nSystem.out.println(nums); // [1, 2, 5, 8]\n\n// Reverse order\nCollections.sort(names, Collections.reverseOrder());\nSystem.out.println(names); // [Charlie, Bob, Alice]\n\n// Java 8 style\nnums.sort(Comparator.naturalOrder());\nnums.sort(Comparator.reverseOrder());"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between Comparable and Comparator?",
    answer: "**Comparable** is used for **natural ordering** — the class itself defines its sorting logic by implementing **compareTo()** method. It's in **java.lang** package. A class can have only **one** natural ordering. **Comparator** is used for **custom ordering** — it's an external class that defines sorting logic via the **compare()** method. It's in **java.util** package. You can create **multiple** Comparators for different sorting criteria. Use Comparable when there's an obvious default sort (like age for a Person), and Comparator when you need flexible, multiple sort options (sort by name, salary, etc.).",
    realWorld: "Comparable is like a person's natural height (built-in property used for ordering). Comparator is like a judge at a talent show who decides ranking based on different criteria.",
    code: "// Comparable - natural ordering\nclass Student implements Comparable<Student> {\n\tString name; int age;\n\tpublic int compareTo(Student other) {\n\t\treturn this.age - other.age; // sort by age\n\t}\n}\n\n// Comparator - custom ordering\nComparator<Student> byName = (s1, s2) -> s1.name.compareTo(s2.name);\nComparator<Student> byAge = Comparator.comparingInt(s -> s.age);\n\nCollections.sort(students);           // uses Comparable\nCollections.sort(students, byName);   // uses Comparator"
  },
  {
    topic: "collections",
    level: "Basic",
    type: "Theory",
    question: "What are Queue and Deque interfaces in Java? What is PriorityQueue?",
    answer: "**Queue** is a **FIFO** (First-In-First-Out) interface. Elements are added at the tail and removed from the head. Key methods are **offer()** (add), **poll()** (remove), and **peek()** (view head). **Deque** (Double-Ended Queue) extends Queue and allows insertion/removal from **both ends** — it can act as both a queue and a stack. **ArrayDeque** is the most common Deque implementation. **PriorityQueue** is a Queue implementation that orders elements by **priority** (natural order or a Comparator), not insertion order. Internally it uses a **min-heap**. The head is always the smallest element.",
    realWorld: "Queue is like a bank line (first come, first served). Deque is like a two-door bus (enter/exit from either end). PriorityQueue is like a hospital ER — patients are served by severity, not arrival time.",
    code: "// Queue (FIFO)\nQueue<String> queue = new LinkedList<>();\nqueue.offer(\"A\"); queue.offer(\"B\"); queue.offer(\"C\");\nSystem.out.println(queue.poll()); // A (first in, first out)\n\n// Deque (both ends)\nDeque<String> deque = new ArrayDeque<>();\ndeque.offerFirst(\"Front\");\ndeque.offerLast(\"Back\");\n\n// PriorityQueue (min-heap)\nPriorityQueue<Integer> pq = new PriorityQueue<>();\npq.offer(30); pq.offer(10); pq.offer(20);\nSystem.out.println(pq.poll()); // 10 (smallest first)"
  },

  // ======================== MEDIUM (12) ========================
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "How does HashSet work internally? Why does it use HashMap?",
    answer: "**HashSet** internally uses a **HashMap** to store elements. When you call **hashSet.add(element)**, it actually calls **map.put(element, PRESENT)** where PRESENT is a dummy constant Object. The element becomes the **key** in the HashMap, and the dummy object is the value. Since HashMap keys are unique, this automatically ensures **no duplicate elements** in the HashSet. The **contains()** method calls map.containsKey(), and **remove()** calls map.remove(). All operations — add, remove, contains — are **O(1)** average time. This is a clever design reuse — instead of building a new data structure, HashSet delegates everything to HashMap.",
    realWorld: "It's like using a filing cabinet (HashMap) but only caring about the folder labels (keys) and ignoring what's inside (dummy value). The labels ensure no two folders have the same name.",
    code: "// What happens inside HashSet:\npublic class HashSet<E> {\n\tprivate HashMap<E, Object> map;\n\tprivate static final Object PRESENT = new Object();\n\n\tpublic boolean add(E e) {\n\t\treturn map.put(e, PRESENT) == null;\n\t}\n\n\tpublic boolean contains(Object o) {\n\t\treturn map.containsKey(o);\n\t}\n\n\tpublic boolean remove(Object o) {\n\t\treturn map.remove(o) == PRESENT;\n\t}\n}"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "Explain HashMap internal working — how does hashing and bucket indexing work?",
    answer: "When you call **map.put(key, value)**, HashMap first computes the key's **hashCode()**. Then it applies an internal **hash function** that XORs the hashCode with its upper 16 bits (called **perturbation**) to reduce collisions. The **bucket index** is calculated as **(n - 1) & hash**, where n is the array (table) length (always a power of 2). This is equivalent to hash % n but faster. The entry (a **Node** containing hash, key, value, and next pointer) is placed in that bucket. If the bucket is empty, the node goes directly there. If occupied, it's a **collision** and the node is added to a linked list (or tree) at that bucket.",
    realWorld: "Like a post office sorting system — the zip code (hashCode) determines which sorting bin (bucket) a letter goes into. The formula ensures letters are evenly distributed across bins.",
    code: "// Simplified internal working\n// Step 1: Compute hash\nstatic final int hash(Object key) {\n\tint h;\n\treturn (key == null) ? 0 : (h = key.hashCode()) ^ (h >>> 16);\n}\n\n// Step 2: Find bucket index\nint index = (n - 1) & hash;  // n = table length (power of 2)\n\n// Step 3: Place Node in bucket\n// Node structure\nstatic class Node<K,V> {\n\tfinal int hash;\n\tfinal K key;\n\tV value;\n\tNode<K,V> next;  // linked list for collisions\n}"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "How does HashMap handle collisions? What changed in Java 8?",
    answer: "A **collision** happens when two different keys hash to the same bucket index. Before Java 8, collisions were handled using a **linked list** — new entries were added to the list at that bucket, making worst-case search **O(n)**. In **Java 8**, a major optimization was introduced: when the number of entries in a single bucket exceeds **TREEIFY_THRESHOLD (8)**, the linked list is converted to a **balanced Red-Black tree**, improving worst-case search to **O(log n)**. If the tree shrinks below **UNTREEIFY_THRESHOLD (6)**, it converts back to a linked list. This change protects against **hash collision attacks** where an attacker deliberately causes many collisions.",
    realWorld: "Imagine a filing cabinet drawer (bucket) getting too stuffed with papers (linked list). When it reaches 8 papers, you reorganize them into a sorted binder (tree) for faster lookup.",
    code: "// Constants in HashMap source code\nstatic final int TREEIFY_THRESHOLD = 8;   // list -> tree\nstatic final int UNTREEIFY_THRESHOLD = 6; // tree -> list\nstatic final int MIN_TREEIFY_CAPACITY = 64; // min table size for treeification\n\n// Before Java 8: Linked list at each bucket\n// Bucket -> [Entry1] -> [Entry2] -> [Entry3]   O(n)\n\n// After Java 8: Tree when list > 8\n// Bucket -> RedBlackTree(Entry1, Entry2, ...)   O(log n)"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "What are fail-fast and fail-safe iterators?",
    answer: "**Fail-fast** iterators throw **ConcurrentModificationException** if the collection is modified while iterating (except through the iterator's own remove method). They work on the **original** collection and use an internal **modCount** variable to detect changes. ArrayList, HashMap, and HashSet iterators are fail-fast. **Fail-safe** iterators work on a **clone/copy** of the collection, so modifications don't affect iteration. They never throw ConcurrentModificationException. **ConcurrentHashMap** and **CopyOnWriteArrayList** use fail-safe iterators. The trade-off: fail-safe iterators consume **extra memory** for the copy and may not reflect the latest changes.",
    realWorld: "Fail-fast is like a librarian who stops you immediately if someone rearranges books while you're reading the catalog. Fail-safe is like reading a photocopy of the catalog — changes to the original don't bother you.",
    code: "// Fail-fast example (throws exception)\nList<String> list = new ArrayList<>(Arrays.asList(\"A\", \"B\", \"C\"));\nfor (String s : list) {\n\tlist.remove(s);  // ConcurrentModificationException!\n}\n\n// Fail-safe example (no exception)\nList<String> safeList = new CopyOnWriteArrayList<>(Arrays.asList(\"A\", \"B\", \"C\"));\nfor (String s : safeList) {\n\tsafeList.remove(s);  // Works fine, iterates on a copy\n}"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "What are the differences between Iterator, ListIterator, and Enumeration?",
    answer: "**Enumeration** is the oldest (Java 1.0), works only with legacy classes like Vector and Hashtable, supports only **forward** traversal with hasMoreElements() and nextElement(), and has **no remove()** method. **Iterator** (Java 1.2) works with all Collection types, supports forward traversal with hasNext() and next(), and includes a **remove()** method. It's **fail-fast**. **ListIterator** extends Iterator and works only with **List** types. It supports **bidirectional** traversal (hasPrevious(), previous()), can **add** and **set** elements during iteration, and provides the current **index**. Use Iterator for general use and ListIterator when you need full control over list traversal.",
    realWorld: "Enumeration is like a one-way escalator (only forward, can't remove steps). Iterator is like a one-way moving walkway with an eject button. ListIterator is like a two-way elevator that can go up, down, and stop at any floor.",
    code: "List<String> list = new ArrayList<>(Arrays.asList(\"A\", \"B\", \"C\"));\n\n// Iterator - forward only\nIterator<String> it = list.iterator();\nwhile (it.hasNext()) {\n\tSystem.out.println(it.next());\n}\n\n// ListIterator - bidirectional\nListIterator<String> lit = list.listIterator(list.size()); // start at end\nwhile (lit.hasPrevious()) {\n\tSystem.out.println(lit.previousIndex() + \": \" + lit.previous());\n}\n\n// ListIterator can also add/set\nlit = list.listIterator();\nlit.next();\nlit.set(\"X\");    // replaces \"A\" with \"X\"\nlit.add(\"Y\");    // inserts \"Y\" after current position"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Coding",
    question: "Write a class that implements Comparable to sort Student objects by marks in descending order.",
    answer: "To implement **Comparable**, the class must override the **compareTo()** method. For descending order, we return **other.marks - this.marks** (reverse of natural ascending). The compareTo() method should return a **negative** value if this object is less, **zero** if equal, and **positive** if greater. Using **Integer.compare()** is safer than direct subtraction to avoid integer overflow issues. Once Comparable is implemented, we can directly use **Collections.sort()** or **Arrays.sort()** without passing a separate Comparator.",
    realWorld: "Like a leaderboard in a game — students are automatically ranked from highest to lowest score whenever you add them to the list and sort.",
    code: "class Student implements Comparable<Student> {\n\tString name;\n\tint marks;\n\n\tStudent(String name, int marks) {\n\t\tthis.name = name;\n\t\tthis.marks = marks;\n\t}\n\n\t@Override\n\tpublic int compareTo(Student other) {\n\t\treturn Integer.compare(other.marks, this.marks); // descending\n\t}\n\n\t@Override\n\tpublic String toString() {\n\t\treturn name + \"=\" + marks;\n\t}\n}\n\n// Usage\nList<Student> students = new ArrayList<>();\nstudents.add(new Student(\"Alice\", 85));\nstudents.add(new Student(\"Bob\", 92));\nstudents.add(new Student(\"Charlie\", 78));\n\nCollections.sort(students);\nSystem.out.println(students); // [Bob=92, Alice=85, Charlie=78]"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Coding",
    question: "Write multiple Comparators to sort Employee objects by name, salary, and then by both.",
    answer: "**Comparator** allows creating multiple sorting strategies without modifying the class. In Java 8+, we can use **lambda expressions** and helper methods like **Comparator.comparing()** for clean code. To sort by multiple fields, use **thenComparing()** to chain comparators — it applies the second comparator when the first one finds elements equal. You can also use **reversed()** to flip the order. This is much more flexible than Comparable because you can define any number of sorting criteria externally.",
    realWorld: "Like sorting job applications — first by department (primary sort), then by experience within the same department (secondary sort).",
    code: "class Employee {\n\tString name;\n\tdouble salary;\n\tEmployee(String name, double salary) {\n\t\tthis.name = name;\n\t\tthis.salary = salary;\n\t}\n}\n\nList<Employee> emps = new ArrayList<>();\nemps.add(new Employee(\"Charlie\", 50000));\nemps.add(new Employee(\"Alice\", 70000));\nemps.add(new Employee(\"Alice\", 60000));\n\n// Sort by name\nemps.sort(Comparator.comparing(e -> e.name));\n\n// Sort by salary descending\nemps.sort(Comparator.comparingDouble((Employee e) -> e.salary).reversed());\n\n// Sort by name, then by salary\nemps.sort(Comparator.comparing((Employee e) -> e.name)\n\t.thenComparingDouble(e -> e.salary));\n// Result: Alice(60000), Alice(70000), Charlie(50000)"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Scenario",
    question: "You need a Map that maintains insertion order of entries. Which Map implementation would you choose and why?",
    answer: "I would use **LinkedHashMap**. Unlike regular HashMap which has no guaranteed order, LinkedHashMap maintains a **doubly-linked list** running through all entries, preserving the **insertion order**. When you iterate, entries come back in the order they were put in. It has slightly more memory overhead than HashMap due to the linked list pointers, but performance for get/put is still **O(1)**. TreeMap is NOT the answer here because it sorts by key, not insertion order. LinkedHashMap also supports **access-order** mode (constructor parameter) which is useful for building **LRU caches**.",
    realWorld: "Like a restaurant order queue — LinkedHashMap remembers the sequence customers placed orders, so the kitchen prepares them in the right order.",
    code: "// LinkedHashMap preserves insertion order\nMap<String, Integer> map = new LinkedHashMap<>();\nmap.put(\"Banana\", 2);\nmap.put(\"Apple\", 5);\nmap.put(\"Cherry\", 3);\n\nmap.forEach((k, v) -> System.out.println(k + \" = \" + v));\n// Output: Banana = 2, Apple = 5, Cherry = 3 (insertion order!)\n\n// Access-order mode (useful for LRU cache)\nMap<String, Integer> lruMap = new LinkedHashMap<>(16, 0.75f, true);\nlruMap.put(\"A\", 1);\nlruMap.put(\"B\", 2);\nlruMap.get(\"A\");  // A moves to end\n// Iteration: B, A (access order)"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Coding",
    question: "Write code to use PriorityQueue with a custom Comparator to create a max-heap.",
    answer: "By default, **PriorityQueue** is a **min-heap** — the smallest element is at the head. To create a **max-heap**, pass **Collections.reverseOrder()** or a custom Comparator to the constructor. The PriorityQueue internally uses a **binary heap** array. The **poll()** method always removes the highest-priority element (largest in max-heap). Note that iterating a PriorityQueue does NOT guarantee sorted order — only **poll()** gives elements in priority order. The offer/poll operations are **O(log n)**, and peek is **O(1)**.",
    realWorld: "Like a hospital emergency room with a max-heap — the most critical patient (highest priority number) is always treated first when you call poll().",
    code: "// Min-heap (default)\nPriorityQueue<Integer> minHeap = new PriorityQueue<>();\nminHeap.offer(30); minHeap.offer(10); minHeap.offer(20);\nSystem.out.println(minHeap.poll()); // 10 (smallest)\n\n// Max-heap (using reverseOrder)\nPriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());\nmaxHeap.offer(30); maxHeap.offer(10); maxHeap.offer(20);\nSystem.out.println(maxHeap.poll()); // 30 (largest)\n\n// Custom Comparator - sort strings by length\nPriorityQueue<String> pq = new PriorityQueue<>((a, b) -> b.length() - a.length());\npq.offer(\"Hi\"); pq.offer(\"Hello\"); pq.offer(\"Hey\");\nSystem.out.println(pq.poll()); // Hello (longest first)"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "What is the equals() and hashCode() contract? Why is it important for collections?",
    answer: "The contract states: if two objects are **equal** (equals() returns true), they **must** have the same **hashCode()**. However, two objects with the same hashCode are NOT necessarily equal (collisions are allowed). If you override **equals()**, you **must** override **hashCode()** too. This is critical for **hash-based collections** like HashMap, HashSet, and Hashtable. If you break this contract — say two equal objects have different hashCodes — they could end up in different buckets, and HashMap would store **duplicates** of logically equal keys. HashSet would also fail to detect duplicates.",
    realWorld: "Like a library system — if two books are the same edition (equals), they must have the same ISBN (hashCode). If ISBNs differ, the system treats them as different books even if they're identical.",
    code: "class Employee {\n\tint id;\n\tString name;\n\n\t@Override\n\tpublic boolean equals(Object o) {\n\t\tif (this == o) return true;\n\t\tif (o == null || getClass() != o.getClass()) return false;\n\t\tEmployee emp = (Employee) o;\n\t\treturn id == emp.id && Objects.equals(name, emp.name);\n\t}\n\n\t@Override\n\tpublic int hashCode() {\n\t\treturn Objects.hash(id, name);\n\t}\n}\n\n// Without proper hashCode, this fails:\nSet<Employee> set = new HashSet<>();\nset.add(new Employee(1, \"Alice\"));\nset.add(new Employee(1, \"Alice\"));\n// With contract: size = 1 (correct)\n// Without hashCode: size = 2 (BUG!)"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Coding",
    question: "How do you create immutable (unmodifiable) collections in Java?",
    answer: "There are several ways to create **immutable collections**. In Java 9+, use **List.of()**, **Set.of()**, and **Map.of()** — these return truly immutable collections that throw **UnsupportedOperationException** on any modification. Before Java 9, use **Collections.unmodifiableList()** which wraps an existing list — but the original list can still be modified. **Arrays.asList()** returns a fixed-size list (can't add/remove but can set elements). The Java 9+ factory methods are preferred because they're truly immutable, don't allow **null** elements, and are more memory-efficient.",
    realWorld: "Like a museum exhibit behind glass — you can look at the artifacts (read) but can't touch or rearrange them (modify). Collections.unmodifiable is like glass with a back door; List.of() has no back door.",
    code: "// Java 9+ (truly immutable, preferred)\nList<String> list = List.of(\"A\", \"B\", \"C\");\nSet<String> set = Set.of(\"X\", \"Y\", \"Z\");\nMap<String, Integer> map = Map.of(\"Alice\", 90, \"Bob\", 85);\n// list.add(\"D\"); // UnsupportedOperationException!\n\n// Pre-Java 9 (wrapper approach)\nList<String> original = new ArrayList<>(Arrays.asList(\"A\", \"B\"));\nList<String> unmodifiable = Collections.unmodifiableList(original);\n// unmodifiable.add(\"C\"); // UnsupportedOperationException\n// BUT: original.add(\"C\"); // This still works! Not truly immutable.\n\n// Arrays.asList (fixed-size, mutable elements)\nList<String> fixed = Arrays.asList(\"A\", \"B\", \"C\");\nfixed.set(0, \"X\");  // Works\n// fixed.add(\"D\");  // UnsupportedOperationException"
  },
  {
    topic: "collections",
    level: "Medium",
    type: "Theory",
    question: "What are the differences between ArrayList, Vector, and Stack?",
    answer: "**ArrayList** is a modern, **non-synchronized** dynamic array — fast but not thread-safe. **Vector** is a legacy (Java 1.0) **synchronized** dynamic array — every method is synchronized, making it thread-safe but **slower** due to locking overhead. Vector grows by **100%** (doubles) when full, while ArrayList grows by **50%**. **Stack** extends Vector and adds LIFO (Last-In-First-Out) operations like push(), pop(), and peek(). However, since Stack extends Vector, it inherits random access methods too, which breaks the pure stack abstraction. Today, **ArrayList** is preferred over Vector, and **ArrayDeque** is preferred over Stack for stack operations.",
    realWorld: "ArrayList is like a personal notebook (fast, no locks). Vector is like a shared office whiteboard with a lock (safe but slow). Stack is like a pile of plates — you only take from the top, but since it extends Vector, someone can also grab from the middle.",
    code: "// ArrayList (preferred)\nList<String> list = new ArrayList<>();\nlist.add(\"A\"); list.add(\"B\");\n\n// Vector (legacy, synchronized)\nList<String> vector = new Vector<>();\nvector.add(\"A\"); // synchronized method\n\n// Stack (legacy, use ArrayDeque instead)\nStack<Integer> stack = new Stack<>();\nstack.push(10); stack.push(20);\nSystem.out.println(stack.pop());  // 20 (LIFO)\n\n// Modern alternative to Stack\nDeque<Integer> deque = new ArrayDeque<>();\ndeque.push(10); deque.push(20);\nSystem.out.println(deque.pop());  // 20"
  },

  // ======================== ADVANCED (10) ========================
  {
    topic: "collections",
    level: "Advanced",
    type: "Theory",
    question: "Explain HashMap treeification in Java 8. What is TREEIFY_THRESHOLD and when does treeification actually happen?",
    answer: "In Java 8, when a bucket's **linked list** grows beyond **TREEIFY_THRESHOLD (8)** entries, HashMap converts it to a **Red-Black tree** for O(log n) lookup instead of O(n). But there's a catch — treeification only happens if the table size is at least **MIN_TREEIFY_CAPACITY (64)**. If the table is smaller, HashMap performs a **resize** (doubling) instead, which redistributes entries and reduces bucket length naturally. When entries are removed and the tree shrinks below **UNTREEIFY_THRESHOLD (6)**, it converts back to a linked list. This optimization was added to defend against **hash-flooding DoS attacks** where an attacker forces all keys into one bucket.",
    realWorld: "Like a busy checkout counter at a store — if the line (linked list) gets too long (8+ people), the store opens a 'priority service desk' (tree) for faster processing. But only if the store is big enough (64+ capacity).",
    code: "// HashMap constants controlling treeification\nstatic final int TREEIFY_THRESHOLD = 8;\n// When list > 8 entries, convert to tree\n\nstatic final int UNTREEIFY_THRESHOLD = 6;\n// When tree < 6 entries, convert back to list\n\nstatic final int MIN_TREEIFY_CAPACITY = 64;\n// Table must be >= 64 for treeification\n// If table < 64, resize instead of treeify\n\n// Flow:\n// put(key, value)\n//   -> hash collision -> add to linked list\n//   -> list.size() > 8?\n//       -> table.length >= 64? -> TREEIFY (Red-Black tree)\n//       -> table.length < 64?  -> RESIZE (double table)"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Theory",
    question: "Compare ConcurrentHashMap, HashMap, and Hashtable. When would you use each?",
    answer: "**HashMap** is **not synchronized**, allows **one null key** and multiple null values, and is fastest for single-threaded use. **Hashtable** is a legacy class — fully **synchronized** (every method locks the entire table), doesn't allow **any null** keys or values, and is very slow in multi-threaded scenarios due to coarse-grained locking. **ConcurrentHashMap** is the modern thread-safe choice. In Java 8+, it uses **CAS operations** and **synchronized blocks on individual buckets** (fine-grained locking), allowing **concurrent reads without locking** and concurrent writes on different segments. It doesn't allow null keys or values. Use HashMap for single-threaded, ConcurrentHashMap for multi-threaded, and avoid Hashtable entirely.",
    realWorld: "HashMap is like a single-user notebook. Hashtable is like a shared notebook with one pen (everyone waits). ConcurrentHashMap is like a shared whiteboard with multiple markers — many people can write in different sections simultaneously.",
    code: "// HashMap - not thread-safe, allows null\nMap<String, String> hm = new HashMap<>();\nhm.put(null, \"value\");  // OK\n\n// Hashtable - thread-safe (slow), no nulls\nMap<String, String> ht = new Hashtable<>();\n// ht.put(null, \"value\");  // NullPointerException!\n\n// ConcurrentHashMap - thread-safe (fast), no nulls\nMap<String, String> chm = new ConcurrentHashMap<>();\n// chm.put(null, \"value\");  // NullPointerException!\nchm.put(\"key\", \"value\");   // Thread-safe, fine-grained locking\n\n// Performance comparison in multi-threaded:\n// Hashtable: ~1x (baseline, full lock)\n// ConcurrentHashMap: ~10-16x faster (segment/bucket locking)"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Theory",
    question: "What is load factor and rehashing in HashMap? How do they affect performance?",
    answer: "**Load factor** determines when HashMap should resize. It's the ratio of entries to capacity — default is **0.75**, meaning when 75% of buckets are filled, the map **rehashes**. The **threshold** = capacity × load factor (e.g., 16 × 0.75 = 12). When size exceeds threshold, HashMap **doubles** the internal array and **redistributes** all entries to new bucket positions — this is **rehashing**. It's an **O(n)** operation. A lower load factor (e.g., 0.5) means fewer collisions and faster lookups but wastes memory. A higher load factor (e.g., 0.9) saves memory but increases collisions. The default 0.75 is a good balance between time and space.",
    realWorld: "Like a parking lot — when 75% of spots are taken (load factor 0.75), the lot expands (rehash) to avoid too many cars circling for spots (collisions). Expanding is expensive but prevents gridlock.",
    code: "// Default: capacity=16, loadFactor=0.75, threshold=12\nMap<String, Integer> map = new HashMap<>();\n// When 13th entry is added -> rehash to capacity 32\n\n// Custom initial capacity and load factor\nMap<String, Integer> optimized = new HashMap<>(64, 0.5f);\n// threshold = 64 * 0.5 = 32, rehash at 33rd entry\n// Lower load factor = less collisions, more memory\n\n// Pre-sizing to avoid rehashing (if you know the count)\nint expectedSize = 1000;\nint capacity = (int) (expectedSize / 0.75f) + 1;\nMap<String, Integer> preSized = new HashMap<>(capacity);\n// No rehashing needed for first 1000 entries"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Scenario",
    question: "You use a custom Employee object as a HashMap key but don't override equals() and hashCode(). What problems will occur?",
    answer: "Without overriding equals() and hashCode(), HashMap uses the **default Object implementations** — hashCode() returns the **memory address** and equals() checks **reference equality**. This means two Employee objects with the same id and name will have **different hashCodes** and land in **different buckets**. You'll be able to **put** duplicate entries that should be the same key. When you try to **get** a value using a new Employee object with the same data, it won't find it because the reference is different. This breaks the fundamental key-value lookup contract of HashMap and leads to **data duplication** and **lookup failures**.",
    realWorld: "Like having two identical house keys but the locksmith says they're different because they're physically separate metal pieces. You'd expect either key to open the same door, but without equals/hashCode, the system treats them as completely unrelated.",
    code: "class Employee {\n\tint id;\n\tString name;\n\tEmployee(int id, String name) { this.id = id; this.name = name; }\n\t// NO equals() and hashCode() overridden!\n}\n\nMap<Employee, String> map = new HashMap<>();\nEmployee e1 = new Employee(1, \"Alice\");\nEmployee e2 = new Employee(1, \"Alice\"); // same data\n\nmap.put(e1, \"Engineering\");\nmap.put(e2, \"Engineering\"); // Should replace, but adds DUPLICATE!\n\nSystem.out.println(map.size());         // 2 (BUG! should be 1)\nSystem.out.println(map.get(new Employee(1, \"Alice\"))); // null (can't find!)\nSystem.out.println(e1.equals(e2));      // false (reference check)\nSystem.out.println(e1.hashCode() == e2.hashCode()); // false (diff addresses)"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Scenario",
    question: "Your application throws ConcurrentModificationException when iterating an ArrayList. What's happening and how do you fix it?",
    answer: "This happens because you're **modifying** the list (add/remove) while iterating over it with a **fail-fast iterator**. Internally, ArrayList maintains a **modCount** variable that increments on structural changes. The iterator checks this count on each next() call — if it differs from the expected count, it throws **ConcurrentModificationException**. Fixes: (1) Use **Iterator.remove()** for safe removal during iteration. (2) Use **CopyOnWriteArrayList** which creates a snapshot for iteration. (3) Collect elements to remove in a separate list, then call **removeAll()**. (4) Use **removeIf()** with a lambda (Java 8+). (5) Iterate backward using index-based loop for removals.",
    realWorld: "Like editing a shared Google Doc while someone is reading it — the reader's view breaks. The solution is either to work on a copy, or use a controlled editing mechanism.",
    code: "List<Integer> list = new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5));\n\n// WRONG - throws ConcurrentModificationException\n// for (Integer n : list) { if (n % 2 == 0) list.remove(n); }\n\n// Fix 1: Iterator.remove()\nIterator<Integer> it = list.iterator();\nwhile (it.hasNext()) {\n\tif (it.next() % 2 == 0) it.remove();\n}\n\n// Fix 2: removeIf (Java 8+, cleanest)\nlist.removeIf(n -> n % 2 == 0);\n\n// Fix 3: CopyOnWriteArrayList (thread-safe)\nList<Integer> safeList = new CopyOnWriteArrayList<>(list);\nfor (Integer n : safeList) {\n\tif (n % 2 == 0) safeList.remove(n);  // No exception\n}\n\n// Fix 4: Backward index loop\nfor (int i = list.size() - 1; i >= 0; i--) {\n\tif (list.get(i) % 2 == 0) list.remove(i);\n}"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Coding",
    question: "Write code demonstrating ConcurrentHashMap operations — putIfAbsent, compute, and merge.",
    answer: "**ConcurrentHashMap** provides atomic compound operations that are thread-safe without external synchronization. **putIfAbsent()** adds a value only if the key doesn't exist — avoids check-then-act race conditions. **compute()** atomically updates a value based on the existing value and key. **computeIfAbsent()** computes a value only if the key is missing — great for lazy initialization. **merge()** combines an existing value with a new one using a remapping function — perfect for aggregations. These methods are all **atomic** and eliminate the need for manual synchronized blocks around map operations.",
    realWorld: "Like a shared scoreboard — putIfAbsent registers a player only if not already there, compute updates their score atomically, and merge adds bonus points to existing scores without race conditions.",
    code: "ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();\n\n// putIfAbsent - add only if key missing\nmap.put(\"Alice\", 90);\nmap.putIfAbsent(\"Alice\", 100); // ignored, Alice already exists\nSystem.out.println(map.get(\"Alice\")); // 90\n\n// computeIfAbsent - lazy initialization\nmap.computeIfAbsent(\"Bob\", key -> key.length() * 10);\nSystem.out.println(map.get(\"Bob\")); // 30\n\n// compute - update based on existing value\nmap.compute(\"Alice\", (key, val) -> val + 10);\nSystem.out.println(map.get(\"Alice\")); // 100\n\n// merge - combine old and new values\nmap.merge(\"Alice\", 5, Integer::sum); // 100 + 5\nSystem.out.println(map.get(\"Alice\")); // 105\n\n// Word count example using merge\nString[] words = {\"hello\", \"world\", \"hello\", \"java\"};\nConcurrentHashMap<String, Integer> wordCount = new ConcurrentHashMap<>();\nfor (String word : words) {\n\twordCount.merge(word, 1, Integer::sum);\n}\n// {hello=2, world=1, java=1}"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Coding",
    question: "Write a Comparator that sorts Employee objects by department first, then by salary descending within the same department.",
    answer: "Java 8's **Comparator.comparing()** with **thenComparing()** makes multi-field sorting elegant. The **comparing()** method creates a comparator for the primary sort field. **thenComparing()** chains a secondary comparator that's applied when the primary comparison returns equal (zero). Use **reversed()** on the salary comparator to get descending order. Alternatively, you can use **thenComparingDouble()** for primitive types to avoid autoboxing. The chaining approach is much cleaner than writing a single compare method with multiple if-else branches.",
    realWorld: "Like sorting employees in a company directory — first by department (Engineering, HR, Sales alphabetically), then within each department by salary from highest to lowest.",
    code: "class Employee {\n\tString name, department;\n\tdouble salary;\n\n\tEmployee(String name, String dept, double salary) {\n\t\tthis.name = name;\n\t\tthis.department = dept;\n\t\tthis.salary = salary;\n\t}\n\n\tpublic String toString() {\n\t\treturn department + \"-\" + name + \"-$\" + salary;\n\t}\n}\n\nList<Employee> emps = new ArrayList<>();\nemps.add(new Employee(\"Alice\", \"Engineering\", 80000));\nemps.add(new Employee(\"Bob\", \"HR\", 60000));\nemps.add(new Employee(\"Charlie\", \"Engineering\", 90000));\nemps.add(new Employee(\"Diana\", \"HR\", 75000));\n\n// Sort: department ASC, then salary DESC\nComparator<Employee> comp = Comparator\n\t.comparing((Employee e) -> e.department)\n\t.thenComparingDouble((Employee e) -> e.salary)\n\t.reversed();\n\n// Better approach for mixed ASC/DESC:\nComparator<Employee> comp2 = Comparator\n\t.comparing((Employee e) -> e.department)\n\t.thenComparing(Comparator.comparingDouble((Employee e) -> e.salary).reversed());\n\nemps.sort(comp2);\nemps.forEach(System.out::println);\n// Engineering-Charlie-$90000\n// Engineering-Alice-$80000\n// HR-Diana-$75000\n// HR-Bob-$60000"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Scenario",
    question: "You need to choose a collection for an application that requires fast lookup, frequent insertions, no duplicates, and thread-safety. What do you pick?",
    answer: "I would use **ConcurrentHashMap.newKeySet()** or wrap a ConcurrentHashMap-based Set. It provides **O(1)** average lookup and insertion (fast), automatically **rejects duplicates** (Set behavior), and is **thread-safe** with fine-grained locking. Alternatives considered: **CopyOnWriteArraySet** is thread-safe but O(n) for contains and copies the entire array on each write — bad for frequent insertions. **Collections.synchronizedSet(HashSet)** is thread-safe but uses coarse-grained locking (entire set is locked). **ConcurrentSkipListSet** offers thread-safety with sorted order but O(log n) operations. ConcurrentHashMap.newKeySet() gives the best balance of all requirements.",
    realWorld: "Like a bouncer with a digital guest list at a busy club — needs to quickly check if someone is already on the list (fast lookup), add new guests frequently (insertions), prevent duplicate entries, and handle multiple bouncers at different doors (thread-safety).",
    code: "// Best choice: ConcurrentHashMap-backed Set\nSet<String> safeSet = ConcurrentHashMap.newKeySet();\nsafeSet.add(\"Alice\");    // O(1), thread-safe\nsafeSet.add(\"Alice\");    // Duplicate rejected\nsafeSet.contains(\"Alice\"); // O(1) lookup\n\n// Alternative: from existing ConcurrentHashMap\nConcurrentHashMap<String, Boolean> map = new ConcurrentHashMap<>();\nSet<String> keySet = map.keySet(Boolean.TRUE);\n\n// NOT recommended alternatives:\n// CopyOnWriteArraySet - O(n) contains, copies on write\nSet<String> cowSet = new CopyOnWriteArraySet<>(); // slow for frequent inserts\n\n// synchronizedSet - coarse-grained lock\nSet<String> syncSet = Collections.synchronizedSet(new HashSet<>());"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Scenario",
    question: "Your team is building a high-read, low-write multi-threaded cache. Which collection would you recommend and why?",
    answer: "For a **high-read, low-write** cache, I'd recommend **CopyOnWriteArrayList** (for list-like cache) or **ConcurrentHashMap** (for key-value cache). **CopyOnWriteArrayList** is ideal when reads vastly outnumber writes because reads require **no locking at all** — they access the underlying array directly. Writes create a **new copy** of the array, which is expensive but rare in this scenario. For key-value cache, **ConcurrentHashMap** is better as reads are lock-free and writes lock only the affected **bucket**. Avoid **Hashtable** and **synchronizedMap** since they lock the entire map even for reads, killing read throughput.",
    realWorld: "Like a menu board at a restaurant — customers (reads) look at it constantly without waiting. The manager (write) occasionally swaps the entire board with an updated one. Since menu changes are rare, the copy-on-write cost is acceptable.",
    code: "// Option 1: CopyOnWriteArrayList (reads >> writes)\nList<String> cache = new CopyOnWriteArrayList<>();\ncache.add(\"config_v1\");    // Write: copies entire array (rare, OK)\nString val = cache.get(0); // Read: no lock, direct array access (fast!)\n\n// Option 2: ConcurrentHashMap (key-value cache)\nConcurrentHashMap<String, Object> kvCache = new ConcurrentHashMap<>();\nkvCache.put(\"user:123\", userData);     // Write: locks only one bucket\nObject data = kvCache.get(\"user:123\"); // Read: no lock!\n\n// With LRU eviction using LinkedHashMap:\nMap<String, Object> lruCache = Collections.synchronizedMap(\n\tnew LinkedHashMap<String, Object>(100, 0.75f, true) {\n\t\tprotected boolean removeEldestEntry(Map.Entry eldest) {\n\t\t\treturn size() > 100; // evict oldest when > 100 entries\n\t\t}\n\t}\n);"
  },
  {
    topic: "collections",
    level: "Advanced",
    type: "Coding",
    question: "Write code using Collections utility class to create synchronized, unmodifiable collections and perform frequency count.",
    answer: "The **Collections** utility class provides powerful static methods. **synchronizedList/Map/Set** wraps a collection to make all methods **synchronized** — but you still need to synchronize manually during iteration. **unmodifiableList/Map/Set** returns a read-only **view** — any modification attempt throws UnsupportedOperationException. **frequency()** counts occurrences of an element. **disjoint()** checks if two collections share no elements. **singletonList()** creates an immutable single-element list. These wrappers use the **decorator pattern** — they wrap the original collection and add behavior without changing its class.",
    realWorld: "Like a museum security system — synchronizedList adds a guard (lock) to every room, unmodifiableList puts everything behind glass cases, and frequency() counts how many paintings are by the same artist.",
    code: "List<String> list = new ArrayList<>(Arrays.asList(\"A\", \"B\", \"A\", \"C\", \"A\"));\n\n// Synchronized wrapper (thread-safe)\nList<String> syncList = Collections.synchronizedList(list);\nsynchronized (syncList) {  // MUST sync during iteration!\n\tfor (String s : syncList) {\n\t\tSystem.out.println(s);\n\t}\n}\n\n// Unmodifiable wrapper (read-only view)\nList<String> readOnly = Collections.unmodifiableList(list);\n// readOnly.add(\"D\"); // UnsupportedOperationException!\n\n// Frequency count\nint count = Collections.frequency(list, \"A\"); // 3\n\n// Disjoint - check no common elements\nList<String> other = Arrays.asList(\"X\", \"Y\");\nboolean noCommon = Collections.disjoint(list, other); // true\n\n// Other useful methods\nCollections.swap(list, 0, 1);              // Swap positions\nCollections.fill(list, \"Z\");               // Fill all with \"Z\"\nList<String> single = Collections.singletonList(\"Only\"); // Immutable single"
  }
];
