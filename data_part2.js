const DATA_PART_2 = [
  // ==================== ARRAYS (10 Questions) ====================

  // Arrays - Basic (4)
  {
    topic: "arrays",
    level: "Basic",
    type: "Theory",
    question: "What is an array in Java? What are its key characteristics?",
    answer: "An **array** is a **fixed-size**, **ordered collection** of elements of the **same data type**, stored in **contiguous memory locations**. Once created, its **size cannot change**. Arrays are **zero-indexed**, meaning the first element is at index 0. They can hold both **primitives** (int, char) and **objects** (String, custom classes). You access elements using their **index** in O(1) time. If you try to access an invalid index, Java throws an **ArrayIndexOutOfBoundsException**. Arrays inherit from **Object** class and have a built-in **length** property (not a method) that gives the total size.",
    realWorld: "Think of an array like a row of numbered lockers in a school — each locker has a fixed position, holds one item, and the total number of lockers is decided when the row is built.",
    code: "int[] numbers = new int[5]; // creates array of size 5\nnumbers[0] = 10;\nnumbers[1] = 20;\nSystem.out.println(numbers.length); // 5\nSystem.out.println(numbers[0]);     // 10"
  },
  {
    topic: "arrays",
    level: "Basic",
    type: "Coding",
    question: "Write code to declare, initialize, and print all elements of a 1D array using different approaches.",
    answer: "There are **three ways** to create arrays. First, **declare and allocate** separately using `new` keyword — you set size first and assign values later. Second, **declare and initialize** in one line using curly braces — Java figures out the size automatically. Third, use the **anonymous array** syntax for inline creation. For printing, you can use a **regular for loop** with index, or the **Arrays.toString()** method for quick display. The key point is that with `new int[5]`, all elements default to **0** for int, **null** for objects, and **false** for boolean.",
    realWorld: "It's like ordering a bookshelf — you can either order an empty shelf and fill it later, or buy one that comes pre-loaded with books.",
    code: "// Way 1: Declare then assign\nint[] a = new int[3];\na[0] = 10; a[1] = 20; a[2] = 30;\n\n// Way 2: Declare and initialize\nint[] b = {10, 20, 30};\n\n// Way 3: Anonymous array\nint[] c = new int[]{10, 20, 30};\n\n// Print using Arrays.toString()\nSystem.out.println(Arrays.toString(b)); // [10, 20, 30]"
  },
  {
    topic: "arrays",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between an array and an ArrayList in Java?",
    answer: "An **array** has a **fixed size** decided at creation, while **ArrayList** is **dynamic** and grows automatically. Arrays can store **primitives** (int, double) directly, but ArrayList only stores **objects** (uses wrapper classes like Integer). Arrays use **square brackets** `[]` for access, ArrayList uses methods like **get()** and **add()**. Performance-wise, arrays are slightly **faster** because there's no overhead of resizing or autoboxing. ArrayList provides built-in methods for **searching, sorting, and removing** elements. Use arrays when size is known and performance matters; use ArrayList when you need **flexibility** in size.",
    realWorld: "An array is like a fixed dining table with exactly 6 chairs — you can't add more. ArrayList is like a restaurant with expandable seating — need more chairs? They just add them."
  },
  {
    topic: "arrays",
    level: "Basic",
    type: "Coding",
    question: "How do you use the enhanced for loop (for-each) to iterate over an array? When should you prefer it over a regular for loop?",
    answer: "The **enhanced for loop** (for-each) provides a cleaner syntax to iterate through arrays without managing an **index variable**. The syntax is `for(type var : array)`. It's best when you only need to **read** elements and don't care about the index. However, you **cannot modify** elements, skip elements, or iterate backwards with it. Use a **regular for loop** when you need the **index**, want to modify elements, or need to traverse in reverse. The for-each loop also works with any class that implements the **Iterable** interface, like ArrayList and other collections.",
    realWorld: "A regular for loop is like checking items on a numbered checklist one by one. A for-each loop is like grabbing items from a bag — you get each item but don't know its position.",
    code: "String[] fruits = {\"Apple\", \"Banana\", \"Mango\"};\n\n// Enhanced for loop - clean and simple\nfor (String fruit : fruits) {\n\tSystem.out.println(fruit);\n}\n\n// Regular for loop - when you need index\nfor (int i = 0; i < fruits.length; i++) {\n\tSystem.out.println(i + \": \" + fruits[i]);\n}"
  },

  // Arrays - Medium (4)
  {
    topic: "arrays",
    level: "Medium",
    type: "Coding",
    question: "How do you use the Arrays utility class for sorting, searching, and comparing arrays?",
    answer: "The **java.util.Arrays** class provides static utility methods for common array operations. **Arrays.sort()** sorts an array in ascending order using a **dual-pivot quicksort** for primitives and **TimSort** for objects. **Arrays.binarySearch()** finds an element's index but the array **must be sorted first**, otherwise results are unpredictable. **Arrays.equals()** compares two arrays element-by-element. **Arrays.fill()** fills all elements with a given value. **Arrays.copyOf()** creates a new array with a specified length, copying elements from the original. These methods save you from writing boilerplate code.",
    realWorld: "The Arrays class is like a Swiss Army knife for arrays — instead of writing sorting and searching code from scratch, you get ready-made tools.",
    code: "int[] arr = {5, 2, 8, 1, 9};\n\nArrays.sort(arr); // [1, 2, 5, 8, 9]\nint index = Arrays.binarySearch(arr, 5); // 2\n\nint[] copy = Arrays.copyOf(arr, 7); // copies + pads with 0s\nArrays.fill(copy, 5, 7, 0); // fill index 5-6 with 0\n\nint[] arr2 = {1, 2, 5, 8, 9};\nSystem.out.println(Arrays.equals(arr, arr2)); // true"
  },
  {
    topic: "arrays",
    level: "Medium",
    type: "Coding",
    question: "How do you create and traverse a 2D array in Java? How is it stored in memory?",
    answer: "A **2D array** in Java is actually an **array of arrays**. You declare it as `int[][] matrix = new int[rows][cols]`. In memory, Java creates a **main array** that holds references to **row arrays** — so it's not one contiguous block like in C. You traverse using **nested for loops**: the outer loop for rows and inner loop for columns. You access elements using `matrix[row][col]`. The **length** property on the outer array gives number of rows, and `matrix[i].length` gives columns in row i. This structure allows each row to have a **different length**, which is called a **jagged array**.",
    realWorld: "A 2D array is like a spreadsheet — rows and columns where you locate any cell by its row number and column number.",
    code: "int[][] matrix = {\n\t{1, 2, 3},\n\t{4, 5, 6},\n\t{7, 8, 9}\n};\n\n// Traverse using nested loops\nfor (int i = 0; i < matrix.length; i++) {\n\tfor (int j = 0; j < matrix[i].length; j++) {\n\t\tSystem.out.print(matrix[i][j] + \" \");\n\t}\n\tSystem.out.println();\n}"
  },
  {
    topic: "arrays",
    level: "Medium",
    type: "Scenario",
    question: "Your team needs to store student marks where each student has a different number of subjects. How would you handle this with arrays?",
    answer: "This is a perfect use case for a **jagged array** (also called a **ragged array**). In a jagged array, each row can have a **different number of columns**. You create it by first declaring the number of rows, then initializing each row separately with its own size. This saves **memory** compared to a regular 2D array where you'd need to allocate the maximum number of columns for every row. Java supports this naturally because a 2D array is actually an **array of references** to separate row arrays. Each row is an independent array object on the **heap**.",
    realWorld: "Think of a school where each class has different number of students — you wouldn't buy the same number of chairs for every classroom, you'd buy exactly what each needs.",
    code: "// Student 0: 3 subjects, Student 1: 2 subjects, Student 2: 4 subjects\nint[][] marks = new int[3][];\nmarks[0] = new int[]{85, 90, 78};       // 3 subjects\nmarks[1] = new int[]{92, 88};            // 2 subjects\nmarks[2] = new int[]{76, 81, 95, 89};   // 4 subjects\n\nfor (int i = 0; i < marks.length; i++) {\n\tSystem.out.print(\"Student \" + i + \": \");\n\tfor (int mark : marks[i]) {\n\t\tSystem.out.print(mark + \" \");\n\t}\n\tSystem.out.println();\n}"
  },
  {
    topic: "arrays",
    level: "Medium",
    type: "Scenario",
    question: "You need to copy an array in your project. What are the different ways, and what pitfalls should you watch out for?",
    answer: "There are **four ways** to copy arrays. First, **manual loop** — copy element by element. Second, **Arrays.copyOf()** — creates a new array of specified length. Third, **System.arraycopy()** — fastest native method, lets you specify source/destination positions. Fourth, **clone()** method — creates a new array with same values. The major pitfall is that all these do a **shallow copy** for object arrays — they copy **references**, not actual objects. So modifying an object in the copied array affects the original too. For **deep copy**, you must manually copy each object. For primitives, shallow copy works fine since values are copied directly.",
    realWorld: "Shallow copy is like copying a contact list — you have a new list but the phone numbers still connect to the same people. Deep copy is like cloning the people themselves.",
    code: "int[] original = {1, 2, 3, 4, 5};\n\n// Method 1: Arrays.copyOf\nint[] copy1 = Arrays.copyOf(original, original.length);\n\n// Method 2: System.arraycopy (fastest)\nint[] copy2 = new int[original.length];\nSystem.arraycopy(original, 0, copy2, 0, original.length);\n\n// Method 3: clone()\nint[] copy3 = original.clone();\n\n// Modifying copy does NOT affect original (primitives)\ncopy1[0] = 99;\nSystem.out.println(original[0]); // still 1"
  },

  // Arrays - Advanced (2)
  {
    topic: "arrays",
    level: "Advanced",
    type: "Coding",
    question: "Write a method to merge two sorted arrays into a single sorted array without using Arrays.sort().",
    answer: "This is solved using the **two-pointer technique**. You maintain one pointer for each input array and one for the result array. At each step, you **compare** elements at both pointers and place the **smaller** one into the result array, then advance that pointer. After one array is exhausted, you copy the **remaining elements** from the other array. This approach runs in **O(n + m)** time where n and m are the sizes of the two arrays — much better than concatenating and sorting which would be **O((n+m) log(n+m))**. This is the core idea behind **merge sort's** merge step.",
    realWorld: "It's like merging two sorted stacks of exam papers — you compare the top paper from each stack, take the one that comes first, and keep going until both stacks are done.",
    code: "public static int[] mergeSorted(int[] a, int[] b) {\n\tint[] result = new int[a.length + b.length];\n\tint i = 0, j = 0, k = 0;\n\n\twhile (i < a.length && j < b.length) {\n\t\tif (a[i] <= b[j]) {\n\t\t\tresult[k++] = a[i++];\n\t\t} else {\n\t\t\tresult[k++] = b[j++];\n\t\t}\n\t}\n\twhile (i < a.length) result[k++] = a[i++];\n\twhile (j < b.length) result[k++] = b[j++];\n\n\treturn result;\n}\n// Usage: mergeSorted(new int[]{1,3,5}, new int[]{2,4,6})\n// Output: [1, 2, 3, 4, 5, 6]"
  },
  {
    topic: "arrays",
    level: "Advanced",
    type: "Scenario",
    question: "In a performance-critical application processing millions of records, how would you decide between using arrays and ArrayList? What memory implications should you consider?",
    answer: "For **performance-critical** scenarios, prefer **arrays**. Arrays store primitives directly, while ArrayList uses **wrapper objects** (Integer instead of int), causing **autoboxing overhead** and extra memory. Each Integer object takes ~16 bytes vs 4 bytes for int. ArrayList also maintains an internal array that grows by **50%** when full, causing expensive **copy operations** and temporary **memory spikes**. However, ArrayList is better when size changes frequently. A good middle ground is to **pre-size** ArrayList using `new ArrayList<>(capacity)` to minimize resizing. For truly critical paths, consider using specialized libraries like **Trove** or **Eclipse Collections** that offer primitive collections.",
    realWorld: "It's like choosing between a custom-fitted suitcase (array) vs an expandable bag (ArrayList). The fitted one is lighter and faster to search, but you can't add extra compartments on the go."
  },

  // ==================== OOP (30 Questions) ====================

  // OOP - Basic (10)
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is a class and an object in Java? How are they related?",
    answer: "A **class** is a **blueprint** or template that defines the structure and behavior of something — it has **fields** (variables) for data and **methods** for actions. An **object** is a **real instance** created from that blueprint. When you write `new Car()`, Java allocates **memory on the heap** for that object and returns a reference. One class can create **multiple objects**, each with its own copy of instance variables. The class exists at **compile time** as a concept, while objects exist at **runtime** in memory. Objects communicate with each other by calling methods, which is how Java programs work.",
    realWorld: "A class is like an architect's blueprint for a house. The blueprint itself isn't a house — but you can build many houses (objects) from the same blueprint, each painted a different color."
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Coding",
    question: "Write a Java class 'Student' with name and age, and create two objects with different values.",
    answer: "You define a class with **fields** (instance variables) to store data. Then use the **new** keyword to create objects. Each object gets its own **separate copy** of instance variables in **heap memory**. The reference variable (like `s1`, `s2`) is stored on the **stack** and points to the actual object on the heap. You can access fields using the **dot operator** (`s1.name`). Without a constructor, Java provides a **default constructor** that initializes fields to default values — null for String, 0 for int, false for boolean. Each object is completely independent of the other.",
    realWorld: "Creating two student objects is like filling out two separate student ID cards from the same blank form — same format, different information.",
    code: "class Student {\n\tString name;\n\tint age;\n\n\tvoid display() {\n\t\tSystem.out.println(name + \" - \" + age);\n\t}\n}\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tStudent s1 = new Student();\n\t\ts1.name = \"Alice\";\n\t\ts1.age = 20;\n\n\t\tStudent s2 = new Student();\n\t\ts2.name = \"Bob\";\n\t\ts2.age = 22;\n\n\t\ts1.display(); // Alice - 20\n\t\ts2.display(); // Bob - 22\n\t}\n}"
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is a constructor in Java? What happens if you don't define one?",
    answer: "A **constructor** is a special method that gets called **automatically** when you create an object using `new`. It has the **same name** as the class and **no return type** (not even void). Its purpose is to **initialize** the object's state. If you don't write any constructor, Java provides a **default constructor** with no parameters that initializes fields to defaults (0, null, false). But if you write **any constructor** (even a parameterized one), Java **stops providing** the default constructor — so you must explicitly write a no-arg constructor if you still need one. Constructors can be **overloaded** to support multiple initialization options.",
    realWorld: "A constructor is like the setup process when you buy a new phone — it runs automatically to configure default settings (language, time zone) before you start using it."
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Coding",
    question: "Write a class with a default constructor and a parameterized constructor. Show how each is used.",
    answer: "A **default constructor** takes no arguments and sets default values. A **parameterized constructor** takes arguments to set custom values during object creation. You can have **both** in the same class — this is called **constructor overloading**. Java picks the right constructor based on the **arguments** you pass when using `new`. The parameterized constructor typically uses the **this** keyword to distinguish between constructor parameters and instance variables when they share the same name. Having both constructors gives flexibility — users can create objects with defaults or with custom values.",
    realWorld: "It's like ordering coffee — the default constructor gives you a regular black coffee, while the parameterized one lets you specify size, type, and extras.",
    code: "class Employee {\n\tString name;\n\tdouble salary;\n\n\t// Default constructor\n\tEmployee() {\n\t\tthis.name = \"Unknown\";\n\t\tthis.salary = 30000;\n\t}\n\n\t// Parameterized constructor\n\tEmployee(String name, double salary) {\n\t\tthis.name = name;\n\t\tthis.salary = salary;\n\t}\n\n\tvoid display() {\n\t\tSystem.out.println(name + \" earns \" + salary);\n\t}\n}\n\n// Usage:\nEmployee e1 = new Employee();              // Unknown earns 30000\nEmployee e2 = new Employee(\"Alice\", 75000); // Alice earns 75000"
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is the 'this' keyword in Java? Why do we need it?",
    answer: "The **this** keyword is a **reference variable** that refers to the **current object** — the object on which the method or constructor is being called. Its most common use is to **resolve ambiguity** when a method parameter has the same name as an instance variable, like `this.name = name`. Without **this**, Java would think both `name` references are the local parameter. It essentially tells Java, \"I'm talking about **this object's** variable, not the local one.\" Every non-static method in Java implicitly receives a **this** reference. You cannot use **this** inside static methods because static methods belong to the class, not to any object.",
    realWorld: "Imagine you and your friend are both named Sam. When someone says 'Sam, stand up,' you point to yourself and say 'this Sam?' — that's what 'this' does in Java."
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is the 'static' keyword in Java? What can be declared static?",
    answer: "The **static** keyword means something belongs to the **class itself**, not to any individual object. A **static variable** is shared across all objects — there's only **one copy** in memory. A **static method** can be called without creating an object, like `Math.sqrt()`. A **static block** runs once when the class is first loaded, used for initialization. A **static nested class** doesn't need an outer class instance. The key rule: static members **cannot access** non-static members directly, because non-static members need an object context. But non-static members **can access** static members. Static members are stored in the **method area** of JVM memory.",
    realWorld: "Think of a static variable like a classroom's whiteboard — there's one board shared by all students (objects). Each student doesn't carry their own whiteboard."
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is inheritance in Java? What are its types?",
    answer: "**Inheritance** lets a child class (**subclass**) acquire the properties and methods of a parent class (**superclass**) using the **extends** keyword. It promotes **code reuse** — you don't rewrite common code. Java supports three types: **single** (one parent, one child), **multilevel** (A → B → C chain), and **hierarchical** (one parent, multiple children). Java does **not support multiple inheritance** with classes (a class can't extend two classes) to avoid the **Diamond Problem** — ambiguity about which parent's method to use. However, you can achieve multiple inheritance through **interfaces**. The child class can add new features and **override** parent methods.",
    realWorld: "Inheritance is like a family — a child inherits traits from parents (eye color, height) but can also develop unique traits of their own."
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Coding",
    question: "Write a simple example of method overloading in Java.",
    answer: "**Method overloading** means having **multiple methods** with the **same name** but **different parameter lists** in the same class. Java distinguishes them by the **number**, **type**, or **order** of parameters — this is called the method's **signature**. It's a form of **compile-time polymorphism** because Java decides which method to call at compile time. The **return type alone** is not enough to overload — changing only the return type causes a compile error. Overloading makes APIs user-friendly — like `System.out.println()` which works with int, String, double, etc., all with the same method name.",
    realWorld: "It's like a doctor who performs different types of checkups — general checkup, eye checkup, dental checkup. Same action (checkup) but different based on what you specify.",
    code: "class Calculator {\n\t// Overloaded add methods\n\tint add(int a, int b) {\n\t\treturn a + b;\n\t}\n\n\tint add(int a, int b, int c) {\n\t\treturn a + b + c;\n\t}\n\n\tdouble add(double a, double b) {\n\t\treturn a + b;\n\t}\n}\n\nCalculator calc = new Calculator();\nSystem.out.println(calc.add(2, 3));       // 5\nSystem.out.println(calc.add(2, 3, 4));    // 9\nSystem.out.println(calc.add(2.5, 3.5));   // 6.0"
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is encapsulation in Java? Why is it important?",
    answer: "**Encapsulation** is the practice of **bundling data** (variables) and **methods** that operate on that data into a single class, and then **restricting direct access** to the data using **private** access modifiers. External code accesses the data only through **public getter and setter** methods. This is also called **data hiding**. The benefit is **control** — in the setter, you can add **validation logic** (e.g., age can't be negative). It also provides **flexibility** — you can change internal implementation without breaking external code. Encapsulation makes your code **maintainable** and **secure** because no one can set invalid values directly.",
    realWorld: "Encapsulation is like an ATM — you can't directly access the vault (private data). You use buttons and screens (getters/setters) that have built-in rules and security checks."
  },
  {
    topic: "oop",
    level: "Basic",
    type: "Theory",
    question: "What is the 'super' keyword in Java? How is it different from 'this'?",
    answer: "The **super** keyword refers to the **parent class** (superclass) object. It's used in three main ways: **super.variable** to access a parent's field hidden by the child, **super.method()** to call a parent's method that the child has overridden, and **super()** to call the parent's constructor from the child's constructor. The call to **super()** must be the **first statement** in the child constructor. If you don't write it explicitly, Java adds **super()** automatically. The difference from **this**: **this** refers to the current object, while **super** refers to the parent class part of the current object.",
    realWorld: "If 'this' means 'my own stuff,' then 'super' means 'my parent's stuff.' It's like saying 'I'll use my dad's car (super.car) instead of my car (this.car).'"
  },

  // OOP - Medium (12)
  {
    topic: "oop",
    level: "Medium",
    type: "Coding",
    question: "Write a Java example demonstrating method overriding. What are the key rules?",
    answer: "**Method overriding** is when a child class provides its **own implementation** of a method already defined in the parent class. Rules: the method must have the **same name, same parameters, and same or covariant return type**. The access modifier in the child must be **same or less restrictive** (protected → public is OK, but public → private is NOT). You **cannot override** static, final, or private methods. The overridden method is resolved at **runtime** based on the actual object type, which is called **runtime polymorphism** or **dynamic dispatch**. Use the **@Override** annotation to let the compiler verify the override is correct.",
    realWorld: "It's like a family recipe — your grandmother makes biryani one way (parent method), but you override it with your own twist while keeping the same dish name.",
    code: "class Animal {\n\tvoid sound() {\n\t\tSystem.out.println(\"Some generic sound\");\n\t}\n}\n\nclass Dog extends Animal {\n\t@Override\n\tvoid sound() {\n\t\tSystem.out.println(\"Bark!\");\n\t}\n}\n\nclass Cat extends Animal {\n\t@Override\n\tvoid sound() {\n\t\tSystem.out.println(\"Meow!\");\n\t}\n}\n\nAnimal a = new Dog(); // Upcasting\na.sound(); // Bark! (runtime polymorphism)\na = new Cat();\na.sound(); // Meow!"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Coding",
    question: "Write code demonstrating constructor chaining using this() and super().",
    answer: "**Constructor chaining** is when one constructor calls another constructor in the **same class** using **this()** or in the **parent class** using **super()**. This avoids **duplicating initialization code**. The call to this() or super() must be the **first statement** in the constructor, so you **cannot use both** in the same constructor. The chain always ends at the **topmost parent** class constructor (Object class). This pattern follows the **DRY principle** — you write core initialization logic once and reuse it. In the chain, the most-parameterized constructor usually does the actual work, and others delegate to it with default values.",
    realWorld: "It's like a relay race — each runner (constructor) passes the baton to the next one, and the last runner finishes the job. No one runs the whole race alone.",
    code: "class Person {\n\tString name;\n\tint age;\n\n\tPerson() {\n\t\tthis(\"Unknown\", 0); // chains to parameterized\n\t}\n\n\tPerson(String name, int age) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t}\n}\n\nclass Student extends Person {\n\tString course;\n\n\tStudent() {\n\t\tthis(\"Unknown\", 0, \"Undeclared\");\n\t}\n\n\tStudent(String name, int age, String course) {\n\t\tsuper(name, age); // chains to parent\n\t\tthis.course = course;\n\t}\n}\n\nStudent s = new Student(); // calls Student() -> Student(3 args) -> Person(2 args)"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Coding",
    question: "Write a copy constructor in Java. How is it different from clone()?",
    answer: "A **copy constructor** takes an object of the **same class** as a parameter and creates a **new object** with the same values. Unlike **clone()**, which requires implementing **Cloneable** interface and handling CloneNotSupportedException, a copy constructor is simpler and more **readable**. It also gives you full control over **deep vs shallow copy**. With clone(), you get a shallow copy by default and must override for deep copy. The copy constructor approach is recommended by **Joshua Bloch** in Effective Java. For deep copying, you manually create new objects for reference-type fields inside the copy constructor instead of just copying references.",
    realWorld: "A copy constructor is like photocopying a document — you get an exact duplicate that you can modify without affecting the original.",
    code: "class Address {\n\tString city;\n\tAddress(String city) { this.city = city; }\n\t// Copy constructor for deep copy\n\tAddress(Address other) { this.city = other.city; }\n}\n\nclass Person {\n\tString name;\n\tAddress address;\n\n\tPerson(String name, Address address) {\n\t\tthis.name = name;\n\t\tthis.address = address;\n\t}\n\n\t// Copy constructor (deep copy)\n\tPerson(Person other) {\n\t\tthis.name = other.name;\n\t\tthis.address = new Address(other.address); // deep copy\n\t}\n}\n\nPerson p1 = new Person(\"Alice\", new Address(\"NYC\"));\nPerson p2 = new Person(p1); // deep copy\np2.address.city = \"LA\";\nSystem.out.println(p1.address.city); // still NYC"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Theory",
    question: "Explain all 6 uses of the 'this' keyword in Java.",
    answer: "The **this** keyword has 6 uses. First, **this.variable** — to distinguish instance variables from parameters with the same name. Second, **this.method()** — to call another method of the current object (optional but explicit). Third, **this()** — to call another constructor in the same class (constructor chaining). Fourth, **passing this as argument** — to pass the current object to another method, like `display(this)`. Fifth, **returning this** — to return the current object from a method, enabling **method chaining** like `builder.setName(\"A\").setAge(20)`. Sixth, **this as constructor argument** — to pass current object while creating other objects. Remember, **this** cannot be used in **static** context.",
    realWorld: "Think of 'this' as your ID badge at work — it identifies you (current object) in different situations: signing documents (variable), delegating tasks (method), or introducing yourself to others (passing as argument)."
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Coding",
    question: "Demonstrate the difference between static and instance variables with a static block example.",
    answer: "**Static variables** belong to the class and are **shared** across all objects — there's only one copy. **Instance variables** belong to each object — every object gets its own copy. A **static block** runs **once** when the class is loaded, before any object is created or any static method is called. It's used for **complex static initialization** that can't be done in a single line. Multiple static blocks execute in **order of appearance**. The key difference: if you change a static variable through any object, the change is visible to all objects. But changing an instance variable in one object doesn't affect others.",
    realWorld: "A static variable is like the school's name — same for all students. An instance variable is like each student's roll number — unique to each student.",
    code: "class Counter {\n\tstatic int totalCount; // shared by all\n\tint myId;             // unique per object\n\n\tstatic {\n\t\ttotalCount = 0;\n\t\tSystem.out.println(\"Static block executed!\");\n\t}\n\n\tCounter() {\n\t\ttotalCount++;\n\t\tthis.myId = totalCount;\n\t}\n}\n\nCounter c1 = new Counter(); // Static block executed!\nCounter c2 = new Counter();\nCounter c3 = new Counter();\n\nSystem.out.println(Counter.totalCount); // 3\nSystem.out.println(c1.myId); // 1\nSystem.out.println(c2.myId); // 2"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Theory",
    question: "Why does Java not support multiple inheritance with classes? What is the Diamond Problem?",
    answer: "The **Diamond Problem** occurs when a class inherits from **two classes** that have the same method. If class B and C both extend A and override method `display()`, and class D extends both B and C — Java wouldn't know whether to call B's or C's `display()`. This creates **ambiguity**. Java avoids this complexity by allowing only **single inheritance** with classes. However, Java supports multiple inheritance through **interfaces**. Since Java 8, interfaces can have **default methods**, which reintroduced a mild form of this problem — but Java solves it by requiring the implementing class to **explicitly override** the conflicting method.",
    realWorld: "It's like having two bosses giving you conflicting instructions — 'Print report in PDF' vs 'Print in Word.' Without a clear rule, you're stuck. Java avoids this confusion entirely."
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Coding",
    question: "Write code to demonstrate multilevel inheritance in Java.",
    answer: "In **multilevel inheritance**, a class extends another class which itself extends another class, forming a **chain**: A → B → C. Class C inherits from both B and A. Each class in the chain can **add new features** and **override** parent methods. The constructor chain runs from **top to bottom** — A's constructor runs first, then B's, then C's. This is because Java automatically calls **super()** as the first statement if you don't specify it. The child class has access to all **non-private** members of its entire ancestor chain. This pattern models real-world **specialization** hierarchies.",
    realWorld: "It's like a family lineage: Grandparent (LivingBeing) → Parent (Animal) → Child (Dog). A dog inherits traits from both animal and living being.",
    code: "class LivingBeing {\n\tvoid breathe() {\n\t\tSystem.out.println(\"Breathing...\");\n\t}\n}\n\nclass Animal extends LivingBeing {\n\tvoid eat() {\n\t\tSystem.out.println(\"Eating...\");\n\t}\n}\n\nclass Dog extends Animal {\n\tvoid bark() {\n\t\tSystem.out.println(\"Barking...\");\n\t}\n}\n\nDog d = new Dog();\nd.breathe(); // from LivingBeing\nd.eat();     // from Animal\nd.bark();    // from Dog"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Theory",
    question: "What are the rules of method overriding? What is a covariant return type?",
    answer: "Method overriding rules: **same method name** and **same parameters** as the parent. The return type must be the **same or a subtype** of the parent's return type — this is called **covariant return type** (introduced in Java 5). Access modifier must be **same or less restrictive** (e.g., protected in parent can become public in child, but not private). The child method **cannot throw broader checked exceptions** than the parent. You **cannot override** final, static, or private methods. Static methods with same signature in child class is called **method hiding**, not overriding. Always use **@Override** annotation to catch mistakes at compile time.",
    realWorld: "Covariant return is like a pizza shop franchise — the parent says 'return Food' but the child branch can return 'Pizza' (a specific type of Food), which is more specific but still valid.",
    code: "class Animal {\n\tAnimal create() {\n\t\treturn new Animal();\n\t}\n}\n\nclass Dog extends Animal {\n\t@Override\n\tDog create() { // Covariant return type (Dog is subtype of Animal)\n\t\treturn new Dog();\n\t}\n}"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between compile-time and runtime polymorphism?",
    answer: "**Compile-time polymorphism** (static binding) is achieved through **method overloading**. The compiler decides which method to call based on the **method signature** (number/type of arguments) at compile time. **Runtime polymorphism** (dynamic binding) is achieved through **method overriding**. The JVM decides which method to call at runtime based on the **actual object type**, not the reference type. For example, if `Animal a = new Dog()`, calling `a.sound()` invokes Dog's version at runtime. Runtime polymorphism requires **inheritance** and **upcasting**. The key difference: overloading is about **same name, different parameters** in one class; overriding is about **same signature** in parent-child classes.",
    realWorld: "Compile-time polymorphism is like choosing a tool before starting work (you decide upfront). Runtime polymorphism is like a universal remote — same button (method call), but behavior depends on which device (object) is currently active."
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Coding",
    question: "Write a class demonstrating encapsulation with validation in setter methods.",
    answer: "**Encapsulation** makes fields **private** and provides **public getters and setters**. The real power is adding **validation logic** inside setters — this way, no one can set invalid data. For example, age can't be negative, salary can't be below minimum wage. The getter can also add logic, like formatting a phone number before returning it. This is why direct field access (`obj.age = -5`) is dangerous — there's no validation. With encapsulation, the **internal representation** can change without affecting external code. For example, you could change from storing temperature in Celsius to Fahrenheit internally while keeping the same getter/setter interface.",
    realWorld: "It's like a bank account — you can't directly edit your balance. You go through deposit/withdraw methods that check if the transaction is valid before making changes.",
    code: "class BankAccount {\n\tprivate String owner;\n\tprivate double balance;\n\n\tpublic BankAccount(String owner, double balance) {\n\t\tthis.owner = owner;\n\t\tsetBalance(balance);\n\t}\n\n\tpublic double getBalance() {\n\t\treturn balance;\n\t}\n\n\tpublic void setBalance(double balance) {\n\t\tif (balance < 0) {\n\t\t\tthrow new IllegalArgumentException(\"Balance cannot be negative!\");\n\t\t}\n\t\tthis.balance = balance;\n\t}\n\n\tpublic void deposit(double amount) {\n\t\tif (amount > 0) this.balance += amount;\n\t}\n}\n\nBankAccount acc = new BankAccount(\"Alice\", 1000);\nacc.deposit(500);\nSystem.out.println(acc.getBalance()); // 1500\n// acc.setBalance(-100); // throws exception!"
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between an abstract class and an interface in Java?",
    answer: "An **abstract class** can have both **abstract methods** (no body) and **concrete methods** (with body), plus instance variables and constructors. An **interface** (pre-Java 8) had only **abstract methods** and **constants**. Since Java 8, interfaces can have **default** and **static** methods. Key differences: a class can implement **multiple interfaces** but extend only **one abstract class**. Abstract classes can have **any access modifier** for fields; interfaces have only **public static final** fields. Use abstract class when classes share **common code** and state. Use interface to define a **contract** that unrelated classes can implement. Abstract classes model **is-a** with shared behavior; interfaces model **can-do** capabilities.",
    realWorld: "An abstract class is like a partially built house — some rooms are finished (concrete methods), some are just blueprints (abstract). An interface is like a building code — it says what features the house MUST have, but not how to build them."
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Scenario",
    question: "You're designing a payment system that supports CreditCard, DebitCard, and UPI. Should you use an abstract class or an interface for the base payment type? Why?",
    answer: "Use an **interface** called `Payable` with a method like `processPayment(double amount)`. Here's why: CreditCard, DebitCard, and UPI are fundamentally **different technologies** with different implementations — they don't share common code or state. An interface defines a **contract** that each must fulfill. If later you add PayPal or crypto, they just implement the same interface. However, if CreditCard and DebitCard share common validation logic (like card number verification), you could add an **abstract class** `CardPayment` between the interface and those two classes. This gives you the **best of both** — interface for the contract, abstract class for shared code.",
    realWorld: "It's like a plug standard (interface) — Indian, US, and UK plugs all deliver electricity but work differently. The standard says 'must deliver power' without dictating how the plug is built."
  },
  {
    topic: "oop",
    level: "Medium",
    type: "Scenario",
    question: "A developer on your team creates all utility methods as instance methods instead of static. What would you advise them and why?",
    answer: "I'd advise them to make utility methods **static** because utility methods like `calculateTax()` or `formatDate()` typically **don't depend on object state** — they take input, process it, and return output. Making them static means users don't need to create an **unnecessary object** just to call the method, saving **memory** and making code cleaner. It also clearly communicates **intent** — a static method signals that it doesn't modify or depend on instance state. I'd point to Java's own design: **Math.sqrt()**, **Collections.sort()**, **Arrays.asList()** are all static. The class should have a **private constructor** to prevent instantiation.",
    realWorld: "Making a utility method non-static is like requiring someone to buy a whole calculator just to use the addition function once. Static methods are like a shared calculator everyone can use without buying one."
  },

  // OOP - Advanced (8)
  {
    topic: "oop",
    level: "Advanced",
    type: "Coding",
    question: "Write code to demonstrate upcasting and downcasting in Java. When does ClassCastException occur?",
    answer: "**Upcasting** is casting a child object to a parent reference — it's **implicit** and always safe: `Animal a = new Dog()`. The reference type limits accessible methods to parent's methods. **Downcasting** is casting a parent reference back to a child type — it's **explicit** and risky: `Dog d = (Dog) a`. This works only if the actual object is a Dog. If the actual object is a Cat but you downcast to Dog, you get **ClassCastException** at runtime. Always check with **instanceof** before downcasting. Since Java 16, you can use **pattern matching**: `if (a instanceof Dog d)` which checks and casts in one step.",
    realWorld: "Upcasting is like calling a Dog just an 'Animal' — you lose access to dog-specific tricks. Downcasting is like recognizing that the Animal is actually a Dog and asking it to fetch.",
    code: "class Animal {\n\tvoid eat() { System.out.println(\"Eating\"); }\n}\nclass Dog extends Animal {\n\tvoid bark() { System.out.println(\"Barking\"); }\n}\n\n// Upcasting (implicit, always safe)\nAnimal a = new Dog();\na.eat();    // works\n// a.bark(); // ERROR - not visible through Animal reference\n\n// Downcasting (explicit, risky)\nif (a instanceof Dog) {\n\tDog d = (Dog) a; // safe - actual object IS a Dog\n\td.bark(); // works!\n}\n\n// Java 16+ pattern matching\nif (a instanceof Dog d) {\n\td.bark(); // check + cast in one step\n}"
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Coding",
    question: "Write a functional interface and use it with a lambda expression. What is a marker interface?",
    answer: "A **functional interface** has exactly **one abstract method** and is annotated with **@FunctionalInterface**. It can have multiple default or static methods. It enables **lambda expressions** — a concise way to implement the interface without writing a full class. Examples in Java: **Runnable**, **Comparator**, **Predicate**. A **marker interface** has **zero methods** — it's an empty interface used to **signal metadata** to the JVM or framework. Examples: **Serializable** (object can be serialized), **Cloneable** (object can be cloned). In modern Java, marker interfaces are often replaced by **annotations** like @Entity, but the concept remains important.",
    realWorld: "A functional interface is like a vending machine with one button — you define one action. A marker interface is like a 'Fragile' sticker on a package — no instructions, just a signal to handle it differently.",
    code: "@FunctionalInterface\ninterface MathOperation {\n\tint operate(int a, int b); // single abstract method\n\n\t// default methods are OK\n\tdefault void log() {\n\t\tSystem.out.println(\"Operation performed\");\n\t}\n}\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\t// Lambda expressions\n\t\tMathOperation add = (a, b) -> a + b;\n\t\tMathOperation multiply = (a, b) -> a * b;\n\n\t\tSystem.out.println(add.operate(5, 3));      // 8\n\t\tSystem.out.println(multiply.operate(5, 3)); // 15\n\t}\n}\n\n// Marker interface example\ninterface Deletable {} // marker - no methods\nclass TempFile implements Deletable { }"
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Theory",
    question: "What are default methods in interfaces? Why were they introduced in Java 8?",
    answer: "**Default methods** are methods in interfaces that have a **body** (implementation), declared with the **default** keyword. They were introduced in Java 8 to support **backward compatibility** when evolving interfaces. Before Java 8, adding a new method to an interface would **break all implementing classes**. With default methods, you can add new methods with a default implementation, and existing classes don't need to change. A key example: the **forEach()** method was added to the **Iterable** interface as a default method without breaking millions of existing classes. If a class implements two interfaces with the same default method, it **must override** it to resolve the conflict.",
    realWorld: "It's like a software update that adds a new feature with a default setting — existing users aren't forced to configure anything, but new users can customize if they want."
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Theory",
    question: "What is the difference between Association, Aggregation, and Composition? Explain with examples.",
    answer: "All three describe **relationships** between classes. **Association** is a general \"uses\" relationship — Teacher and Student are associated but independent. **Aggregation** is a \"has-a\" relationship where the child can **exist independently** — a Department has Professors, but Professors exist without the Department. It's a **weak ownership**. **Composition** is a **strong \"has-a\"** relationship where the child **cannot exist** without the parent — a House has Rooms, and if the House is destroyed, Rooms are too. In code, aggregation passes objects via **constructor/setter**, while composition **creates objects inside** the class. Composition implies the parent **controls the lifecycle** of the child.",
    realWorld: "Association: a driver uses a car. Aggregation: a university has professors (they can work elsewhere). Composition: a human has a heart (heart can't exist independently of the body)."
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Scenario",
    question: "Design a University system showing Association, Aggregation, and Composition relationships between University, Department, Professor, and Course.",
    answer: "**University → Department** is **Composition** — departments can't exist without the university. If university shuts down, departments are gone. University creates and manages departments internally. **Department → Professor** is **Aggregation** — a professor belongs to a department but can exist independently (move to another university). Professors are passed in, not created by the department. **Professor → Course** is **Association** — a professor teaches courses, but neither owns the other. Both exist independently and the relationship can change each semester. In code, composition means the University constructor creates Department objects. Aggregation means Department receives Professor references via methods.",
    realWorld: "It's like a company: the company 'composes' its departments (they die with the company), 'aggregates' employees (they can leave and join another company), and is 'associated' with clients (independent relationship).",
    code: "// Composition: University owns Departments\nclass University {\n\tprivate List<Department> departments = new ArrayList<>();\n\tUniversity() {\n\t\tdepartments.add(new Department(\"CS\")); // created inside\n\t\tdepartments.add(new Department(\"Math\"));\n\t}\n}\n\n// Aggregation: Department has Professors (passed in)\nclass Department {\n\tprivate String name;\n\tprivate List<Professor> professors = new ArrayList<>();\n\tDepartment(String name) { this.name = name; }\n\tvoid addProfessor(Professor p) { professors.add(p); }\n}\n\n// Association: Professor teaches Courses\nclass Professor {\n\tprivate String name;\n\tprivate List<Course> courses; // just a reference\n}\n\nclass Course {\n\tprivate String title;\n}"
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Scenario",
    question: "A class in your codebase has methods for user authentication, sending emails, generating reports, and database queries. Which SOLID principle is violated and how would you fix it?",
    answer: "This violates the **Single Responsibility Principle (SRP)** — a class should have only **one reason to change**. This class has **four responsibilities**, meaning changes in email logic could accidentally break authentication code. Fix: split into **four focused classes** — `AuthenticationService` for login/logout, `EmailService` for sending emails, `ReportGenerator` for reports, and `DatabaseRepository` for queries. Each class now has **one job** and one reason to change. This improves **testability** (test each in isolation), **maintainability** (changes are localized), and **reusability** (use EmailService anywhere). Use **dependency injection** to connect them — the main controller receives these services through its constructor.",
    realWorld: "It's like a restaurant where one person is the chef, waiter, cashier, and cleaner. If they get sick, everything stops. Better to have separate people for each role — that's SRP."
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Scenario",
    question: "A developer changes a parent class method, and suddenly multiple child classes break. Which SOLID principle was violated and how would you prevent this?",
    answer: "This violates the **Liskov Substitution Principle (LSP)** — child classes should be **substitutable** for their parent without breaking functionality. If changing the parent breaks children, the inheritance hierarchy is **fragile**. Prevention strategies: First, use the **@Override** annotation so the compiler catches signature mismatches. Second, follow the **Open/Closed Principle (OCP)** — classes should be open for **extension** but closed for **modification**. Instead of modifying the parent method, **extend** behavior using new methods or design patterns like **Template Method** or **Strategy**. Third, prefer **composition over inheritance** — child classes depend on the parent's interface, not its implementation details.",
    realWorld: "It's like changing the rules of a board game after people have learned it — everyone's strategy breaks. Good design means new rules are added as expansions, not by rewriting the rulebook."
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Coding",
    question: "Write code to demonstrate the use of super keyword for accessing parent constructor, method, and variable.",
    answer: "The **super** keyword works in three ways. **super()** calls the parent's constructor — it must be the **first line** in the child's constructor. **super.method()** calls the parent's version of an overridden method — useful when you want to **extend** parent behavior rather than completely replacing it. **super.variable** accesses a parent's field that is **hidden** by a field with the same name in the child. Note that **super** cannot be used in a **static** context. Also, you can chain super calls: Child → Parent → Grandparent, but you **cannot** skip levels — `super.super.method()` is not allowed in Java.",
    realWorld: "Using 'super' is like calling your manager for decisions your role doesn't cover — you handle what you can, and escalate the rest to the parent level.",
    code: "class Vehicle {\n\tString type = \"Vehicle\";\n\n\tVehicle(String type) {\n\t\tSystem.out.println(type + \" Vehicle created\");\n\t}\n\n\tvoid start() {\n\t\tSystem.out.println(\"Vehicle starting...\");\n\t}\n}\n\nclass Car extends Vehicle {\n\tString type = \"Car\";\n\n\tCar() {\n\t\tsuper(\"Sedan\"); // 1. super() - calls parent constructor\n\t}\n\n\t@Override\n\tvoid start() {\n\t\tsuper.start(); // 2. super.method() - calls parent method\n\t\tSystem.out.println(\"Car engine roaring!\");\n\t}\n\n\tvoid showTypes() {\n\t\tSystem.out.println(super.type); // 3. super.variable - \"Vehicle\"\n\t\tSystem.out.println(this.type);  // \"Car\"\n\t}\n}\n\nCar c = new Car(); // prints: Sedan Vehicle created\nc.start();         // prints: Vehicle starting... Car engine roaring!\nc.showTypes();     // prints: Vehicle \\n Car"
  },
  {
    topic: "oop",
    level: "Advanced",
    type: "Coding",
    question: "Write an abstract class with both abstract and concrete methods. Show how a child class uses it.",
    answer: "An **abstract class** is declared with the **abstract** keyword and **cannot be instantiated**. It can have **abstract methods** (declared without a body — child classes MUST implement them) and **concrete methods** (with a body — child classes inherit them as-is or override them). It can also have **constructors**, **instance variables**, and **static methods**. This makes abstract classes ideal for **partial implementation** — you write the common logic once and force children to implement the specific parts. This pattern is the foundation of the **Template Method** design pattern where the abstract class defines the skeleton of an algorithm.",
    realWorld: "An abstract class is like a recipe template — it has some steps fully written (preheat oven) and leaves blanks for you to fill in (choose your toppings). You can't cook from the template directly — you must complete it first.",
    code: "abstract class Shape {\n\tString color;\n\n\tShape(String color) {\n\t\tthis.color = color;\n\t}\n\n\t// Abstract method - child MUST implement\n\tabstract double area();\n\n\t// Concrete method - child inherits as-is\n\tvoid displayInfo() {\n\t\tSystem.out.println(color + \" shape, Area: \" + area());\n\t}\n}\n\nclass Circle extends Shape {\n\tdouble radius;\n\n\tCircle(String color, double radius) {\n\t\tsuper(color);\n\t\tthis.radius = radius;\n\t}\n\n\t@Override\n\tdouble area() {\n\t\treturn Math.PI * radius * radius;\n\t}\n}\n\n// Shape s = new Shape(\"Red\"); // ERROR - cannot instantiate\nCircle c = new Circle(\"Red\", 5);\nc.displayInfo(); // Red shape, Area: 78.54"
  }
];
