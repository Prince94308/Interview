const DATA_PART_3 = [
  // ==================== STRINGS (15 Questions) ====================

  // --- Basic (5) ---
  {
    topic: "strings",
    level: "Basic",
    type: "Theory",
    question: "What is the String class in Java, and why is it special?",
    answer: "**String** is a class in the **java.lang** package used to represent a sequence of characters. It is special because String objects are **immutable** — once created, their value cannot be changed. Java also maintains a **String Pool** (a special memory area inside the heap) to store string literals. When you create a string literal like \"hello\", Java first checks the pool. If it already exists, it reuses the reference instead of creating a new object. This makes strings **memory-efficient** and **thread-safe** by default. String is also a **final class**, so it cannot be extended.",
    realWorld: "Think of a printed book — once the words are printed, you can't change them. You'd need to print a new edition (new String object) for any corrections."
  },
  {
    topic: "strings",
    level: "Basic",
    type: "Theory",
    question: "Why are Strings immutable in Java?",
    answer: "Strings are **immutable** for several important reasons. First, **security** — strings are used for passwords, database URLs, and file paths, so making them unchangeable prevents tampering. Second, **String Pool optimization** — since multiple references can point to the same string in the pool, changing one would affect all references. Third, **thread safety** — immutable objects are inherently safe to share across threads without synchronization. Fourth, **hashcode caching** — since the value never changes, the **hashCode** can be cached, making strings efficient as **HashMap keys**. Internally, Java stores string data in a **final char array** (or byte array in newer versions).",
    realWorld: "It's like your Aadhaar number — once assigned, it never changes. This ensures everyone referencing that number always gets the same identity."
  },
  {
    topic: "strings",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between == and equals() for String comparison?",
    answer: "The **==** operator compares **reference equality** — it checks whether two variables point to the exact same object in memory. The **equals()** method compares **value equality** — it checks whether the actual content of two strings is the same, character by character. For string literals, == may return true because Java reuses objects from the **String Pool**. But for strings created with **new**, == returns false even if the content is identical, because they are separate objects on the heap. Always use **equals()** for content comparison, and **equalsIgnoreCase()** when case doesn't matter.",
    realWorld: "Two people can have the same name (equals) but they are still different people (different references). Checking == is like checking if they're the same person, not just the same name.",
    code: "String a = \"hello\";\nString b = \"hello\";\nString c = new String(\"hello\");\n\nSystem.out.println(a == b);       // true (same pool reference)\nSystem.out.println(a == c);       // false (different objects)\nSystem.out.println(a.equals(c));  // true (same content)"
  },
  {
    topic: "strings",
    level: "Basic",
    type: "Coding",
    question: "Write a Java program to reverse a string using StringBuilder.",
    answer: "The simplest way to reverse a string is using **StringBuilder's reverse()** method. Create a **StringBuilder** object with the original string, call **reverse()**, and convert it back to a **String** using **toString()**. StringBuilder is preferred over String for such operations because it is **mutable** — it modifies the internal buffer directly without creating new objects. This is much more **memory-efficient** than concatenating strings in a loop. You could also reverse manually using a **char array** or a **for loop** iterating backwards, but StringBuilder is the cleanest approach.",
    realWorld: "It's like reading a word backwards on a mirror — you see the same letters, just in opposite order.",
    code: "public class ReverseString {\n\tpublic static void main(String[] args) {\n\t\tString original = \"Interview\";\n\t\tString reversed = new StringBuilder(original).reverse().toString();\n\t\tSystem.out.println(\"Original: \" + original);\n\t\tSystem.out.println(\"Reversed: \" + reversed);\n\t}\n}"
  },
  {
    topic: "strings",
    level: "Basic",
    type: "Coding",
    question: "Demonstrate the use of important String methods: charAt(), indexOf(), contains(), substring(), and trim().",
    answer: "Java's String class provides many useful methods. **charAt(index)** returns the character at a given position. **indexOf(str)** returns the first position where a substring is found, or -1 if not found. **contains(str)** checks if a string contains a given sequence and returns a boolean. **substring(start, end)** extracts a portion of the string from start index up to (but not including) end index. **trim()** removes leading and trailing whitespace. These methods do **not modify** the original string — they return new strings because strings are immutable.",
    realWorld: "Think of a long sentence written on paper. charAt is pointing at one letter, indexOf is searching for a word, substring is cutting out a phrase, and trim is erasing extra blank space at the edges.",
    code: "public class StringMethods {\n\tpublic static void main(String[] args) {\n\t\tString s = \"  Hello, Java World!  \";\n\t\t\n\t\tSystem.out.println(s.trim());           // \"Hello, Java World!\"\n\t\tSystem.out.println(s.trim().charAt(0));  // 'H'\n\t\tSystem.out.println(s.trim().indexOf(\"Java\")); // 7\n\t\tSystem.out.println(s.trim().contains(\"World\")); // true\n\t\tSystem.out.println(s.trim().substring(7, 11));  // \"Java\"\n\t}\n}"
  },

  // --- Medium (6) ---
  {
    topic: "strings",
    level: "Medium",
    type: "Theory",
    question: "What is the difference between String, StringBuilder, and StringBuffer?",
    answer: "**String** is **immutable** — every modification creates a new object. **StringBuilder** and **StringBuffer** are **mutable** — they modify the internal character buffer directly. The key difference between StringBuilder and StringBuffer is **thread safety**: **StringBuffer** is **synchronized** (thread-safe but slower), while **StringBuilder** is **not synchronized** (faster but not thread-safe). Use **String** when the value won't change. Use **StringBuilder** in single-threaded scenarios where you need frequent modifications (like building strings in loops). Use **StringBuffer** only when multiple threads access and modify the same string builder.",
    realWorld: "String is like writing in pen on paper (permanent). StringBuilder is like a whiteboard (easy to erase and rewrite). StringBuffer is like a whiteboard with a lock — only one person can write at a time."
  },
  {
    topic: "strings",
    level: "Medium",
    type: "Theory",
    question: "What is the String Pool and how does the intern() method work?",
    answer: "The **String Pool** (also called the String Constant Pool) is a special area in the **heap memory** where Java stores unique string literals. When you write `String s = \"hello\"`, Java checks the pool first — if \"hello\" exists, it returns the existing reference; otherwise, it creates a new entry. The **intern()** method manually adds a string to the pool. If you create a string with **new**, it lives on the heap outside the pool. Calling **intern()** on it checks the pool — if the value exists, it returns the pool reference; if not, it adds the string to the pool and returns that reference.",
    realWorld: "The String Pool is like a library catalog. Before buying a new book, you check if the library already has a copy. intern() is like donating your personal copy to the library so everyone can share it.",
    code: "String s1 = new String(\"hello\");\nString s2 = s1.intern();\nString s3 = \"hello\";\n\nSystem.out.println(s1 == s3);  // false (heap vs pool)\nSystem.out.println(s2 == s3);  // true (both from pool)"
  },
  {
    topic: "strings",
    level: "Medium",
    type: "Coding",
    question: "How does string concatenation work internally with + operator vs StringBuilder?",
    answer: "When you use the **+** operator to concatenate strings, the Java compiler internally converts it to **StringBuilder** operations (in most cases). However, if you concatenate inside a **loop**, a new StringBuilder is created in each iteration, which is very **inefficient** — it creates many temporary objects. Using **StringBuilder** explicitly in a loop is much faster because you reuse the same object. For simple, one-line concatenation outside loops, **+** is perfectly fine and readable. The **concat()** method is another option but it's rarely used — it creates a new String each time, similar to +.",
    realWorld: "Using + in a loop is like writing a letter, throwing it away, and rewriting it with one extra word each time. StringBuilder is like just adding words to the same letter.",
    code: "// Inefficient - new StringBuilder each iteration\nString result = \"\";\nfor (int i = 0; i < 5; i++) {\n\tresult = result + i; // Avoid this!\n}\n\n// Efficient - single StringBuilder\nStringBuilder sb = new StringBuilder();\nfor (int i = 0; i < 5; i++) {\n\tsb.append(i);\n}\nString result2 = sb.toString();"
  },
  {
    topic: "strings",
    level: "Medium",
    type: "Scenario",
    question: "A developer uses == to compare user input with a stored password string and it fails even though the values are the same. What went wrong?",
    answer: "The issue is that **==** compares **references**, not values. User input typically comes from **Scanner**, **BufferedReader**, or a **network stream**, which creates a **new String object** on the heap — not from the String Pool. The stored password is likely a **string literal** in the pool. Even though both have the same characters, they are different objects in memory, so == returns **false**. The fix is to always use **equals()** for content comparison. This is one of the most common bugs in Java, especially for beginners. **Never use == to compare string values** — always use equals() or equalsIgnoreCase().",
    realWorld: "It's like two identical keys made by different locksmiths. They look the same and open the same lock, but they're physically different keys. You need to test the pattern (equals), not the metal piece (==)."
  },
  {
    topic: "strings",
    level: "Medium",
    type: "Coding",
    question: "Write code to split a string, replace characters, and use String.format().",
    answer: "**split(regex)** divides a string into an array based on a delimiter pattern. **replace(old, new)** replaces all occurrences of a character or sequence with another — it takes plain strings, not regex. **replaceAll(regex, replacement)** does the same but accepts **regular expressions**. **String.format()** creates formatted strings using placeholders like **%s** (string), **%d** (integer), and **%.2f** (float with 2 decimals). These methods are essential for text processing, building messages, and formatting output. Remember, all these return a **new string** — the original stays unchanged.",
    realWorld: "split is like cutting a pizza into slices along the lines. replace is like find-and-replace in a Word document. format is like filling in blanks in a template form.",
    code: "public class StringOps {\n\tpublic static void main(String[] args) {\n\t\tString csv = \"Java,Python,C++,JavaScript\";\n\t\tString[] languages = csv.split(\",\");\n\t\tfor (String lang : languages) {\n\t\t\tSystem.out.println(lang);\n\t\t}\n\t\t\n\t\tString msg = \"Hello World\";\n\t\tSystem.out.println(msg.replace(\"World\", \"Java\")); // Hello Java\n\t\t\n\t\tString formatted = String.format(\"Name: %s, Age: %d, Score: %.2f\",\n\t\t\t\"Rahul\", 25, 95.678);\n\t\tSystem.out.println(formatted); // Name: Rahul, Age: 25, Score: 95.68\n\t}\n}"
  },
  {
    topic: "strings",
    level: "Medium",
    type: "Scenario",
    question: "Can we use String in a switch statement? If yes, since when, and what should we be careful about?",
    answer: "Yes, Java supports **String in switch** statements since **Java 7**. Internally, Java uses the string's **hashCode()** for the switch and then verifies with **equals()** for the actual comparison. You should be careful about a few things: the string variable must **not be null**, or you'll get a **NullPointerException**. The comparison is **case-sensitive**, so \"Hello\" and \"hello\" are different cases. It's a good practice to convert the string to **lowercase** or **uppercase** before the switch if case doesn't matter. Also, only **String literals** or **constants** can be used as case labels — not variables.",
    realWorld: "It's like a restaurant menu where you say your order. If you say 'Pizza', it matches the 'Pizza' option. But if you mumble or say 'pizza' in lowercase, it might not be recognized.",
    code: "String day = \"Monday\";\n\nswitch (day) {\n\tcase \"Monday\":\n\t\tSystem.out.println(\"Start of the week\");\n\t\tbreak;\n\tcase \"Friday\":\n\t\tSystem.out.println(\"Weekend is near!\");\n\t\tbreak;\n\tdefault:\n\t\tSystem.out.println(\"Regular day\");\n}"
  },
  {
    topic: "strings",
    level: "Medium",
    type: "Coding",
    question: "Write a program to check if two strings are anagrams of each other.",
    answer: "Two strings are **anagrams** if they contain the same characters with the same frequency, just arranged differently (like \"listen\" and \"silent\"). The simplest approach is to convert both strings to **char arrays**, **sort** them, and compare. Another approach uses a **frequency array** of size 26 — increment count for each character in the first string and decrement for the second. If all counts are zero at the end, they're anagrams. Before comparing, convert both strings to **lowercase** and remove spaces. The sorting approach is O(n log n), while the frequency approach is **O(n)**.",
    realWorld: "Anagrams are like rearranging Scrabble tiles. You have the same tiles but form different words. Checking is like counting if both players used the exact same set of tiles.",
    code: "import java.util.Arrays;\n\npublic class AnagramCheck {\n\tpublic static boolean areAnagrams(String s1, String s2) {\n\t\ts1 = s1.replaceAll(\"\\\\s\", \"\").toLowerCase();\n\t\ts2 = s2.replaceAll(\"\\\\s\", \"\").toLowerCase();\n\t\tif (s1.length() != s2.length()) return false;\n\t\t\n\t\tchar[] arr1 = s1.toCharArray();\n\t\tchar[] arr2 = s2.toCharArray();\n\t\tArrays.sort(arr1);\n\t\tArrays.sort(arr2);\n\t\treturn Arrays.equals(arr1, arr2);\n\t}\n\t\n\tpublic static void main(String[] args) {\n\t\tSystem.out.println(areAnagrams(\"listen\", \"silent\")); // true\n\t\tSystem.out.println(areAnagrams(\"hello\", \"world\"));   // false\n\t}\n}"
  },

  // --- Advanced (4) ---
  {
    topic: "strings",
    level: "Advanced",
    type: "Scenario",
    question: "A production application is running out of memory due to excessive String objects. How would you diagnose and fix this?",
    answer: "First, I'd use a **heap dump analysis tool** like Eclipse MAT or VisualVM to identify which strings are consuming the most memory. Common causes include: **string concatenation in loops** creating many temporary objects (fix: use **StringBuilder**), **duplicate strings** not being pooled (fix: use **intern()** carefully — overusing it can fill the pool), and **large strings held in memory** unnecessarily (fix: use **substring** with caution as older Java versions kept the original char array). I'd also check for **string-heavy caching** without eviction policies. In Java 9+, strings use **compact strings** (byte[] instead of char[]) which saves memory for Latin-1 characters automatically.",
    realWorld: "It's like a warehouse filling up because every small order gets its own full-size box. You diagnose by checking what's taking space, then fix by reusing boxes (pooling) and packing efficiently (StringBuilder)."
  },
  {
    topic: "strings",
    level: "Advanced",
    type: "Theory",
    question: "How does Java handle regular expressions with String methods like matches(), replaceAll(), and split()?",
    answer: "Java's String class has built-in **regex support** through methods like **matches(regex)**, **replaceAll(regex, replacement)**, and **split(regex)**. Internally, these methods compile the regex pattern into a **Pattern** object every time they're called, which is **inefficient** for repeated use. For better performance, pre-compile the pattern using **Pattern.compile()** and reuse it. The **matches()** method checks if the **entire string** matches the pattern (not just a part). Common regex symbols: **.** (any char), **\\\\d** (digit), **\\\\w** (word char), **+** (one or more), ***** (zero or more), **[]** (character class). Always double-escape backslashes in Java strings.",
    realWorld: "Regex is like a highly specific search filter. Instead of searching for 'any phone number', you define the exact pattern — 10 digits, maybe with dashes — and the filter finds all matches.",
    code: "import java.util.regex.*;\n\npublic class RegexDemo {\n\tpublic static void main(String[] args) {\n\t\tString email = \"user@example.com\";\n\t\t// Check if valid email (simplified)\n\t\tboolean valid = email.matches(\"[a-zA-Z0-9.]+@[a-zA-Z]+\\\\.[a-zA-Z]+\");\n\t\tSystem.out.println(\"Valid email: \" + valid); // true\n\t\t\n\t\t// Pre-compiled pattern for efficiency\n\t\tPattern pattern = Pattern.compile(\"\\\\d+\");\n\t\tMatcher matcher = pattern.matcher(\"Order 123, Item 456\");\n\t\twhile (matcher.find()) {\n\t\t\tSystem.out.println(\"Found number: \" + matcher.group());\n\t\t}\n\t}\n}"
  },
  {
    topic: "strings",
    level: "Advanced",
    type: "Theory",
    question: "Explain the compareTo() method in String. How does lexicographic comparison work?",
    answer: "The **compareTo()** method compares two strings **lexicographically** (dictionary order) based on Unicode values of characters. It returns: **0** if both strings are equal, a **negative value** if the calling string comes before the argument, and a **positive value** if it comes after. The comparison happens character by character — at the first differing position, it returns the **difference of Unicode values**. If one string is a prefix of the other, it returns the **difference in lengths**. String implements the **Comparable** interface, so compareTo enables **natural sorting** in collections. **compareToIgnoreCase()** does the same but ignores case differences.",
    realWorld: "It's like how words are arranged in a dictionary. 'Apple' comes before 'Banana' because 'A' comes before 'B'. compareTo tells you exactly how far apart two words are in this ordering.",
    code: "String a = \"Apple\";\nString b = \"Banana\";\nString c = \"Apple\";\n\nSystem.out.println(a.compareTo(b)); // negative (A < B)\nSystem.out.println(b.compareTo(a)); // positive (B > A)\nSystem.out.println(a.compareTo(c)); // 0 (equal)\n\n// Useful for sorting\nList<String> names = Arrays.asList(\"Charlie\", \"Alice\", \"Bob\");\nCollections.sort(names); // Uses compareTo internally\nSystem.out.println(names); // [Alice, Bob, Charlie]"
  },
  {
    topic: "strings",
    level: "Advanced",
    type: "Coding",
    question: "Write a method to find the first non-repeated character in a string.",
    answer: "To find the first **non-repeated character**, we need to count the frequency of each character and then find the first one with a count of 1. The most efficient approach uses a **LinkedHashMap** because it maintains **insertion order** — so when we iterate through the map, we find the first non-repeated character in order. First pass: populate the map with character counts. Second pass: iterate the map and return the first entry with value 1. Time complexity is **O(n)** and space complexity is **O(k)** where k is the number of unique characters. This is a very common **interview question**.",
    realWorld: "It's like reading a sentence and finding the first letter that appears only once — like finding the unique ingredient in a recipe that no other dish uses.",
    code: "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class FirstNonRepeated {\n\tpublic static char findFirstNonRepeated(String str) {\n\t\tMap<Character, Integer> map = new LinkedHashMap<>();\n\t\tfor (char c : str.toCharArray()) {\n\t\t\tmap.put(c, map.getOrDefault(c, 0) + 1);\n\t\t}\n\t\tfor (Map.Entry<Character, Integer> entry : map.entrySet()) {\n\t\t\tif (entry.getValue() == 1) return entry.getKey();\n\t\t}\n\t\treturn '\\0'; // no non-repeated character found\n\t}\n\t\n\tpublic static void main(String[] args) {\n\t\tSystem.out.println(findFirstNonRepeated(\"aabbcdd\")); // c\n\t\tSystem.out.println(findFirstNonRepeated(\"java\"));     // j\n\t}\n}"
  },

  // ==================== EXCEPTIONS (15 Questions) ====================

  // --- Basic (5) ---
  {
    topic: "exceptions",
    level: "Basic",
    type: "Theory",
    question: "What is an Exception in Java and why do we need exception handling?",
    answer: "An **exception** is an unexpected event that occurs during program execution and disrupts the normal flow. Without handling, exceptions cause the program to **crash**. Exception handling lets us **gracefully manage errors** — we can show user-friendly messages, log issues, retry operations, or take corrective action instead of abruptly terminating. Java uses a robust exception handling mechanism with **try-catch-finally** blocks. The exception object carries information about what went wrong, including the **type of error**, **message**, and **stack trace** showing exactly where it happened. This makes debugging much easier.",
    realWorld: "It's like driving a car. You might hit a pothole (exception). Without a suspension system (exception handling), the car breaks down. With it, you feel a bump but keep driving safely."
  },
  {
    topic: "exceptions",
    level: "Basic",
    type: "Theory",
    question: "Explain the try-catch-finally block in Java.",
    answer: "**try** block contains the code that might throw an exception. **catch** block handles the exception — it runs only if an exception of the matching type occurs. You can have **multiple catch** blocks for different exception types. **finally** block runs **always**, whether an exception occurred or not — it's used for **cleanup** like closing files, database connections, or releasing resources. Even if there's a **return** statement in try or catch, finally still executes. The only time finally doesn't execute is if **System.exit()** is called or the JVM crashes. A try block must be followed by at least one catch block or a finally block.",
    realWorld: "Try is like attempting a recipe. Catch is your backup plan when something goes wrong (like the oven breaks). Finally is cleaning the kitchen — you do it no matter what.",
    code: "try {\n\tint result = 10 / 0;\n\tSystem.out.println(result);\n} catch (ArithmeticException e) {\n\tSystem.out.println(\"Cannot divide by zero: \" + e.getMessage());\n} finally {\n\tSystem.out.println(\"This always runs!\");\n}"
  },
  {
    topic: "exceptions",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between checked and unchecked exceptions?",
    answer: "**Checked exceptions** are checked at **compile time** — the compiler forces you to handle them using try-catch or declare them with **throws**. Examples: **IOException**, **SQLException**, **FileNotFoundException**. These represent conditions a program should anticipate and recover from. **Unchecked exceptions** are checked at **runtime** — the compiler doesn't force you to handle them. They extend **RuntimeException**. Examples: **NullPointerException**, **ArrayIndexOutOfBoundsException**, **ArithmeticException**. These usually indicate **programming bugs** that should be fixed in code rather than caught. **Errors** (like OutOfMemoryError) are also unchecked but represent serious JVM-level problems you generally shouldn't catch.",
    realWorld: "Checked exceptions are like mandatory insurance — the law (compiler) forces you to have it. Unchecked exceptions are like accidents caused by careless driving — no insurance is required, but you should drive carefully to avoid them."
  },
  {
    topic: "exceptions",
    level: "Basic",
    type: "Coding",
    question: "Write a Java program demonstrating try-catch with multiple catch blocks.",
    answer: "When code might throw **different types** of exceptions, you can use **multiple catch blocks** to handle each type differently. The order matters — catch **more specific** exceptions first, then more general ones. If you put a parent exception class first, the child catch blocks become **unreachable** and the code won't compile. In Java 7+, you can also use **multi-catch** syntax with the pipe **|** operator to handle multiple exceptions in a single catch block, reducing code duplication. The exception variable in multi-catch is implicitly **final**.",
    realWorld: "It's like a hospital emergency room with different departments. A broken bone goes to orthopedics, a heart issue goes to cardiology. You route each problem to the right specialist.",
    code: "public class MultiCatchDemo {\n\tpublic static void main(String[] args) {\n\t\ttry {\n\t\t\tint[] arr = {1, 2, 3};\n\t\t\tSystem.out.println(arr[5]);\n\t\t\tString s = null;\n\t\t\ts.length();\n\t\t} catch (ArrayIndexOutOfBoundsException e) {\n\t\t\tSystem.out.println(\"Array index error: \" + e.getMessage());\n\t\t} catch (NullPointerException e) {\n\t\t\tSystem.out.println(\"Null pointer error: \" + e.getMessage());\n\t\t} catch (Exception e) {\n\t\t\tSystem.out.println(\"General error: \" + e.getMessage());\n\t\t}\n\t\t\n\t\t// Java 7+ multi-catch syntax\n\t\ttry {\n\t\t\tint result = Integer.parseInt(\"abc\");\n\t\t} catch (NumberFormatException | ArithmeticException e) {\n\t\t\tSystem.out.println(\"Number or arithmetic error: \" + e.getMessage());\n\t\t}\n\t}\n}"
  },
  {
    topic: "exceptions",
    level: "Basic",
    type: "Theory",
    question: "What is the difference between throw and throws in Java?",
    answer: "**throw** is used to **explicitly throw** an exception from within a method or block. It is followed by an **exception object** (e.g., `throw new IllegalArgumentException(\"Invalid age\")`). It can throw both checked and unchecked exceptions. **throws** is used in the **method signature** to **declare** that a method might throw certain exceptions. It tells the caller that they need to handle these exceptions. It is followed by **exception class names**, separated by commas. In short: **throw** creates and throws an exception, while **throws** warns that an exception might come from this method.",
    realWorld: "throw is like actually throwing a ball at someone. throws is like putting up a sign saying 'Watch out — balls may be thrown from this area.' One is the action, the other is the warning.",
    code: "// throws - declares possible exceptions\npublic void readFile(String path) throws IOException {\n\tFileReader fr = new FileReader(path);\n}\n\n// throw - actually throws an exception\npublic void setAge(int age) {\n\tif (age < 0) {\n\t\tthrow new IllegalArgumentException(\"Age cannot be negative\");\n\t}\n}"
  },

  // --- Medium (6) ---
  {
    topic: "exceptions",
    level: "Medium",
    type: "Theory",
    question: "Explain the Exception hierarchy in Java starting from Throwable.",
    answer: "At the top of the hierarchy is **Throwable** — the parent of all exceptions and errors. It has two direct subclasses: **Error** and **Exception**. **Error** represents serious JVM-level problems that programs shouldn't try to handle, like **OutOfMemoryError**, **StackOverflowError**, and **VirtualMachineError**. **Exception** is the parent of all exceptions. It has two categories: **checked exceptions** (like IOException, SQLException) which directly extend Exception, and **unchecked exceptions** which extend **RuntimeException** (like NullPointerException, ArithmeticException). Only **Throwable** and its subclasses can be thrown. Custom exceptions typically extend **Exception** (checked) or **RuntimeException** (unchecked).",
    realWorld: "Think of Throwable as 'all problems'. Errors are like natural disasters — you can't really handle them. Checked exceptions are like expected risks (rainy day — carry an umbrella). Unchecked exceptions are like tripping over your own shoelaces — fix the root cause."
  },
  {
    topic: "exceptions",
    level: "Medium",
    type: "Coding",
    question: "Write a program demonstrating try-with-resources in Java.",
    answer: "**Try-with-resources**, introduced in **Java 7**, automatically closes resources that implement the **AutoCloseable** or **Closeable** interface. You declare resources inside parentheses after the **try** keyword, and Java closes them automatically when the try block finishes — even if an exception occurs. This eliminates the need for explicit close() calls in the finally block and prevents **resource leaks**. Resources are closed in **reverse order** of their declaration. In **Java 9**, you can even use effectively final variables declared outside the try block. The catch and finally blocks are optional with try-with-resources.",
    realWorld: "It's like a self-closing door. You don't have to remember to close it — it closes on its own after you walk through. No more forgetting to close files or database connections.",
    code: "import java.io.*;\n\npublic class TryWithResources {\n\tpublic static void main(String[] args) {\n\t\t// Resources auto-closed after try block\n\t\ttry (BufferedReader br = new BufferedReader(\n\t\t\t\tnew FileReader(\"test.txt\"))) {\n\t\t\tString line;\n\t\t\twhile ((line = br.readLine()) != null) {\n\t\t\t\tSystem.out.println(line);\n\t\t\t}\n\t\t} catch (IOException e) {\n\t\t\tSystem.out.println(\"File error: \" + e.getMessage());\n\t\t}\n\t\t// No need for finally to close BufferedReader!\n\t}\n}"
  },
  {
    topic: "exceptions",
    level: "Medium",
    type: "Coding",
    question: "How do you create a custom exception in Java? Write an example.",
    answer: "To create a **custom exception**, extend the **Exception** class (for checked) or **RuntimeException** class (for unchecked). Typically, you provide at least two constructors: a **default** one and one that accepts a **message** string, passing it to the parent using **super(message)**. You can also add a constructor that takes both a message and a **cause** (another exception) for exception chaining. Custom exceptions are useful for representing **domain-specific errors** like InsufficientBalanceException or InvalidOrderException. They make your code more readable and allow callers to handle specific business errors differently.",
    realWorld: "It's like creating a custom warning sign for your factory. Standard signs exist for fire and slippery floors, but you create one specifically for 'Chemical Spill Zone' because it's unique to your business.",
    code: "// Custom checked exception\nclass InsufficientBalanceException extends Exception {\n\tprivate double balance;\n\t\n\tpublic InsufficientBalanceException(String message, double balance) {\n\t\tsuper(message);\n\t\tthis.balance = balance;\n\t}\n\t\n\tpublic double getBalance() { return balance; }\n}\n\n// Usage\nclass BankAccount {\n\tprivate double balance = 1000;\n\t\n\tpublic void withdraw(double amount) throws InsufficientBalanceException {\n\t\tif (amount > balance) {\n\t\t\tthrow new InsufficientBalanceException(\n\t\t\t\t\"Balance too low. Current: \" + balance, balance);\n\t\t}\n\t\tbalance -= amount;\n\t}\n}"
  },
  {
    topic: "exceptions",
    level: "Medium",
    type: "Scenario",
    question: "A developer catches Exception everywhere instead of specific exceptions. What problems can this cause?",
    answer: "Catching a generic **Exception** is considered a **bad practice** because it catches **everything**, including exceptions you didn't expect or shouldn't handle. This can **mask bugs** — for example, a NullPointerException (a programming error) gets silently caught and ignored instead of being fixed. It also makes **debugging harder** because you can't distinguish between different failure types. You lose the ability to take **specific recovery actions** for different exceptions. It can also accidentally catch **RuntimeExceptions** that indicate logic errors. The best practice is to catch the **most specific exception** first, handle each differently, and let unexpected exceptions propagate up to a global handler.",
    realWorld: "It's like going to the doctor and saying 'I'm sick' without describing symptoms. The doctor can't give proper treatment. Similarly, catching generic Exception gives you no useful information about what actually went wrong."
  },
  {
    topic: "exceptions",
    level: "Medium",
    type: "Theory",
    question: "What is exception propagation in Java?",
    answer: "**Exception propagation** is the process where an exception is passed from method to method up the **call stack** until it finds a matching catch block. If a method throws an exception and doesn't handle it, the exception is **propagated** to the calling method. This continues up the chain — if no method handles it, the program **terminates** and the JVM prints the stack trace. **Unchecked exceptions** propagate automatically without declaring throws. **Checked exceptions** must be either caught or declared with **throws** in each method along the chain. Propagation lets you handle exceptions at the most appropriate level in your application.",
    realWorld: "It's like a customer complaint. The cashier can't solve it, so they escalate to the manager. If the manager can't, it goes to the regional head. The complaint travels up the chain until someone can handle it.",
    code: "public class PropagationDemo {\n\tpublic static void main(String[] args) {\n\t\ttry {\n\t\t\tmethodA();\n\t\t} catch (ArithmeticException e) {\n\t\t\tSystem.out.println(\"Caught in main: \" + e.getMessage());\n\t\t}\n\t}\n\t\n\tstatic void methodA() {\n\t\tmethodB(); // propagates from B to A to main\n\t}\n\t\n\tstatic void methodB() {\n\t\tint result = 10 / 0; // exception thrown here\n\t}\n}"
  },
  {
    topic: "exceptions",
    level: "Medium",
    type: "Scenario",
    question: "You're writing a REST API and need to handle file uploads. What exception handling strategy would you use?",
    answer: "For a file upload API, I'd use a **layered exception handling** strategy. First, use **try-with-resources** for the input stream to prevent resource leaks. Catch **specific exceptions**: **MaxUploadSizeExceededException** for file size limits, **IOException** for read/write failures, and **InvalidFileTypeException** (custom) for unsupported formats. I'd **never expose internal stack traces** to the client — instead, return proper **HTTP status codes** (400 for bad input, 413 for too large, 500 for server errors) with user-friendly messages. I'd also use a **global exception handler** (@ControllerAdvice in Spring) to centralize error handling and log the actual exceptions server-side for debugging.",
    realWorld: "It's like airport baggage handling. They check size limits (too large), scan contents (invalid type), and handle conveyor belt jams (IO errors). Each problem has a different procedure, and the passenger only gets a polite message — not the technical details."
  },
  {
    topic: "exceptions",
    level: "Medium",
    type: "Scenario",
    question: "What happens when an exception is thrown inside a finally block? How should you handle it?",
    answer: "If an exception is thrown inside a **finally** block, it **suppresses** the original exception from the try or catch block. The original exception is lost, and only the finally block's exception propagates — this is a serious problem because you lose the **root cause**. To avoid this, always wrap code inside finally with its own **try-catch**. In **try-with-resources**, Java handles this elegantly using **suppressed exceptions** — the original exception is preserved, and the close() exception is attached as a suppressed exception, accessible via **getSuppressed()** method. This is one of the key advantages of try-with-resources over manual finally blocks.",
    realWorld: "It's like a firefighter going to put out a fire but slipping on the way out. The slip (finally exception) makes everyone forget about the original fire (try exception). Try-with-resources is like having a safety net — both incidents are recorded."
  },

  // --- Advanced (4) ---
  {
    topic: "exceptions",
    level: "Advanced",
    type: "Theory",
    question: "Explain common exceptions: NullPointerException, ClassCastException, StackOverflowError, and NumberFormatException.",
    answer: "**NullPointerException** occurs when you try to use a reference that points to **null** — like calling a method on a null object. It's the most common Java exception. **ClassCastException** happens when you try to cast an object to an **incompatible type**, like casting a Dog to a Cat. Use **instanceof** check before casting to prevent it. **StackOverflowError** is an **Error** (not Exception) caused by **infinite recursion** — when a method keeps calling itself without a proper base case, the call stack fills up. **NumberFormatException** occurs when parsing an invalid string to a number, like `Integer.parseInt(\"abc\")`. Always **validate input** before parsing.",
    realWorld: "NullPointerException is like trying to call a phone number that doesn't exist. ClassCastException is like trying to fit a square peg in a round hole. StackOverflowError is like two mirrors facing each other — infinite reflections until the system can't handle it."
  },
  {
    topic: "exceptions",
    level: "Advanced",
    type: "Coding",
    question: "Write a program showing exception chaining (wrapping one exception inside another).",
    answer: "**Exception chaining** (or wrapping) is when you catch one exception and throw a new one, attaching the original as the **cause**. This is done by passing the original exception to the new exception's constructor. It preserves the **full error history** — so higher-level code sees a meaningful business exception while still having access to the technical root cause via **getCause()**. This is a best practice in **layered architectures** — the DAO layer might catch a SQLException and wrap it in a DataAccessException. The service layer doesn't need to know about SQL details. Use **initCause()** or constructor with cause parameter.",
    realWorld: "It's like a doctor writing a referral note. The specialist sees the high-level diagnosis ('stomach pain') and can read the attached detailed test reports (original cause) if needed.",
    code: "class ServiceException extends Exception {\n\tpublic ServiceException(String msg, Throwable cause) {\n\t\tsuper(msg, cause);\n\t}\n}\n\nclass DataService {\n\tpublic String getData() throws ServiceException {\n\t\ttry {\n\t\t\t// Simulating a low-level error\n\t\t\tthrow new java.sql.SQLException(\"Connection timeout\");\n\t\t} catch (java.sql.SQLException e) {\n\t\t\t// Wrap with a higher-level exception\n\t\t\tthrow new ServiceException(\"Failed to fetch data\", e);\n\t\t}\n\t}\n}\n\npublic class ChainingDemo {\n\tpublic static void main(String[] args) {\n\t\ttry {\n\t\t\tnew DataService().getData();\n\t\t} catch (ServiceException e) {\n\t\t\tSystem.out.println(\"Error: \" + e.getMessage());\n\t\t\tSystem.out.println(\"Root cause: \" + e.getCause());\n\t\t}\n\t}\n}"
  },
  {
    topic: "exceptions",
    level: "Advanced",
    type: "Coding",
    question: "Write code to demonstrate how suppressed exceptions work with try-with-resources.",
    answer: "When using **try-with-resources**, if both the try block and the **close()** method throw exceptions, Java preserves the original exception from the try block and attaches the close() exception as a **suppressed exception**. You can access suppressed exceptions using **getSuppressed()** which returns an array. This is a major improvement over traditional finally blocks where the close exception would completely hide the original. To demonstrate this, create a custom **AutoCloseable** resource whose close() method throws an exception, and also throw an exception in the try block. Both exceptions are preserved and accessible.",
    realWorld: "It's like a car accident report. The main report covers the primary collision (original exception), and there's an attached appendix about a minor fender-bender during the tow (suppressed exception). Nothing is lost.",
    code: "class FaultyResource implements AutoCloseable {\n\t@Override\n\tpublic void close() throws Exception {\n\t\tthrow new Exception(\"Error closing resource\");\n\t}\n}\n\npublic class SuppressedDemo {\n\tpublic static void main(String[] args) {\n\t\ttry (FaultyResource resource = new FaultyResource()) {\n\t\t\tthrow new Exception(\"Error in try block\");\n\t\t} catch (Exception e) {\n\t\t\tSystem.out.println(\"Primary: \" + e.getMessage());\n\t\t\tfor (Throwable suppressed : e.getSuppressed()) {\n\t\t\t\tSystem.out.println(\"Suppressed: \" + suppressed.getMessage());\n\t\t\t}\n\t\t}\n\t}\n}\n// Output:\n// Primary: Error in try block\n// Suppressed: Error closing resource"
  },
  {
    topic: "exceptions",
    level: "Advanced",
    type: "Theory",
    question: "What are the best practices for exception handling in production Java applications?",
    answer: "Key best practices: **1)** Catch the **most specific** exception type, never catch Throwable or generic Exception. **2)** Never swallow exceptions silently — always **log** them. **3)** Use **try-with-resources** for all closeable resources. **4)** Throw exceptions **early**, catch them **late** — validate inputs at entry points. **5)** Use **custom exceptions** for domain-specific errors. **6)** Include meaningful **messages** with context (like input values). **7)** Use exception **chaining** to preserve root cause. **8)** Don't use exceptions for **flow control** — they're expensive due to stack trace creation. **9)** Document exceptions with **@throws** Javadoc. **10)** Use a **global exception handler** for centralized error handling.",
    realWorld: "It's like safety protocols in a factory. You have specific procedures for each type of emergency, you log every incident, you clean up immediately, and you have a central safety office that oversees everything — not one person trying to handle every situation ad hoc."
  }
];
