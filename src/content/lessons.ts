// All tutorial content lives here.
//
// Every `code` sample is a complete Java 25 program: save it as Main.java and
// run `java Main.java`. `output` is exactly what it prints, and
// `npm run verify` checks that against a real JVM.
//
// Avoid backslashes in code samples: inside a template literal "\n" would
// become a real newline before Java ever sees it.

export type Lesson = {
    id: string
    title: string
    /** One sentence: what this is and why you would use it. */
    summary: string
    code: string
    output: string
    /** How the example works, in plain words. */
    notes: string
}

export type Section = {
    id: string
    title: string
    summary: string
    lessons: Lesson[]
}

export const sections: Section[] = [
    {
        id: "basics",
        title: "The basics",
        summary: "Values, decisions, loops and methods: the building blocks every Java program is made of.",
        lessons: [
            {
                id: "hello",
                title: "Hello, Java",
                summary: "The smallest Java program is a single method called main.",
                code: `void main() {
    IO.println("Hello, Java!");
}`,
                output: `Hello, Java!`,
                notes: "Java starts running your program at main. IO.println prints a line of text. Since Java 25 a file can contain just this method; older tutorials wrap it in a class and use System.out.println, which still works the same way.",
            },
            {
                id: "variables",
                title: "Variables and types",
                summary: "A variable is a named box for a value, and its type says what kind of value fits inside.",
                code: `void main() {
    int age = 30;              // whole numbers
    double price = 4.99;       // decimal numbers
    boolean isMember = true;   // true or false
    char grade = 'A';          // a single character
    String name = "Ada";       // text

    var city = "Turin";        // the compiler works out the type: String

    IO.println(name + " is " + age + " and lives in " + city);
    IO.println("Price: " + price + ", member: " + isMember + ", grade: " + grade);
}`,
                output: `Ada is 30 and lives in Turin
Price: 4.99, member: true, grade: A`,
                notes: "int, double, boolean and char are primitive types: plain values with no methods. String is an object that holds text. Use var when the type is obvious from the right-hand side; it is still fixed at compile time.",
            },
            {
                id: "operators",
                title: "Operators",
                summary: "Operators do arithmetic, compare values and combine true/false conditions.",
                code: `void main() {
    int a = 17;
    int b = 5;

    IO.println(a + b);      // 22
    IO.println(a - b);      // 12
    IO.println(a * b);      // 85
    IO.println(a / b);      // 3, whole-number division drops the rest
    IO.println(a % b);      // 2, the remainder
    IO.println(17.0 / 5);   // 3.4, use a double to keep decimals

    IO.println(a > b && b > 0);   // both true
    IO.println(a == 17 || b == 0); // at least one true
}`,
                output: `22
12
85
3
2
3.4
true
true`,
                notes: "Dividing two ints gives an int, so 17 / 5 is 3. If either side is a double you get the decimal answer. == compares, = assigns. && means and, || means or.",
            },
            {
                id: "conditions",
                title: "Conditions",
                summary: "if/else picks a path; a switch expression turns a value into a result.",
                code: `void main() {
    int temperature = 22;

    if (temperature > 25) {
        IO.println("Hot");
    } else if (temperature > 15) {
        IO.println("Mild");
    } else {
        IO.println("Cold");
    }

    String day = "SAT";
    String kind = switch (day) {
        case "SAT", "SUN" -> "weekend";
        default -> "weekday";
    };
    IO.println(day + " is a " + kind);
}`,
                output: `Mild
SAT is a weekend`,
                notes: "Conditions are checked top to bottom and only the first match runs. The arrow form of switch returns a value, needs no break, and can match several cases at once.",
            },
            {
                id: "loops",
                title: "Loops",
                summary: "Loops repeat work: for when you count, for-each over a collection, while until something changes.",
                code: `void main() {
    for (int i = 1; i <= 3; i++) {
        IO.println("Lap " + i);
    }

    String[] fruits = {"apple", "pear", "fig"};
    for (String fruit : fruits) {
        IO.println(fruit);
    }

    int countdown = 3;
    while (countdown > 0) {
        IO.println(countdown + "...");
        countdown--;
    }
    IO.println("Go!");
}`,
                output: `Lap 1
Lap 2
Lap 3
apple
pear
fig
3...
2...
1...
Go!`,
                notes: "A for loop has three parts: start, keep-going condition, and step. The for-each loop visits every element without an index. A while loop keeps going as long as its condition is true, so make sure something inside changes it.",
            },
            {
                id: "methods",
                title: "Methods",
                summary: "A method is a named, reusable piece of code that can take inputs and return a result.",
                code: `int square(int n) {
    return n * n;
}

String greet(String name) {
    return "Hello, " + name + "!";
}

void main() {
    IO.println(square(7));
    IO.println(greet("Linus"));
}`,
                output: `49
Hello, Linus!`,
                notes: "The type before the name is what the method returns (void means nothing). The values in brackets are its parameters. Splitting a program into small methods with clear names makes it easier to read and test.",
            },
        ],
    },
    {
        id: "oop",
        title: "Objects",
        summary: "Classes, objects and the ideas that let you model the world in code: encapsulation, inheritance and polymorphism.",
        lessons: [
            {
                id: "classes",
                title: "Classes and objects",
                summary: "A class is a blueprint; an object is one thing built from it, with its own data.",
                code: `class Dog {
    String name;
    int age;

    void introduce() {
        IO.println("Woof, I'm " + name + " and I'm " + age);
    }
}

void main() {
    Dog rex = new Dog();
    rex.name = "Rex";
    rex.age = 3;
    rex.introduce();

    Dog fido = new Dog();
    fido.name = "Fido";
    fido.age = 5;
    fido.introduce();
}`,
                output: `Woof, I'm Rex and I'm 3
Woof, I'm Fido and I'm 5`,
                notes: "Dog describes what every dog has (fields) and can do (methods). new Dog() creates a separate object each time, so rex and fido keep their own name and age.",
            },
            {
                id: "constructors",
                title: "Constructors",
                summary: "A constructor runs when an object is created and makes sure it starts in a valid state.",
                code: `class Person {
    String name;
    int age;

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    Person(String name) {
        this(name, 0);   // reuse the other constructor
    }
}

void main() {
    Person alice = new Person("Alice", 30);
    Person baby = new Person("Sam");
    IO.println(alice.name + " is " + alice.age);
    IO.println(baby.name + " is " + baby.age);
}`,
                output: `Alice is 30
Sam is 0`,
                notes: "A constructor has the same name as the class and no return type. this.name means the field, name alone means the parameter. A class can have several constructors, and one can call another with this(...).",
            },
            {
                id: "encapsulation",
                title: "Encapsulation",
                summary: "Keep an object's data private and change it only through methods that enforce the rules.",
                code: `class BankAccount {
    private double balance;

    void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        balance += amount;
    }

    boolean withdraw(double amount) {
        if (amount > balance) return false;
        balance -= amount;
        return true;
    }

    double balance() {
        return balance;
    }
}

void main() {
    var account = new BankAccount();
    account.deposit(100);
    IO.println(account.withdraw(30));
    IO.println(account.withdraw(500));
    IO.println("Balance: " + account.balance());
}`,
                output: `true
false
Balance: 70.0`,
                notes: "Because balance is private, code outside the class cannot set it to a negative number by accident. Every change goes through deposit or withdraw, which check the rules first.",
            },
            {
                id: "inheritance",
                title: "Inheritance",
                summary: "A class can extend another to reuse its fields and methods, then add or change behaviour.",
                code: `class Vehicle {
    String name;

    Vehicle(String name) {
        this.name = name;
    }

    String describe() {
        return name + " moves";
    }
}

class Bicycle extends Vehicle {
    Bicycle() {
        super("Bicycle");
    }

    @Override
    String describe() {
        return super.describe() + " on two wheels";
    }
}

void main() {
    IO.println(new Vehicle("Cart").describe());
    IO.println(new Bicycle().describe());
}`,
                output: `Cart moves
Bicycle moves on two wheels`,
                notes: "Bicycle extends Vehicle, so it gets name and describe for free. super(...) calls the parent constructor, and super.describe() reuses the parent's version inside the override.",
            },
            {
                id: "polymorphism",
                title: "Polymorphism",
                summary: "One variable type, many behaviours: Java calls the method of the object's real class.",
                code: `class Animal {
    String sound() { return "..."; }
}

class Dog extends Animal {
    @Override String sound() { return "Woof"; }
}

class Cat extends Animal {
    @Override String sound() { return "Meow"; }
}

void main() {
    List<Animal> animals = List.of(new Dog(), new Cat(), new Animal());
    for (Animal animal : animals) {
        IO.println(animal.sound());
    }
}`,
                output: `Woof
Meow
...`,
                notes: "The list holds Animal references, but each call to sound() runs the version from the actual object: Dog, Cat or plain Animal. The loop doesn't need to know which is which.",
            },
            {
                id: "interfaces",
                title: "Interfaces",
                summary: "An interface is a contract: any class that implements it promises to provide its methods.",
                code: `interface Shape {
    double area();

    default String describe() {
        return getClass().getSimpleName() + " with area " + area();
    }
}

class Square implements Shape {
    double side;
    Square(double side) { this.side = side; }
    public double area() { return side * side; }
}

class Circle implements Shape {
    double radius;
    Circle(double radius) { this.radius = radius; }
    public double area() { return Math.round(Math.PI * radius * radius); }
}

void main() {
    List<Shape> shapes = List.of(new Square(3), new Circle(2));
    for (Shape shape : shapes) {
        IO.println(shape.describe());
    }
}`,
                output: `Square with area 9.0
Circle with area 13.0`,
                notes: "Shape says what every shape must do, not how. A class can implement many interfaces but extend only one class. A default method gives every implementer shared behaviour for free.",
            },
            {
                id: "abstract-classes",
                title: "Abstract classes",
                summary: "An abstract class is a partly finished class: it shares code but leaves some methods for subclasses.",
                code: `abstract class Employee {
    String name;
    Employee(String name) { this.name = name; }

    abstract double monthlyPay();

    void printPay() {
        IO.println(name + ": " + monthlyPay());
    }
}

class Salaried extends Employee {
    Salaried(String name) { super(name); }
    double monthlyPay() { return 3000; }
}

class Hourly extends Employee {
    int hours;
    Hourly(String name, int hours) { super(name); this.hours = hours; }
    double monthlyPay() { return hours * 20.0; }
}

void main() {
    new Salaried("Mia").printPay();
    new Hourly("Leo", 80).printPay();
}`,
                output: `Mia: 3000.0
Leo: 1600.0`,
                notes: "You cannot create an Employee directly, only its subclasses. printPay is written once in the parent; each subclass only fills in monthlyPay. Choose an interface when you just need a contract, an abstract class when you also want to share state or code.",
            },
        ],
    },
    {
        id: "library",
        title: "Standard library",
        summary: "The tools that ship with Java: collections, files, HTTP, threads and dates.",
        lessons: [
            {
                id: "collections",
                title: "Collections",
                summary: "Lists keep order, sets keep unique values, and maps look things up by key.",
                code: `void main() {
    List<String> names = new ArrayList<>();
    names.add("Ada");
    names.add("Linus");
    names.add("Ada");
    IO.println(names);

    Set<String> unique = new TreeSet<>(names);
    IO.println(unique);

    Map<String, Integer> ages = new HashMap<>();
    ages.put("Ada", 36);
    ages.put("Linus", 28);
    IO.println(ages.get("Ada"));
    IO.println(ages.getOrDefault("Grace", 0));
}`,
                output: `[Ada, Linus, Ada]
[Ada, Linus]
36
0`,
                notes: "ArrayList is the everyday list. A Set drops duplicates; TreeSet also keeps them sorted. HashMap stores key/value pairs, and getOrDefault avoids a null when a key is missing. Use List.of(...) or Map.of(...) when the contents never change.",
            },
            {
                id: "files",
                title: "Files",
                summary: "The Files class reads and writes whole files in a single call.",
                code: `void main() throws IOException {
    Path path = Path.of("notes.txt");

    Files.writeString(path, "first line" + System.lineSeparator() + "second line");

    List<String> lines = Files.readAllLines(path);
    IO.println("Lines: " + lines.size());
    IO.println("First: " + lines.getFirst());

    Files.delete(path);
    IO.println("Exists after delete: " + Files.exists(path));
}`,
                output: `Lines: 2
First: first line
Exists after delete: false`,
                notes: "Path points at a file, and Files does the work. writeString creates or replaces the file; readAllLines returns a List. File operations can fail, so main declares throws IOException.",
            },
            {
                id: "http",
                title: "HTTP",
                summary: "HttpClient makes web requests. Here it calls a tiny server that the same program starts.",
                code: `import com.sun.net.httpserver.HttpServer;
import java.net.http.*;

void main() throws Exception {
    // A one-route server on a free local port
    var server = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
    server.createContext("/hello", exchange -> {
        byte[] body = "Hi from the server".getBytes();
        exchange.sendResponseHeaders(200, body.length);
        exchange.getResponseBody().write(body);
        exchange.close();
    });
    server.start();

    var client = HttpClient.newHttpClient();
    var request = HttpRequest.newBuilder(
            URI.create("http://localhost:" + server.getAddress().getPort() + "/hello"))
        .build();
    var response = client.send(request, HttpResponse.BodyHandlers.ofString());

    IO.println("Status: " + response.statusCode());
    IO.println("Body: " + response.body());
    server.stop(0);
}`,
                output: `Status: 200
Body: Hi from the server`,
                notes: "HttpServer answers requests to /hello. HttpClient builds a GET request, sends it and reads the body as a String. Swap the URI for any real address, like https://example.com, to call the web.",
            },
            {
                id: "threads",
                title: "Threads",
                summary: "Run work at the same time with virtual threads, then collect the results in order.",
                code: `int slowSquare(int n) throws InterruptedException {
    Thread.sleep(100);   // pretend this takes a while
    return n * n;
}

void main() throws Exception {
    try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
        List<Future<Integer>> results = new ArrayList<>();
        for (int i = 1; i <= 3; i++) {
            int n = i;
            results.add(executor.submit(() -> slowSquare(n)));
        }
        for (Future<Integer> result : results) {
            IO.println(result.get());
        }
    }
}`,
                output: `1
4
9`,
                notes: "Each task runs on its own lightweight virtual thread, so the three 100 ms waits overlap instead of adding up. submit returns a Future, a promise of a result; get() waits for it. Reading the futures in order keeps the output predictable.",
            },
            {
                id: "dates",
                title: "Dates and times",
                summary: "java.time handles calendars, durations and formatting without surprises.",
                code: `void main() {
    LocalDate start = LocalDate.of(2026, 1, 15);
    LocalDate deadline = start.plusWeeks(6);

    IO.println(deadline);
    IO.println(deadline.getDayOfWeek());
    IO.println(Period.between(start, deadline).getDays() + " days after the 15th");

    var format = DateTimeFormatter.ofPattern("d MMMM yyyy", Locale.ENGLISH);
    IO.println(deadline.format(format));

    Duration meeting = Duration.ofMinutes(95);
    IO.println(meeting.toHours() + "h " + meeting.toMinutesPart() + "m");
}`,
                output: `2026-02-26
THURSDAY
11 days after the 15th
26 February 2026
1h 35m`,
                notes: "LocalDate is a calendar date with no time zone. Its methods return new objects, so start never changes. Period counts calendar units (here 1 month and 11 days, so getDays is 11); Duration counts exact time. Use LocalDate.now() for today's date.",
            },
        ],
    },
    {
        id: "modern",
        title: "Modern Java",
        summary: "Generics, lambdas, streams, records, enums and pattern matching: the features that make Java code short and safe.",
        lessons: [
            {
                id: "generics",
                title: "Generics",
                summary: "Generics let one class or method work with any type while the compiler still checks it.",
                code: `class Box<T> {
    private final T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}

<T> T firstOf(List<T> items) {
    return items.getFirst();
}

void main() {
    Box<Integer> number = new Box<>(42);
    Box<String> word = new Box<>("hello");

    int doubled = number.get() * 2;          // no cast needed
    IO.println(doubled);
    IO.println(word.get().toUpperCase());
    IO.println(firstOf(List.of("a", "b")));
}`,
                output: `84
HELLO
a`,
                notes: "T is a placeholder for a type chosen when you use the class. Box<Integer> only holds Integers, so get() is known to return one. You already use generics every time you write List<String>.",
            },
            {
                id: "lambdas",
                title: "Lambdas",
                summary: "A lambda is a short, unnamed function you can pass around like a value.",
                code: `void main() {
    List<String> names = new ArrayList<>(List.of("Linus", "Ada", "Grace"));

    names.sort((a, b) -> a.length() - b.length());
    IO.println(names);

    names.forEach(name -> IO.println("Hi " + name));

    Function<Integer, Integer> triple = n -> n * 3;
    IO.println(triple.apply(5));
}`,
                output: `[Ada, Linus, Grace]
Hi Ada
Hi Linus
Hi Grace
15`,
                notes: "Read name -> ... as: given name, do this. Methods like sort and forEach take lambdas, so you describe what to do without writing a whole class. Function<A, B> is the type of a lambda that takes an A and returns a B.",
            },
            {
                id: "streams",
                title: "Streams",
                summary: "Streams describe a pipeline of steps over a collection: filter, transform, then collect.",
                code: `void main() {
    List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

    int sumOfEvens = numbers.stream()
        .filter(n -> n % 2 == 0)
        .mapToInt(n -> n)
        .sum();
    IO.println("Sum of evens: " + sumOfEvens);

    List<String> words = List.of("java", "is", "fun");
    String sentence = words.stream()
        .map(String::toUpperCase)
        .collect(Collectors.joining(" "));
    IO.println(sentence);
}`,
                output: `Sum of evens: 12
JAVA IS FUN`,
                notes: "Each step returns a new stream, and nothing runs until the last step (sum, collect) asks for a result. String::toUpperCase is a method reference, a shorter way to write s -> s.toUpperCase().",
            },
            {
                id: "records",
                title: "Records",
                summary: "A record is a one-line class for plain data, with constructor, getters, equals and toString built in.",
                code: `record Point(int x, int y) {
    Point {
        if (x < 0 || y < 0) throw new IllegalArgumentException("No negatives");
    }

    double distanceFromOrigin() {
        return Math.sqrt(x * x + y * y);
    }
}

void main() {
    var p = new Point(3, 4);
    IO.println(p);
    IO.println(p.x() + ", " + p.y());
    IO.println(p.distanceFromOrigin());
    IO.println(p.equals(new Point(3, 4)));
}`,
                output: `Point[x=3, y=4]
3, 4
5.0
true`,
                notes: "Record fields are final, so a Point never changes after it is made. The compact constructor (Point { ... }) is the place to validate. Two records with the same values are equal.",
            },
            {
                id: "enums",
                title: "Enums",
                summary: "An enum is a fixed set of named values, and each value can carry its own data.",
                code: `enum Planet {
    MERCURY(0.38), EARTH(1.0), MARS(0.38), JUPITER(2.53);

    final double gravity;
    Planet(double gravity) { this.gravity = gravity; }
}

void main() {
    double weightOnEarth = 70;
    for (Planet planet : Planet.values()) {
        IO.println(planet + ": " + Math.round(weightOnEarth * planet.gravity) + " kg");
    }

    Planet home = Planet.valueOf("EARTH");
    String note = switch (home) {
        case EARTH -> "home";
        case MARS -> "maybe one day";
        default -> "just visiting";
    };
    IO.println(note);
}`,
                output: `MERCURY: 27 kg
EARTH: 70 kg
MARS: 27 kg
JUPITER: 177 kg
home`,
                notes: "Use an enum instead of loose strings or numbers when a value can only be one of a known list. values() lists them all, valueOf turns text back into one, and switch can check them.",
            },
            {
                id: "pattern-matching",
                title: "Pattern matching",
                summary: "switch can check an object's type and pull out its fields in one step.",
                code: `sealed interface Shape permits Circle, Rectangle {}
record Circle(double radius) implements Shape {}
record Rectangle(double width, double height) implements Shape {}

double area(Shape shape) {
    return switch (shape) {
        case Circle(double r) -> Math.PI * r * r;
        case Rectangle(double w, double h) -> w * h;
    };
}

void main() {
    IO.println(area(new Rectangle(3, 4)));
    IO.println(Math.round(area(new Circle(1)) * 100) / 100.0);

    Object value = 42;
    if (value instanceof Integer n && n > 40) {
        IO.println("Big number: " + n);
    }
}`,
                output: `12.0
3.14
Big number: 42`,
                notes: "sealed lists every allowed Shape, so the compiler knows the switch covers them all and needs no default. Circle(double r) matches a Circle and names its radius r. instanceof can test a type and create a variable at the same time.",
            },
            {
                id: "annotations",
                title: "Annotations",
                summary: "Annotations attach extra information to code for the compiler, tools or your own program.",
                code: `@Retention(RetentionPolicy.RUNTIME)
@interface Command {
    String value();
}

class Tools {
    @Command("greet") void greet() { IO.println("Hello!"); }
    @Command("bye")   void bye()   { IO.println("Goodbye!"); }

    @Override
    public String toString() { return "Tools"; }
}

void main() throws Exception {
    var tools = new Tools();
    for (String name : List.of("greet", "bye")) {
        for (Method method : Tools.class.getDeclaredMethods()) {
            Command command = method.getAnnotation(Command.class);
            if (command != null && command.value().equals(name)) {
                method.invoke(tools);
            }
        }
    }
}`,
                output: `Hello!
Goodbye!`,
                notes: "@Override asks the compiler to check that you really are overriding a method. @Command is a custom annotation; RUNTIME retention keeps it available while the program runs, so main can find methods by their label and call them.",
            },
            {
                id: "reflection",
                title: "Reflection",
                summary: "Reflection lets a program look at classes and call methods it only knows by name.",
                code: `void main() throws Exception {
    Class<?> type = Class.forName("java.lang.String");
    IO.println(type.getSimpleName());

    Method substring = type.getMethod("substring", int.class, int.class);
    Object result = substring.invoke("Hello, World!", 7, 12);
    IO.println(result);
}`,
                output: `String
World`,
                notes: "Class.forName finds a class from its name, getMethod finds one of its methods, and invoke calls it. Frameworks such as Spring and JUnit rely on this. In everyday code prefer normal method calls: they are faster and checked by the compiler.",
            },
        ],
    },
    {
        id: "exceptions",
        title: "Exceptions",
        summary: "How Java signals that something went wrong, and how to recover or clean up when it does.",
        lessons: [
            {
                id: "try-catch",
                title: "Try and catch",
                summary: "Wrap code that might fail in try, and handle the failure in catch.",
                code: `int parse(String text) {
    try {
        return Integer.parseInt(text);
    } catch (NumberFormatException e) {
        IO.println("Not a number: " + text);
        return 0;
    }
}

void main() {
    IO.println(parse("42"));
    IO.println(parse("forty-two"));

    try {
        int result = 10 / 0;
    } catch (ArithmeticException e) {
        IO.println("Cannot divide: " + e.getMessage());
    }
}`,
                output: `42
Not a number: forty-two
0
Cannot divide: / by zero`,
                notes: "When a line inside try throws an exception, Java skips the rest of the try block and jumps to the first catch that matches its type. Without a matching catch the program would stop with an error.",
            },
            {
                id: "finally",
                title: "Finally",
                summary: "A finally block always runs, whether the try succeeded or failed.",
                code: `void attempt(boolean fail) {
    try {
        IO.println("Start");
        if (fail) throw new IllegalStateException("Boom");
        IO.println("Success");
    } catch (IllegalStateException e) {
        IO.println("Caught: " + e.getMessage());
    } finally {
        IO.println("Clean up");
    }
}

void main() {
    attempt(false);
    attempt(true);
}`,
                output: `Start
Success
Clean up
Start
Caught: Boom
Clean up`,
                notes: "Clean up runs on both paths. Use finally to release things like locks or connections. For anything you open and close, try-with-resources (two lessons on) is usually shorter.",
            },
            {
                id: "custom-exceptions",
                title: "Custom exceptions",
                summary: "Create your own exception type to describe a specific problem in your program.",
                code: `class InsufficientFundsException extends Exception {
    InsufficientFundsException(double missing) {
        super("Missing " + missing);
    }
}

double withdraw(double balance, double amount) throws InsufficientFundsException {
    if (amount > balance) {
        throw new InsufficientFundsException(amount - balance);
    }
    return balance - amount;
}

void main() {
    try {
        IO.println(withdraw(100, 40));
        IO.println(withdraw(100, 150));
    } catch (InsufficientFundsException e) {
        IO.println("Declined. " + e.getMessage());
    }
}`,
                output: `60.0
Declined. Missing 50.0`,
                notes: "Extending Exception makes it a checked exception: any method that can throw it must say so with throws, and callers must handle it. Extend RuntimeException instead for programming mistakes that callers shouldn't have to check.",
            },
            {
                id: "try-with-resources",
                title: "Try-with-resources",
                summary: "Resources opened in try (...) are closed automatically, even when something fails.",
                code: `class Connection implements AutoCloseable {
    Connection() { IO.println("Open"); }
    void send(String message) { IO.println("Send: " + message); }
    @Override public void close() { IO.println("Closed"); }
}

void main() {
    try (var connection = new Connection()) {
        connection.send("hello");
        throw new RuntimeException("Network dropped");
    } catch (RuntimeException e) {
        IO.println("Error: " + e.getMessage());
    }
}`,
                output: `Open
Send: hello
Closed
Error: Network dropped`,
                notes: "Anything that implements AutoCloseable, such as files, readers and database connections, can go in the brackets after try. close() runs as soon as the block ends, before the catch, so nothing is left open.",
            },
        ],
    },
]

export function findSection(id: string | undefined): Section | undefined {
    return sections.find((section) => section.id === id)
}

export const lessonCount = sections.reduce((total, section) => total + section.lessons.length, 0)
