const DATA_PART_6 = [
  // ==================== MULTITHREADING (15 questions) ====================

  // 1 - Basic / Theory
  {
    topic: "multithreading",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between extending the Thread class and implementing the Runnable interface?",
    answer: "Both approaches let you create threads, but they differ in flexibility. When you **extend Thread**, your class cannot extend any other class because Java allows only **single inheritance**. When you **implement Runnable**, you just implement one method — **run()** — and your class is still free to extend another class. Runnable also promotes **separation of concerns**: the task logic is separate from the thread mechanism. In practice, **Runnable is preferred** because it is more flexible and works well with the **Executor framework**. Thread class is mainly used for simple, quick demos.",
    realWorld: "Runnable is like hiring a worker (thread) and giving them a task list (Runnable). Extending Thread is like the worker being the task — less flexible if you need them to do other things too.",
    code: "// Using Runnable (preferred)\nclass MyTask implements Runnable {\n\t@Override\n\tpublic void run() {\n\t\tSystem.out.println(\"Task running: \" + Thread.currentThread().getName());\n\t}\n}\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tThread t = new Thread(new MyTask());\n\t\tt.start();\n\t}\n}"
  },

  // 2 - Basic / Coding
  {
    topic: "multithreading",
    level: "Basic",
    type: "Coding",
    question: "How do you create and start a thread using the Thread class? Write a simple example.",
    answer: "You create a thread by **extending the Thread class** and overriding the **run()** method. Then you create an object of your class and call **start()** — not run(). Calling **start()** creates a new thread in the JVM and internally calls run() in that new thread. If you call **run() directly**, it executes in the current thread like a normal method — no new thread is created. The **start()** method moves the thread from **NEW** state to **RUNNABLE** state, and the thread scheduler picks it up from there.",
    realWorld: "Calling start() is like pressing the ignition button of a car — it actually starts the engine. Calling run() directly is like just reading the car manual without starting anything.",
    code: "class MyThread extends Thread {\n\t@Override\n\tpublic void run() {\n\t\tfor (int i = 1; i <= 5; i++) {\n\t\t\tSystem.out.println(getName() + \" - Count: \" + i);\n\t\t}\n\t}\n}\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tMyThread t1 = new MyThread();\n\t\tMyThread t2 = new MyThread();\n\t\tt1.start(); // New thread created\n\t\tt2.start(); // Another new thread\n\t}\n}"
  },

  // 3 - Basic / Theory
  {
    topic: "multithreading",
    level: "Basic",
    type: "Theory",
    question: "Explain the complete lifecycle of a thread in Java.",
    answer: "A thread goes through several **states** during its life. **NEW** — thread object is created but start() is not called yet. **RUNNABLE** — after calling start(), the thread is ready to run and waiting for CPU time. **RUNNING** — the thread scheduler picks the thread and it is actively executing. **BLOCKED/WAITING** — the thread is paused, either waiting for a lock (blocked) or waiting for a signal like notify() (waiting). **TIMED_WAITING** — waiting for a specific time, like during sleep(). **TERMINATED** — the run() method finishes and the thread is dead. A terminated thread **cannot be restarted**.",
    realWorld: "Think of a thread like a restaurant order: NEW (order placed), RUNNABLE (in the kitchen queue), RUNNING (chef cooking it), WAITING (paused for an ingredient), TERMINATED (served to the customer)."
  },

  // 4 - Basic / Coding
  {
    topic: "multithreading",
    level: "Basic",
    type: "Coding",
    question: "How do sleep(), join(), and yield() work in Java threads? Show an example of join().",
    answer: "**sleep(ms)** pauses the current thread for a given number of milliseconds — it does not release the lock. **join()** makes the current thread wait until the joined thread finishes execution — useful when you need results from another thread before continuing. **yield()** is a hint to the scheduler that the current thread is willing to give up CPU time, but the scheduler may ignore it. Among these, **join() is most commonly used** in real projects to ensure thread completion order. sleep() is often used for simulated delays in testing.",
    realWorld: "join() is like waiting for your friend to finish getting ready before you both leave the house together.",
    code: "public class Main {\n\tpublic static void main(String[] args) throws InterruptedException {\n\t\tThread t1 = new Thread(() -> {\n\t\t\tfor (int i = 1; i <= 3; i++) {\n\t\t\t\tSystem.out.println(\"Thread-1: \" + i);\n\t\t\t\ttry { Thread.sleep(500); } catch (InterruptedException e) { }\n\t\t\t}\n\t\t});\n\n\t\tt1.start();\n\t\tt1.join(); // Main waits for t1 to finish\n\t\tSystem.out.println(\"Main thread continues after t1 is done.\");\n\t}\n}"
  },

  // 5 - Basic / Theory
  {
    topic: "multithreading",
    level: "Basic",
    type: "Theory",
    question: "What is thread priority in Java and how does it work?",
    answer: "Every thread in Java has a **priority** ranging from **1 (MIN_PRIORITY)** to **10 (MAX_PRIORITY)**, with **5 (NORM_PRIORITY)** as the default. You set it using **setPriority()** and check it with **getPriority()**. Higher priority threads get **preference** from the thread scheduler, but it is only a **suggestion** — the actual behavior depends on the **operating system's scheduler**. So a high-priority thread is not guaranteed to run first. Priority is useful for hinting which tasks are more important, but you should **never rely on it** for correctness of your program.",
    realWorld: "Thread priority is like a VIP pass at a concert — VIPs usually get in faster, but it is not guaranteed if the venue is packed."
  },

  // 6 - Medium / Theory
  {
    topic: "multithreading",
    level: "Medium",
    type: "Theory",
    question: "What is synchronization in Java? Explain synchronized methods and synchronized blocks.",
    answer: "**Synchronization** ensures that only **one thread at a time** can access a shared resource, preventing **race conditions**. A **synchronized method** locks the entire method on the object's monitor — simple but may lock more than needed. A **synchronized block** lets you lock only a specific section of code and you can choose which object to lock on — more **fine-grained** and better for performance. Always prefer synchronized blocks when only a small part of the method needs protection. Over-synchronization can lead to **performance issues** and potential **deadlocks**.",
    realWorld: "Synchronization is like a bathroom with a lock — only one person can use it at a time. A synchronized block is like locking just the shower area, not the entire bathroom.",
    code: "class Counter {\n\tprivate int count = 0;\n\n\t// Synchronized method - locks entire method\n\tpublic synchronized void incrementSync() {\n\t\tcount++;\n\t}\n\n\t// Synchronized block - locks only critical section\n\tpublic void incrementBlock() {\n\t\tsynchronized (this) {\n\t\t\tcount++;\n\t\t}\n\t}\n\n\tpublic int getCount() { return count; }\n}"
  },

  // 7 - Medium / Coding
  {
    topic: "multithreading",
    level: "Medium",
    type: "Coding",
    question: "Write a program that demonstrates a race condition and then fix it using synchronization.",
    answer: "A **race condition** happens when multiple threads access shared data simultaneously and the result depends on **thread scheduling order**. Without synchronization, threads can read and write the same variable at the same time, causing **incorrect results**. The fix is to use the **synchronized** keyword so only one thread modifies the shared variable at a time. In the example below, without synchronized, the final count might be less than 2000. With synchronized, it always gives the correct result. This is a classic interview question to demonstrate why **thread safety** matters.",
    realWorld: "Two people editing the same Google Doc paragraph at the exact same time — without coordination, one person's changes overwrite the other's.",
    code: "class Counter {\n\tprivate int count = 0;\n\n\tpublic synchronized void increment() {\n\t\tcount++;\n\t}\n\n\tpublic int getCount() { return count; }\n}\n\npublic class Main {\n\tpublic static void main(String[] args) throws InterruptedException {\n\t\tCounter counter = new Counter();\n\n\t\tThread t1 = new Thread(() -> {\n\t\t\tfor (int i = 0; i < 1000; i++) counter.increment();\n\t\t});\n\t\tThread t2 = new Thread(() -> {\n\t\t\tfor (int i = 0; i < 1000; i++) counter.increment();\n\t\t});\n\n\t\tt1.start(); t2.start();\n\t\tt1.join(); t2.join();\n\n\t\tSystem.out.println(\"Count: \" + counter.getCount()); // Always 2000\n\t}\n}"
  },

  // 8 - Medium / Scenario
  {
    topic: "multithreading",
    level: "Medium",
    type: "Scenario",
    question: "What is a deadlock? How can it happen and how do you avoid it?",
    answer: "A **deadlock** occurs when two or more threads are **waiting for each other** to release locks, and none of them can proceed — the program freezes. It happens when Thread-A holds Lock-1 and waits for Lock-2, while Thread-B holds Lock-2 and waits for Lock-1. To **avoid deadlocks**: always acquire locks in the **same order** across all threads, use **tryLock()** with a timeout from the Lock interface, avoid holding multiple locks, and keep synchronized sections **as short as possible**. You can also use tools like **jstack** or **VisualVM** to detect deadlocks in running applications.",
    realWorld: "Deadlock is like two people in a narrow hallway — each waiting for the other to step aside, so neither can pass."
  },

  // 9 - Medium / Coding
  {
    topic: "multithreading",
    level: "Medium",
    type: "Coding",
    question: "Explain inter-thread communication using wait(), notify(), and notifyAll() with an example.",
    answer: "**wait()** makes a thread release the lock and go to the **waiting state** until another thread calls **notify()** or **notifyAll()** on the same object. **notify()** wakes up one waiting thread, while **notifyAll()** wakes up all waiting threads. These methods must be called from inside a **synchronized** block or method — otherwise you get an **IllegalMonitorStateException**. This mechanism is used in the classic **Producer-Consumer** pattern where the producer adds data and notifies the consumer, and the consumer waits when no data is available.",
    realWorld: "It is like a bakery — the customer (consumer) waits when bread is not ready, and the baker (producer) rings a bell (notify) when fresh bread comes out.",
    code: "class SharedBuffer {\n\tprivate int data;\n\tprivate boolean hasData = false;\n\n\tpublic synchronized void produce(int value) throws InterruptedException {\n\t\twhile (hasData) wait();\n\t\tdata = value;\n\t\thasData = true;\n\t\tSystem.out.println(\"Produced: \" + value);\n\t\tnotify();\n\t}\n\n\tpublic synchronized int consume() throws InterruptedException {\n\t\twhile (!hasData) wait();\n\t\thasData = false;\n\t\tSystem.out.println(\"Consumed: \" + data);\n\t\tnotify();\n\t\treturn data;\n\t}\n}"
  },

  // 10 - Medium / Theory
  {
    topic: "multithreading",
    level: "Medium",
    type: "Theory",
    question: "What is the volatile keyword in Java and when should you use it?",
    answer: "The **volatile** keyword tells the JVM that a variable's value may be changed by **multiple threads**, so it should always be read from **main memory** instead of a thread's local **CPU cache**. Without volatile, one thread might change a variable but other threads still see the **old cached value**. However, volatile only guarantees **visibility** — it does **not** guarantee **atomicity**. So if two threads increment a volatile int, you can still get wrong results. Use volatile for simple **flags** like a boolean that signals a thread to stop. For compound operations, use **synchronized** or **AtomicInteger**.",
    realWorld: "Volatile is like a shared whiteboard in an office — everyone reads the latest value from the board, not from their personal notes."
  },

  // 11 - Medium / Scenario
  {
    topic: "multithreading",
    level: "Medium",
    type: "Scenario",
    question: "What is thread safety and how do you make a class thread-safe?",
    answer: "A class is **thread-safe** if it behaves correctly when multiple threads access it simultaneously without any external synchronization. To make a class thread-safe, you can: use **synchronized** methods or blocks to protect shared data, use **volatile** for simple flags, use **atomic classes** like AtomicInteger for single-variable operations, use **immutable objects** (final fields, no setters), or use **thread-safe collections** like ConcurrentHashMap. The easiest approach is making objects **immutable** — if state cannot change, no synchronization is needed. Choose the approach based on your **performance requirements** and complexity.",
    realWorld: "A thread-safe class is like a bank ATM — even if 10 people use different ATMs at the same time, everyone's balance stays correct."
  },

  // 12 - Advanced / Coding
  {
    topic: "multithreading",
    level: "Advanced",
    type: "Coding",
    question: "Explain the Executor framework. Write a program using ExecutorService to run multiple tasks.",
    answer: "The **Executor framework** (java.util.concurrent) provides a higher-level way to manage threads instead of creating them manually. **ExecutorService** is the main interface — you submit tasks and the framework manages a **thread pool** internally. **Executors.newFixedThreadPool(n)** creates a pool of n reusable threads. You submit tasks using **submit()** or **execute()**, and the pool automatically assigns available threads. Always call **shutdown()** when done to release resources. This approach is better than creating new threads manually because it **reuses threads**, reduces overhead, and gives you better control over concurrency.",
    realWorld: "An ExecutorService is like a call center with 5 operators — incoming calls (tasks) are queued and assigned to the next available operator (thread).",
    code: "import java.util.concurrent.ExecutorService;\nimport java.util.concurrent.Executors;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tExecutorService pool = Executors.newFixedThreadPool(3);\n\n\t\tfor (int i = 1; i <= 5; i++) {\n\t\t\tfinal int taskId = i;\n\t\t\tpool.submit(() -> {\n\t\t\t\tSystem.out.println(\"Task \" + taskId + \" by \" + Thread.currentThread().getName());\n\t\t\t});\n\t\t}\n\n\t\tpool.shutdown(); // No new tasks, finish existing ones\n\t}\n}"
  },

  // 13 - Advanced / Coding
  {
    topic: "multithreading",
    level: "Advanced",
    type: "Coding",
    question: "What are Callable and Future in Java? How are they different from Runnable?",
    answer: "**Callable** is like Runnable but with two key differences: it can **return a result** and it can **throw checked exceptions**. When you submit a Callable to an ExecutorService, you get a **Future** object. Future represents a result that will be available **later**. You call **future.get()** to retrieve the result — this method **blocks** until the result is ready. **future.isDone()** checks if the task is finished without blocking. Callable and Future are essential for tasks where you need to **compute something in a background thread** and use the result later, like fetching data from a database or API.",
    realWorld: "Callable is like ordering food online — you get an order tracking number (Future) and can check later when it is delivered (get the result).",
    code: "import java.util.concurrent.*;\n\npublic class Main {\n\tpublic static void main(String[] args) throws Exception {\n\t\tExecutorService pool = Executors.newSingleThreadExecutor();\n\n\t\tCallable<Integer> task = () -> {\n\t\t\tThread.sleep(1000);\n\t\t\treturn 10 + 20;\n\t\t};\n\n\t\tFuture<Integer> future = pool.submit(task);\n\t\tSystem.out.println(\"Doing other work...\");\n\t\tSystem.out.println(\"Result: \" + future.get()); // Blocks until ready\n\n\t\tpool.shutdown();\n\t}\n}"
  },

  // 14 - Advanced / Scenario
  {
    topic: "multithreading",
    level: "Advanced",
    type: "Scenario",
    question: "What is a thread pool and why is it preferred over creating new threads manually?",
    answer: "A **thread pool** is a collection of pre-created, **reusable threads** managed by the Executor framework. Instead of creating a new thread for every task (which is expensive — each thread takes about **1MB of stack memory** and OS resources), you submit tasks to the pool and it assigns them to available threads. When a thread finishes a task, it goes back to the pool for the next task. Java provides several pool types: **FixedThreadPool** (fixed number), **CachedThreadPool** (grows as needed), and **ScheduledThreadPool** (for delayed/periodic tasks). Thread pools prevent **resource exhaustion** and improve **performance** in high-traffic applications.",
    realWorld: "A thread pool is like a taxi company with 10 cabs — they keep picking up and dropping off passengers all day instead of buying a new cab for each ride."
  },

  // 15 - Advanced / Scenario
  {
    topic: "multithreading",
    level: "Advanced",
    type: "Scenario",
    question: "In a banking application, two threads try to transfer money between two accounts simultaneously. How would you prevent deadlock?",
    answer: "The classic deadlock scenario: Thread-1 locks Account-A then waits for Account-B, while Thread-2 locks Account-B then waits for Account-A. The solution is to always lock accounts in a **consistent global order** — for example, always lock the account with the **lower account ID first**. This way, both threads acquire locks in the same sequence and deadlock is impossible. Another approach is using **ReentrantLock.tryLock()** with a timeout — if the lock is not available within a certain time, the thread backs off and retries. In production systems, **database-level locking** with transaction isolation is often preferred over Java-level locks.",
    realWorld: "It is like a rule at a four-way stop: cars always yield to the right. A consistent rule prevents everyone from waiting for each other forever."
  },

  // ==================== FILE HANDLING (7 questions) ====================

  // 16 - Basic / Theory
  {
    topic: "file-handling",
    level: "Basic",
    type: "Theory",
    question: "What is the File class in Java and what can you do with it?",
    answer: "The **File** class in java.io represents a **file or directory path** on the system. It does not read or write file content — it only provides **metadata and operations** on the file system. You can use it to **check if a file exists** (exists()), **create files** (createNewFile()), **create directories** (mkdir()), **delete files** (delete()), **get file size** (length()), and **list directory contents** (listFiles()). It works with both absolute and relative paths. Note that File just represents the **path** — for actual reading and writing, you need classes like FileReader, FileWriter, or BufferedReader.",
    realWorld: "The File class is like a file manager app — it shows you file names, sizes, and lets you create or delete files, but you need a separate editor app to actually read the content.",
    code: "import java.io.File;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tFile file = new File(\"test.txt\");\n\t\tSystem.out.println(\"Exists: \" + file.exists());\n\t\tSystem.out.println(\"Name: \" + file.getName());\n\t\tSystem.out.println(\"Path: \" + file.getAbsolutePath());\n\t\tSystem.out.println(\"Size: \" + file.length() + \" bytes\");\n\t}\n}"
  },

  // 17 - Basic / Coding
  {
    topic: "file-handling",
    level: "Basic",
    type: "Coding",
    question: "How do you read a text file line by line using BufferedReader? Write the code.",
    answer: "**BufferedReader** wraps around a **FileReader** and provides efficient reading by using an internal **buffer** — it reads chunks of data at once instead of one character at a time. The **readLine()** method reads one line at a time and returns **null** when the end of file is reached. Always use **try-with-resources** to automatically close the reader — this prevents **resource leaks**. BufferedReader is much faster than FileReader alone for large files because it minimizes the number of I/O operations. It is the most common way to read text files in Java.",
    realWorld: "BufferedReader is like reading a book chapter by chapter instead of word by word — much faster because you grab bigger chunks at once.",
    code: "import java.io.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\ttry (BufferedReader br = new BufferedReader(new FileReader(\"data.txt\"))) {\n\t\t\tString line;\n\t\t\twhile ((line = br.readLine()) != null) {\n\t\t\t\tSystem.out.println(line);\n\t\t\t}\n\t\t} catch (IOException e) {\n\t\t\tSystem.out.println(\"Error: \" + e.getMessage());\n\t\t}\n\t}\n}"
  },

  // 18 - Basic / Coding
  {
    topic: "file-handling",
    level: "Basic",
    type: "Coding",
    question: "How do you write data to a file using BufferedWriter? Show an example.",
    answer: "**BufferedWriter** wraps a **FileWriter** and provides efficient writing with an internal buffer. FileWriter can be created with a second parameter **true** to enable **append mode** — without it, the file is overwritten each time. BufferedWriter provides **write()** to write strings and **newLine()** to add a platform-independent line separator. Always use **try-with-resources** so the writer is automatically flushed and closed. If the file does not exist, FileWriter **creates it automatically**. BufferedWriter is preferred over FileWriter alone because it reduces the number of actual disk writes by batching them.",
    realWorld: "BufferedWriter is like writing a letter — you compose the whole thing first (buffer), then mail it (flush to disk), instead of mailing each word separately.",
    code: "import java.io.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\ttry (BufferedWriter bw = new BufferedWriter(new FileWriter(\"output.txt\"))) {\n\t\t\tbw.write(\"Hello, Java!\");\n\t\t\tbw.newLine();\n\t\t\tbw.write(\"File handling is easy.\");\n\t\t\tSystem.out.println(\"File written successfully!\");\n\t\t} catch (IOException e) {\n\t\t\tSystem.out.println(\"Error: \" + e.getMessage());\n\t\t}\n\t}\n}"
  },

  // 19 - Medium / Theory
  {
    topic: "file-handling",
    level: "Medium",
    type: "Theory",
    question: "What is try-with-resources and why is it important for file handling?",
    answer: "**Try-with-resources** (introduced in Java 7) automatically **closes resources** like streams, readers, and connections when the try block finishes — even if an exception occurs. Any class that implements the **AutoCloseable** interface can be used. Before this feature, you had to close resources manually in the **finally** block, which was verbose and error-prone. With try-with-resources, the code is **cleaner and safer** — no resource leaks. You can declare multiple resources separated by semicolons. The resources are closed in **reverse order** of their declaration. This is now the standard way to handle I/O in Java.",
    realWorld: "Try-with-resources is like an automatic door — it closes behind you no matter what, so you never accidentally leave it open.",
    code: "// Without try-with-resources (old way)\nBufferedReader br = null;\ntry {\n\tbr = new BufferedReader(new FileReader(\"file.txt\"));\n\tSystem.out.println(br.readLine());\n} finally {\n\tif (br != null) br.close();\n}\n\n// With try-with-resources (modern way)\ntry (BufferedReader br2 = new BufferedReader(new FileReader(\"file.txt\"))) {\n\tSystem.out.println(br2.readLine());\n}"
  },

  // 20 - Medium / Coding
  {
    topic: "file-handling",
    level: "Medium",
    type: "Coding",
    question: "What is serialization and deserialization in Java? Write a code example.",
    answer: "**Serialization** converts a Java object into a **byte stream** so it can be saved to a file or sent over a network. **Deserialization** is the reverse — converting bytes back into an object. A class must implement the **Serializable** interface (a marker interface with no methods). Fields marked as **transient** are skipped during serialization — useful for passwords or sensitive data. The **serialVersionUID** is a version number that ensures the sender and receiver have compatible class versions. Use **ObjectOutputStream** to serialize and **ObjectInputStream** to deserialize. This is widely used in caching, session management, and distributed systems.",
    realWorld: "Serialization is like packing your suitcase (converting object to bytes) for a trip, and deserialization is unpacking at your destination (converting bytes back to object).",
    code: "import java.io.*;\n\nclass Student implements Serializable {\n\tprivate static final long serialVersionUID = 1L;\n\tString name;\n\tint age;\n\ttransient String password; // Won't be serialized\n\n\tStudent(String name, int age, String password) {\n\t\tthis.name = name;\n\t\tthis.age = age;\n\t\tthis.password = password;\n\t}\n}\n\npublic class Main {\n\tpublic static void main(String[] args) throws Exception {\n\t\t// Serialize\n\t\tStudent s = new Student(\"Alice\", 22, \"secret123\");\n\t\tObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(\"student.ser\"));\n\t\toos.writeObject(s);\n\t\toos.close();\n\n\t\t// Deserialize\n\t\tObjectInputStream ois = new ObjectInputStream(new FileInputStream(\"student.ser\"));\n\t\tStudent s2 = (Student) ois.readObject();\n\t\tois.close();\n\t\tSystem.out.println(s2.name + \", \" + s2.age + \", \" + s2.password); // password is null\n\t}\n}"
  },

  // 21 - Advanced / Scenario
  {
    topic: "file-handling",
    level: "Advanced",
    type: "Scenario",
    question: "What happens if you change a Serializable class after objects have been serialized? How does serialVersionUID help?",
    answer: "If you change a class (add/remove fields, change types) and try to **deserialize** an old object, Java compares the **serialVersionUID** of the stored object with the current class. If they do not match, it throws **InvalidClassException**. By default, Java auto-generates this ID based on the class structure — any change produces a different ID. To avoid this, you should **explicitly declare serialVersionUID**. When you set it manually, Java allows deserialization even if the class has changed — new fields get **default values** and removed fields are ignored. This gives you **backward compatibility** for evolving classes.",
    realWorld: "serialVersionUID is like a version number on a document template — if someone fills out version 1 and you later update to version 2, the version number tells you whether the old data is still compatible."
  },

  // 22 - Advanced / Scenario
  {
    topic: "file-handling",
    level: "Advanced",
    type: "Scenario",
    question: "You need to process a 2GB log file in Java. Which approach would you choose and why?",
    answer: "For a **2GB file**, you should never load the entire file into memory — it would cause **OutOfMemoryError**. The best approach is **line-by-line reading** using **BufferedReader** with a large buffer size, or using **Files.lines()** from Java NIO which returns a **Stream** and processes lazily. For even better performance, use **FileChannel** with **MappedByteBuffer** (memory-mapped I/O) which lets the OS handle efficient paging. If you need parallel processing, split the file into chunks. The key principle is **streaming** — process and discard data instead of accumulating it. Also set a larger buffer size like 8KB or 16KB for BufferedReader.",
    realWorld: "Processing a huge file is like eating a buffet — you take one plate at a time instead of piling everything onto one plate and collapsing."
  },

  // ==================== JDBC (6 questions) ====================

  // 23 - Basic / Theory
  {
    topic: "jdbc",
    level: "Basic",
    type: "Theory",
    question: "What is JDBC and explain its architecture?",
    answer: "**JDBC** (Java Database Connectivity) is a Java API that lets you **connect to and interact with databases**. Its architecture has four main components: **JDBC API** (interfaces like Connection, Statement, ResultSet), **DriverManager** (manages database drivers and creates connections), **JDBC Driver** (translates Java calls to database-specific protocol — each database has its own driver like MySQL Connector), and the **Database** itself. The flow is: load the driver, get a **Connection** via DriverManager, create a **Statement**, execute a query, process the **ResultSet**, and close everything. JDBC provides a **uniform interface** regardless of the underlying database.",
    realWorld: "JDBC is like a universal TV remote — it provides the same buttons (API) to control any TV (database), and the driver is what makes it work with a specific brand."
  },

  // 24 - Basic / Coding
  {
    topic: "jdbc",
    level: "Basic",
    type: "Coding",
    question: "Write a JDBC program to connect to a MySQL database and fetch all records from a table.",
    answer: "A basic JDBC program follows these steps: **load the driver** (optional in modern Java, auto-detected), **establish connection** using DriverManager.getConnection() with URL, username, and password, **create a Statement**, **execute the query** which returns a **ResultSet**, iterate using **rs.next()**, and finally **close all resources**. The URL format is **jdbc:mysql://host:port/database**. Always use **try-with-resources** for Connection, Statement, and ResultSet to prevent resource leaks. ResultSet methods like **getString(), getInt()** retrieve column values by name or index.",
    realWorld: "Connecting to a database via JDBC is like making a phone call — you dial the number (URL), authenticate (username/password), have a conversation (queries), and hang up (close connection).",
    code: "import java.sql.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tString url = \"jdbc:mysql://localhost:3306/mydb\";\n\t\tString user = \"root\";\n\t\tString pass = \"password\";\n\n\t\ttry (Connection conn = DriverManager.getConnection(url, user, pass);\n\t\t\t Statement stmt = conn.createStatement();\n\t\t\t ResultSet rs = stmt.executeQuery(\"SELECT * FROM students\")) {\n\n\t\t\twhile (rs.next()) {\n\t\t\t\tSystem.out.println(rs.getInt(\"id\") + \" - \" + rs.getString(\"name\"));\n\t\t\t}\n\t\t} catch (SQLException e) {\n\t\t\te.printStackTrace();\n\t\t}\n\t}\n}"
  },

  // 25 - Medium / Theory
  {
    topic: "jdbc",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between Statement and PreparedStatement? Why is PreparedStatement preferred?",
    answer: "**Statement** executes a static SQL query as a plain string — every time you execute it, the database parses, compiles, and optimizes it again. **PreparedStatement** uses **parameterized queries** with **placeholders (?)**  — the SQL is pre-compiled once and can be executed multiple times with different values. PreparedStatement is preferred for three reasons: it **prevents SQL injection** because parameters are escaped automatically, it offers **better performance** for repeated queries due to pre-compilation, and it is **more readable** when building queries with variables. You should **always use PreparedStatement** when the query involves user input.",
    realWorld: "Statement is like handwriting each letter from scratch. PreparedStatement is like using a printed template where you just fill in the blanks — faster, cleaner, and no room for tampering."
  },

  // 26 - Medium / Coding
  {
    topic: "jdbc",
    level: "Medium",
    type: "Coding",
    question: "Write a JDBC program using PreparedStatement to insert a record and prevent SQL injection.",
    answer: "**PreparedStatement** uses **? placeholders** for parameters instead of concatenating strings into the SQL query. You set values using methods like **setString(index, value)** and **setInt(index, value)** where the index starts from **1**. This prevents **SQL injection** because the database treats parameters as literal values, not executable SQL code. For example, if a user inputs \"'; DROP TABLE students;--\" as a name, PreparedStatement safely treats it as a regular string. Use **executeUpdate()** for INSERT, UPDATE, DELETE — it returns the number of affected rows. Use **executeQuery()** only for SELECT statements.",
    realWorld: "Using PreparedStatement is like using a secure form — the input fields are locked to specific data types, so nobody can sneak in malicious commands.",
    code: "import java.sql.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\tString url = \"jdbc:mysql://localhost:3306/mydb\";\n\n\t\ttry (Connection conn = DriverManager.getConnection(url, \"root\", \"password\")) {\n\t\t\tString sql = \"INSERT INTO students (name, age) VALUES (?, ?)\";\n\t\t\tPreparedStatement pstmt = conn.prepareStatement(sql);\n\t\t\tpstmt.setString(1, \"Alice\");\n\t\t\tpstmt.setInt(2, 22);\n\n\t\t\tint rows = pstmt.executeUpdate();\n\t\t\tSystem.out.println(rows + \" row(s) inserted.\");\n\t\t} catch (SQLException e) {\n\t\t\te.printStackTrace();\n\t\t}\n\t}\n}"
  },

  // 27 - Advanced / Theory
  {
    topic: "jdbc",
    level: "Advanced",
    type: "Theory",
    question: "What is connection pooling in JDBC and why is it important?",
    answer: "**Connection pooling** maintains a cache of **pre-created database connections** that can be reused instead of opening and closing connections for every request. Creating a new JDBC connection is **expensive** — it involves network handshake, authentication, and resource allocation, taking around **200-500ms**. With pooling, connections are borrowed from the pool, used, and **returned** instead of being destroyed. Popular libraries include **HikariCP** (fastest, default in Spring Boot), **Apache DBCP**, and **C3P0**. You configure **min/max pool size**, **timeout**, and **idle connection settings**. In high-traffic applications, connection pooling can improve performance by **10-50x** compared to creating fresh connections.",
    realWorld: "Connection pooling is like a library lending system — books (connections) are borrowed and returned for reuse, instead of buying a new book for every reader and throwing it away after."
  },

  // 28 - Advanced / Scenario
  {
    topic: "jdbc",
    level: "Advanced",
    type: "Scenario",
    question: "In a banking application, you need to transfer money from one account to another. How would you handle this using JDBC transactions?",
    answer: "Money transfer involves **two operations** — debit from one account and credit to another. Both must succeed or both must fail — this is a **transaction**. In JDBC, you disable **auto-commit** using **conn.setAutoCommit(false)**, execute both UPDATE statements, and call **conn.commit()** if both succeed. If any step fails, call **conn.rollback()** in the catch block to undo all changes. This ensures **atomicity** — no partial updates. Without transactions, if the debit succeeds but credit fails (say, due to a network error), money disappears. Always re-enable auto-commit or close the connection in the finally block.",
    realWorld: "A JDBC transaction is like a wedding vow — both parties must say 'I do' (commit). If either says 'no', the whole thing is called off (rollback).",
    code: "import java.sql.*;\n\npublic class Main {\n\tpublic static void main(String[] args) {\n\t\ttry (Connection conn = DriverManager.getConnection(\n\t\t\t\t\"jdbc:mysql://localhost:3306/bank\", \"root\", \"password\")) {\n\n\t\t\tconn.setAutoCommit(false); // Start transaction\n\t\t\ttry {\n\t\t\t\tPreparedStatement debit = conn.prepareStatement(\n\t\t\t\t\t\"UPDATE accounts SET balance = balance - ? WHERE id = ?\");\n\t\t\t\tdebit.setDouble(1, 500.0);\n\t\t\t\tdebit.setInt(2, 101);\n\t\t\t\tdebit.executeUpdate();\n\n\t\t\t\tPreparedStatement credit = conn.prepareStatement(\n\t\t\t\t\t\"UPDATE accounts SET balance = balance + ? WHERE id = ?\");\n\t\t\t\tcredit.setDouble(1, 500.0);\n\t\t\t\tcredit.setInt(2, 102);\n\t\t\t\tcredit.executeUpdate();\n\n\t\t\t\tconn.commit(); // Both succeeded\n\t\t\t\tSystem.out.println(\"Transfer successful!\");\n\t\t\t} catch (SQLException e) {\n\t\t\t\tconn.rollback(); // Undo everything\n\t\t\t\tSystem.out.println(\"Transfer failed, rolled back.\");\n\t\t\t}\n\t\t} catch (SQLException e) {\n\t\t\te.printStackTrace();\n\t\t}\n\t}\n}"
  }
];
