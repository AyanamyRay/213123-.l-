class Figure {
    constructor(name = 'Shape') {
        this.name = name;
    }
    getArea() {
        return 0;
    }
    getInfo() {
        return `${this.name} with area: ${this.getArea()}`;
    }
}
class Circle extends Figure {
    constructor(radius) {
        super('Circle');
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius ** 2;
    }
}
const myCircle = new Circle(5);
console.log(myCircle.getInfo());
console.log(`Circle area: ${myCircle.getArea().toFixed(2)}`);

class Transport {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    startEngine() {
        console.log(`${this.brand} starts engine.`);
    }
}
class Car extends Transport {
    constructor(brand, year, doorsCount) {
        super(brand, year);
        this.doorsCount = doorsCount;
    }
    honk() {
        console.log(`${this.brand} honks: Beep-beep!`);
    }
}
class Bike extends Transport {
    constructor(brand, year, hasBasket) {
        super(brand, year);
        this.hasBasket = hasBasket;
    }
    ringBell() {
        console.log(`${this.brand} rings bell: Ding-ding!`);
    }
}
const car = new Car('Toyota', 2020, 4);
const bike = new Bike('Giant', 2023, true);
car.startEngine();
car.honk();
console.log(`Car: ${car.brand}, year: ${car.year}, doors: ${car.doorsCount}`);
bike.startEngine();
bike.ringBell();
console.log(`Bike: ${bike.brand}, year: ${bike.year}, basket: ${bike.hasBasket ? 'yes' : 'no'}`);

class Employee {
    constructor(name, baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }
    calculateSalary() {
        return this.baseSalary;
    }
}
class Manager extends Employee {
    constructor(name, baseSalary, bonus) {
        super(name, baseSalary);
        this.bonus = bonus;
    }
    calculateSalary() {
        return this.baseSalary + this.bonus;
    }
}
class Developer extends Employee {
    constructor(name, baseSalary, hoursWorked, hourlyRate) {
        super(name, baseSalary);
        this.hoursWorked = hoursWorked;
        this.hourlyRate = hourlyRate;
    }
    calculateSalary() {
        return this.baseSalary + (this.hoursWorked * this.hourlyRate);
    }
}
const emp = new Employee('John Smith', 50000);
const manager = new Manager('Anna Johnson', 70000, 15000);
const dev = new Developer('Peter Brown', 60000, 10, 1000);
console.log(`${emp.name}: ${emp.calculateSalary()} USD`);
console.log(`${manager.name}: ${manager.calculateSalary()} USD`);
console.log(`${dev.name}: ${dev.calculateSalary()} USD`);

class Animal {
    constructor(name) {
        this.name = name;
    }
    sound() {
        console.log(`${this.name} makes sound.`);
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    sound() {
        console.log(`${this.name} meows: Meow-meow!`);
    }
    scratch() {
        console.log(`${this.name} scratches.`);
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    sound() {
        console.log(`${this.name} barks: Woof-woof!`);
    }
    fetch() {
        console.log(`${this.name} fetches stick.`);
    }
}
class Cow extends Animal {
    constructor(name) {
        super(name);
    }
    sound() {
        console.log(`${this.name} moos: Moo-oo!`);
    }
    giveMilk() {
        console.log(`${this.name} gives milk.`);
    }
}
const cat = new Cat('Whiskers');
const dog = new Dog('Buddy');
const cow = new Cow('Bessie');
cat.sound();
dog.sound();
cow.sound();
cat.scratch();

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
    getInfo() {
        return `Rectangle ${this.width}x${this.height}, area: ${this.getArea()}, perimeter: ${this.getPerimeter()}`;
    }
}
class Square extends Rectangle {
    constructor(sideLength) {
        super(sideLength, sideLength);
        this.sideLength = sideLength;
    }
    getInfo() {
        return `Square with side ${this.sideLength}, area: ${this.getArea()}, perimeter: ${this.getPerimeter()}`;
    }
}
const rect = new Rectangle(5, 8);
const square = new Square(6);
console.log(rect.getInfo());
console.log(square.getInfo());

class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getDescription() {
        return `"${this.title}" by ${this.author}, ${this.year}`;
    }
}
class Fiction extends Book {
    constructor(title, author, year, genre) {
        super(title, author, year);
        this.genre = genre;
    }
    getDescription() {
        return `${super.getDescription()} (Fiction, genre: ${this.genre})`;
    }
}
class NonFiction extends Book {
    constructor(title, author, year, subject) {
        super(title, author, year);
        this.subject = subject;
    }
    getDescription() {
        return `${super.getDescription()} (Non-fiction, subject: ${this.subject})`;
    }
}
const fictionBook = new Fiction('Harry Potter', 'J. Rowling', 1997, 'fantasy');
const nonFictionBook = new NonFiction('Brief History of Time', 'S. Hawking', 1988, 'physics');
console.log(fictionBook.getDescription());
console.log(nonFictionBook.getDescription());

class Product {
    constructor(name, basePrice) {
        this.name = name;
        this.basePrice = basePrice;
    }
    getPrice() {
        return this.basePrice;
    }
    getInfo() {
        return `${this.name}: ${this.getPrice()} USD`;
    }
}
class DiscountedProduct extends Product {
    constructor(name, basePrice, discountPercent) {
        super(name, basePrice);
        this.discountPercent = discountPercent;
    }
    getPrice() {
        const discountAmount = (this.basePrice * this.discountPercent) / 100;
        return this.basePrice - discountAmount;
    }
}
class PremiumProduct extends Product {
    constructor(name, basePrice, premiumMarkup) {
        super(name, basePrice);
        this.premiumMarkup = premiumMarkup;
    }
    getPrice() {
        return this.basePrice + this.premiumMarkup;
    }
}
const regular = new Product('T-shirt', 1000);
const discounted = new DiscountedProduct('T-shirt Sale', 1000, 20);
const premium = new PremiumProduct('T-shirt Premium', 1000, 500);
console.log(regular.getInfo());
console.log(discounted.getInfo());
console.log(premium.getInfo());

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    introduce() {
        console.log(`My name is ${this.name}, I am ${this.age} years old.`);
    }
}
class Student extends Person {
    constructor(name, age, studentId, major) {
        super(name, age);
        this.studentId = studentId;
        this.major = major;
    }
    introduce() {
        super.introduce();
        console.log(`I am a student. ID: ${this.studentId}, major: ${this.major}.`);
    }
    study() {
        console.log(`${this.name} studies hard.`);
    }
}
class Teacher extends Person {
    constructor(name, age, employeeId, subject) {
        super(name, age);
        this.employeeId = employeeId;
        this.subject = subject;
    }
    introduce() {
        super.introduce();
        console.log(`I am a teacher. ID: ${this.employeeId}, subject: ${this.subject}.`);
    }
    teach() {
        console.log(`${this.name} teaches lesson.`);
    }
}
const student = new Student('Anna', 20, 'S12345', 'Computer Science');
const teacher = new Teacher('Maria', 35, 'T9876', 'Mathematics');
student.introduce();
student.study();
console.log('---');
teacher.introduce();
teacher.teach();

class Animal2 {
    constructor(name) {
        this.name = name;
    }
    breathe() {
        console.log(`${this.name} breathes.`);
    }
}
class Mammal extends Animal2 {
    constructor(name, hasFur) {
        super(name);
        this.hasFur = hasFur;
    }
    feedMilk() {
        console.log(`${this.name} feeds milk to babies.`);
    }
}
class Dog2 extends Mammal {
    constructor(name, breed) {
        super(name, true);
        this.breed = breed;
    }
    bark() {
        console.log(`${this.name} barks: Woof-woof!`);
    }
    breathe() {
        console.log(`${this.name} (${this.breed}) breathes like a dog.`);
    }
}
const myDog = new Dog2('Rex', 'Shepherd');
myDog.breathe();
myDog.feedMilk();
myDog.bark();
console.log(`Has fur? ${myDog.hasFur ? 'yes' : 'no'}`);

class Shape {
    constructor(name = 'Shape') {
        if (this.constructor === Shape) {
            throw new Error('Cannot create instance of abstract class Shape');
        }
        this.name = name;
    }
    getArea() {
        throw new Error('Method getArea() must be implemented in subclass');
    }
    getInfo() {
        return `${this.name} with area: ${this.getArea()}`;
    }
}
class Triangle extends Shape {
    constructor(base, height) {
        super('Triangle');
        this.base = base;
        this.height = height;
    }
    getArea() {
        return (this.base * this.height) / 2;
    }
}
class Rectangle2 extends Shape {
    constructor(width, height) {
        super('Rectangle');
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
}
try {
} catch (e) {
    console.log('Expected error:', e.message);
}
const triangle = new Triangle(10, 5);
const rectangle2 = new Rectangle2(4, 7);
console.log(triangle.getInfo());
console.log(rectangle2.getInfo());