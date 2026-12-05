// Timers and Intervals - 
// setTimeout and clearTimeout:
// setTimeout runs a specific piece of code exactly once after a specified waiting period.
// The delay time is written in milliseconds (1 second = 1000 milliseconds).

// const alertBtn = document.querySelector("#alertBtn");
// const cancelBtn = document.querySelector("#cancelAlertBtn");
// const statusText = document.querySelector("#timerStatus");

// let notificationTimer;                            // Variable to store the timer ID globally

// alertBtn.addEventListener("click", function() {
//     statusText.textContent = "Notification scheduled in 3 seconds...";

//     // 1. Start the timeout and store its unique ID identifier
//     notificationTimer = setTimeout(function() {
//         statusText.textContent = "⏰ Time's up! Here is your alert.";
//         alert("This message appeared after a 3-second delay!");
//         }, 3000); 
// });

// 2. Use clearTimeout to cancel it before the 3 seconds finish
// cancelBtn.addEventListener("click", function() {
//     clearTimeout(notificationTimer);
//     statusText.textContent = "❌ Notification canceled successfully.";
// });

// Real-life uses: Show a message after 3s, Auto-hide a notification, Digital clock / countdown, Auto-sliding image slider, Typing animation;

// const toggleBtn = document.querySelector("#toggleBtn");
// const statustxt = document.querySelector("#statusText");

// let timerId = null;                 // 1. This keeps track of whether a timer is active

// toggleBtn.addEventListener("click", function(){
  
//     // 2. IF A TIMER IS ALREADY RUNNING: Cancel it!
//     if (timerId !== null) {
//         clearTimeout(timerId);                                   // Stops the background countdown
//         timerId = null;                                          // Resets our tracker back to empty
    
//         statustxt.textContent = "Status: Canceled! ❌";
//         toggleBtn.textContent = "Start Timer (5s)";
//         toggleBtn.style.backgroundColor = "";                   // Resets button color
//         return;                                                 // Exit early so we don't start a new timer
//     }

//     // 3. IF NO TIMER IS RUNNING: Start a new one!
//     statustxt.textContent = "Status: Counting down... ⏳";
//     toggleBtn.textContent = "Cancel Timer";
//     toggleBtn.style.backgroundColor = "lightcoral";

//     timerId = setTimeout(function() {
//         statustxt.textContent = "Status: Finished! 🎉 Time's up.";
//         toggleBtn.textContent = "Start Timer (5s)";
//         toggleBtn.style.backgroundColor = "";
//         timerId = null;                                         // Reset tracker because the job is done!
//         alert("5 seconds finished!");
//     }, 5000);

// });


// setInterval vs. clearInterval: 
// Unlike timeouts, setInterval acts like a loop on a strict schedule. It executes a function repeatedly over and over again at every specified time interval gap.

// const otpInp= document.querySelector("#otpInput");
// const timer= document.querySelector("#timerDisplay");
// const verifyBtn= document.querySelector("#verifyBtn");
// const resendBtn= document.querySelector("#resendBtn");
// const numericOTPRegex= /^[0-9]{6}$/;

// let countdown = null;
// let timeLeft= 20;

// function startTimer(){
//     // Reset initial values -
//     timeLeft = 20;
//     timer.textContent= `Time Remaining: ${timeLeft} s`;
//     timer.style.color= "crimson";
//     resendBtn.disabled= true;
//     resendBtn.style.cursor= "not-allowed";
//     resendBtn.style.background = "gray";
//     verifyBtn.disabled = false;
//     verifyBtn.style.background = "green";
//     verifyBtn.style.cursor = "pointer";

//     countdown= setInterval(function(){
//         timeLeft--;
//         timer.textContent= `Time remaining: ${timeLeft} s`;

//         if(timeLeft<=0){
//             clearInterval(countdown);
//             countdown= null;

//             timer.textContent= "❌ OTP Expired! Please request a new one.";
//             verifyBtn.disabled= true;
//             verifyBtn.style.background= "gray";
//             verifyBtn.style.cursor= "not-allowed";

//             resendBtn.disabled= false;
//             resendBtn.style.cursor= "pointer";
//             resendBtn.style.background= "#007bff";
//         }
//     }, 1000);
// }

// startTimer();

// resendBtn.addEventListener("click", function(){
//     alert("New OTP sent successfully");
//     startTimer();
// });

// verifyBtn.addEventListener("click", function(){
//     const enteredvalue= otpInp.value.trim();
//     if(!numericOTPRegex.test(enteredvalue)){
//         alert("❌ Invalid Code Format! Please enter a numeric code containing exactly 6 digits.")
//         otpInp.value= "";
//         return;
//     }
//     if(otpInp.value.length === 6){
//         clearInterval(countdown);
//         timer.textContent= "🎉 Verification Successful!";
//         timer.style.color= "green";
//     }
// });                                          // OTP Project;



// JSON - 
// JSON.stringify(): converts object and arrays into strings;
// JSON.parse(): converts the converted data of object and array into string back to there original form;
// let user = { name: "Shivansh", age: 20 };
// let jsonString = JSON.stringify(user);
// let backToObject = JSON.parse(jsonString);



// localStorage - 1) Stores data in the browser permanently (until you clear it);  2) Data stays even after closing the tab/browser.
// 3) Maximum ~5–10 MB;            4) Same-origin only.
// localStorage.setItem("name", "Shivansh");                                 //saves item in the storage;
// localStorage.setItem("user", JSON.stringify({name: "Shivansh", age: 20}));
// localStorage.setItem("name", "Dibbu");                                    //we can update the value same way using setItem;
// console.log(localStorage.getItem("name"));                                //fetch the item using getItem;
// console.log(JSON.parse(localStorage.getItem("user")));                    //fetched item using JSON;

// localStorage.clear();
// console.log(localStorage);                                               // output - Storage {length: 0};


// Real Use Cases: 1) Remember dark mode preference;  2) Save cart items;   3) Remember “Login me” / stay logged in (simple cases)
// 4) Save form data so user doesn’t lose it on refresh



// sessionStorage - 1) Almost same as localStorage, but: (i) Data is deleted when the tab is closed;  (ii) Each tab has its own sessionStorage.
// sessionStorage.setItem("token", "abc123");
// console.log(sessionStorage.getItem("token"));
// sessionStorage.removeItem("token");
// sessionStorage.clear();

// Real Use Cases: 1) Temporary data for current tab only;    2) Multi-step forms (data dies when tab closes).



// Cookies - 1) Older way to store small data;        2) Can be set from frontend or backend.
// 3) Automatically sent to the server with every request (very important difference);   4) Size limit is very small (~4 KB);   5) Can have expiry date.

// Real use cases: 1) Authentication tokens / session IDs (most common);  2) Tracking (Google Analytics etc.);  
// 3)Remember user preferences (with backend involvement);      4) Language / theme settings (sometimes).

// Set cookie (frontend)
// document.cookie = "username=Shivansh; expires=Fri, 31 Dec 2026 23:59:59 GMT; path=/";
// console.log(document.cookie);

// // Delete cookie (set expiry in the past)
// document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
// console.log(document.cookie);


// Closures example - 
// function getCount(){
//     let count = 0;
    
//     return{
//         increment: ()=>{
//             count++;
//             return count;
//         },
//         decrement: ()=>{
//             count-- ;
//             return count;
//         },
//         reset: ()=>{
//             count = 0;
//             return count;
//         },
//     }
// }
// let counter= getCount();
// console.log(counter.increment())
// console.log(counter.increment())
// console.log(counter.increment())
// console.log(counter.reset())
// console.log(counter.increment())
// console.log(counter.decrement());





// 'this' keyword in JS - 1) this refers to the object that is currently executing the function.
// Its value doesn't depends by where the function is defined, but by how and where it is called.


// Global scope -  In browser, global 'this' is the 'window' object. Everything at global level belongs to window.
console.log(this);


// Regular function -  A standalone regular function call — 'this' is window (or undefined in strict mode). Not very useful here.
function greet() {
    console.log(this);
}
greet();    // window object in browser


// Method — most common and useful : When a function is called as a method of an object, 'this' refers to that object. The object before the dot is 'this'.
// const person = {
//     name: "Shivansh",
//     greet: function() {
//         console.log(this.name);           // "Shivansh"
//     }
// };

// person.greet();                       // this = person object
// // OR 
// const car = {
//     brand: "Toyota",
//     speed: 0,
//     accelerate: function() {
//         this.speed += 10;                    // this = car
//         console.log(this.speed);
//     }
// };

// car.accelerate();                // 10
// car.accelerate();               // 20


// Event listeners : In a regular function event listener, this is the element the event is attached to.
document.querySelector("#demoBtn").addEventListener("click", function() {
    console.log(this);                                      // the button element
    this.style.backgroundColor = "red";                       // changes the clicked button
});


// Classes - Inside a class, 'this' refers to the instance being created or used. This is the most predictable use of 'this'.
class Person {
    constructor(name, age) {
        this.name = name;                        // this = the new object being created
        this.age = age;
    }

    greet() {
        console.log(`Hi I'm ${this.name} and I'm ${this.age} years old.`);                        // this = instance
    }
}

const p = new Person("Shivansh", 20);
p.greet();                                // Hi I'm Shivansh and I'm 20 years old.


// Arrow functions - lexical this: Arrow functions don't have their own 'this'. They inherit 'this' from wherever they were defined - their surrounding lexical scope.
const person1 = {
    name: "Shivansh",
    greet: function() {
        console.log(this.name);                                       // "Shivansh" — method, this = person

        const inner = () => {
            console.log(this.name);                                  // "Shivansh" — arrow inherits from greet
        };
        inner();
    }
};
person1.greet();

// Compare with regular function — this would be lost:
const person2 = {
    name: "Shivansh",
    greet: function() {
        const inner = function() {
            console.log(this.name);                    // undefined — regular function, this = window => so window.name returns empty string thus blank space;
        };
        inner();
    }
};
person2.greet();

// Arrow function as method- common mistake : Never use arrow functions as object methods when you need this to refer to the object. Use regular functions for methods
const person3 = {
    name: "Shivansh",
    greet: () => {
        console.log(this.name);                      // undefined — arrow inherits global this, not person;
    }
};
person3.greet();                                    // undefined

// Practical rule for arrow vs regular: 1) Use regular function for object methods and event listeners where you need this to be the object/element.
// 2) Use arrow function for callbacks inside methods where you want to keep the outer this - 
// class Timer {
//     constructor() {
//         this.seconds = 0;
//     }

//     start() {
//         setInterval(() => {
//             this.seconds++ ;                        // arrow — inherits this from start method = Timer instance
//             console.log(this.seconds);
//         }, 1000);
//     }
// }

// 1. Instantiate the object block using the 'new' keyword
// const myTimerInstance = new Timer();

// 2. Call the execution method to start the timeline tracking loop!
// myTimerInstance.start();


// call, apply, bind — manually setting this : These three methods let you explicitly control what this is.

// call() — calls function immediately with specified this :-  First argument is this, rest are regular arguments passed one by one.
// functionName.call ( thisObject, parameter1, parameter2, parameter3 );
function greet(name, country) {
    console.log(`${name} from ${this.city}, ${country}`);
}

const cityName = { city: "Bhopal" };
greet.call( cityName , "Shivansh" , "India");                        // Shivansh from Bhopal, India


// apply — same as call but arguments passed as array : Only difference from call - arguments are in an array. Useful when you already have arguments in an array.
const city1 = { city: "Rewa"  }
greet.apply(city1, ["Shivansh", "India"]);                         // Shivansh from Rewa, India


// bind — doesn't call immediately, returns a new function with this permanently set :
// bind is used when you want to save a function for later use with a specific this.  
const greetPerson = greet.bind(cityName);
greetPerson("Shivansh", "India");                     // Shivansh from Bhopal, India
greetPerson("Vishal", "India");                      // Vishal from Bhopal, India


// Real Use cases - 
// call — borrowing methods : One function, used for multiple objects without duplicating it.
const student = { name: "Shivansh", marks: 85 };
const teacher = { name: "Mr Sharma", marks: 95 };

function showInfo() {
    console.log(`${this.name}: ${this.marks}`);
}

showInfo.call(student);             // Shivansh: 85
showInfo.call(teacher);             // Mr Sharma: 95;


// apply — spreading array as arguments:
const numbers = [5, 2, 8, 1, 9];
console.log(Math.max.apply(null, numbers));               // 9



// CLASS & OOP - OOP is a way of organizing code around objects that bundle data (properties) and behavior (methods) together.
// function BrandStyle(name, color){
//     this.name= name;
//     this.color= color;
// } 

// BrandStyle.prototype.greet= function(){
//     console.log(`This is "${this.name}" Pencil and it's of ${this.color} color`);
// }
// BrandStyle.prototype.write= function(){
//     let h2 = document.createElement("h2");
//     h2.textContent = this.name;
//     h2.addEventListener("mouseover", ()=> {
//         h2.style.color= this.color;
//     })
//     h2.addEventListener("mouseleave", ()=> {
//         h2.style.color= "";
//     })
//     document.body.append(h2);
// }

// let p1= new BrandStyle("Natraj", "Red");
// let p2= new BrandStyle("Doms", "Blue");

// p1.greet();
// p2.greet();

// p1.write();

// class CreatePen{
//     constructor(name, color){
//         this.name= name;
//         this.color= color;
//     }

//     aboutPen(){
//         const h2 = document.createElement("h2");
//         h2.textContent = `${this.name} ${this.color} pen`;
//         h2.addEventListener("mouseover", ()=> {
//             h2.style.color= this.color;
//         })
//         h2.addEventListener("mouseleave", ()=> {
//             h2.style.color= "";
//         })
//         document.body.append(h2);
//         }
// };

// let p1= new CreatePen("Hauser XO", "Blue");
// let p2= new CreatePen("Reynolds", "gray");

// p1.aboutPen();
// p2.aboutPen();
// console.log(p1);

// Inheritance- It allows one class to adopt all the variables and methods of another class automatically, so you don't have to re-write the same code again.
// class Parent{
//     constructor(name){
//         this.name= name;
//     }

//     greet(){
//         const h2= document.createElement("h2");
//         h2.textContent= `Hi, I'm ${this.name}`;
//         document.body.append(h2);
//     }
// };

// class Child extends Parent{
//     constructor(name, age){
//         super(name);
//         this.age= age;
//     }

//     showInfo(){
//         const h2= document.createElement("h2");
//         h2.textContent= `Hi, I'm ${this.name} and I'm ${this.age} years old`;
//         document.body.append(h2);
//     }

//     remove(){
//         document.querySelectorAll("h2").forEach(function(element){
//             element.remove();
//         })
//     }
// }

// const parent= new Parent("Ajay");
// parent.greet();
// const child1= new Child("Kajal", 21);
// const child2= new Child("Ankush", 20);
// child1.showInfo();
// child2.showInfo();
// child1.greet();


// class User{
//     constructor(name, age, email, userName){
//         this.name= name;
//         this.age= age;
//         this.email= email;
//         this.userName= userName;
//         this.role= "user";
//         this.element= null;
//     }

//     showInfo(){
//         this.element = document.createElement("h2");
//         this.element.textContent = `${this.userName}: I'm ${this.name}, ${this.age} years old, email: ${this.email}`;
//         document.body.append(this.element);
//     }

//     remove(){
//         if (this.element){
//             this.element.remove();
//             this.element = null;
//         }
//     }
// };

// class Admin extends User{
//     constructor(name, age, email, userName){
//         super(name, age, email, userName);
//         this.role= "Admin";
//     }

//     removeUser(user){
//         user.remove();
//     }
// };

// const u1= new User("Divya", 21, "dibi@gmail.com", "Divya123");
// const u2= new User("Ankush", 20, "anka@gmail.com", "Akka-don");
// const a1= new Admin("Shivansh", 20, "ImAdmin@gmail.com", "Admin1");
// u1.showInfo();
// u2.showInfo();
// a1.showInfo();
// u1.remove();
// a1.remove();


// Polymorphism - Polymorphism means “one name, many forms” means the same method name can work differently in different classes.
// theoretically there are two types - overriding and overloading. But in real JavaScript code, we only use Method Overriding.

// class Shape{
//     area(){
//         console.log("Which type of shape it is?");
//     }
// };
// class Rectangle extends Shape{
//     constructor(length, width){
//         super();
//         this.length = length;
//         this.width = width;
//     }
//     area(){
//         console.log(`The area of the given Rectangle is: ${this.length * this.width}`)
//     }
// }
// let rec= new Rectangle(20, 10);
// rec.area();

// class Circle extends Shape{
//     constructor(radius){
//         super();
//         this.radius = radius;
//     }
//     area(){
//         console.log(`The area of the given Circle is: ${Math.PI * this.radius * this.radius}`)
//     }
// }
// let circle= new Circle(6);
// circle.area();

// const shapeList= [new Rectangle(40, 20), new Circle(7)];
// shapeList.forEach(shape=>{
//     shape.area();
// })


// // next example - 
// class Vehicle{
//     start(){
//         console.log("This vehicle runs fast!")
//     }
// }
// class Car extends Vehicle{
//     start(){
//         super.start();
//         console.log("Car Started!");
//     }
// }
// class Bike extends Vehicle{
//     start(){
//         console.log("Bike Started!");
//     }
// }

// const vehicle1= new Car();
// vehicle1.start()
// const vehicle2= new Bike();
// vehicle2.start();


// Encapsulation - Encapsulation means bundling data and methods together and hiding the internal details from the outside.
// Meaning to protect the data so it cannot be changed directly from outside the class. Modern JavaScript uses Private Fields with the # symbol.

// class BankAccount{
//     #balance = 0;               // private field;

//     constructor(initialBalance){
//         this.#balance= initialBalance;
//     }

//     deposit(amount){
//         if(amount>0){
//             this.#balance += amount;
//         }
//     }

//     withdraw(amount){
//         if(amount > 0 && amount <= this.#balance){
//             this.#balance -= amount;
//         }
//     }

//     getBalance(){
//         return this.#balance;
//     }
// }

// const acc= new BankAccount(1000);
// acc.deposit(500);
// console.log(acc.getBalance());
// acc.withdraw(300);
// console.log(acc.getBalance());
// console.log(acc.#balance);             // Error: Private field

// next Example - 
// class User1{
//     #password;

//     constructor(name, password){
//         this.name= name;
//         this.#password= password;
//     }

//     checkPassword(input){
//         return this.#password === input;
//     }
// }
// const user1= new User1("Divya", "secret123");
// console.log(user1.name);
// console.log(user1.checkPassword("sec456"));               //false
// console.log(u1.#password);          // Error


// Getter & Setter - Getters and Setters let you control how properties are read and updated.
// Getter → runs when you read a property; Setter → runs when you assign a value to a property.

// class User2{
//     constructor(name, age){
//         this.name = name;
//         this._age = age;                     // _ means internal;
//     }

//     get age(){                              // getter
//         return this._age;
//     }

//     set age(value){
//         if(value<0){
//             console.log("Please do not Joke!")
//             return;
//         }
//         this._age = value;
//     }
// }
// const user2= new User2("Ankush", 20);
// console.log(user2.age);
// user2.age = 25;
// console.log(user2.age);
// user2.age = -9;
// console.log(user2.age);

// next Example - 
// class BankAccount{
//     #balance = 0;

//     get balance(){
//         return this.#balance;
//     }

//     set balance(amount){
//         if(amount>0){
//             this.#balance = amount;
//         }
//         else{
//             console.log("Invalid Amount");
//         }
//     }
// }
// const acc1 = new BankAccount();
// acc1.balance = 1000;
// console.log(acc1.balance);


// Static Methods - Static methods belong to the class itself, not to the instances (objects). You call them on the class, not on the object.

// class MathHelper{
//     static add(a, b){
//         return a+b;
//     }

//     static multiply(a, b){
//         return a*b;
//     }
// }
// console.log(MathHelper.add(2, 9));
// console.log(MathHelper.multiply(2, 9));
// const obj = new MathHelper();
// obj.add(2, 3);                           // Error (not available on instance)

// new Example - 
// class User3{
//     static count = 0;

//     constructor(name){
//         this.name = name;
//         User3.count++;
//     }

//     static getCount(){
//         return User3.count;
//     }
// }
// const user3 = new User3("Ankush");
// const user4 = new User3("Ankit");
// console.log(User3.getCount());


// Private Methods - Private methods are methods that can only be used inside the class. They cannot be called from outside and We create them using #.
// It helps in abstraction and it can be called by other methods of class.
// Abstraction means hiding complex details and showing only the necessary parts. Simply, You don’t need to know how something works internally, you just use it.

// class CoffeeMachine{
//     #waterAmount = 0;

//     fillWater(amount){
//         this.#waterAmount += amount;
//     }

//     makeCoffee(){
//         if(this.#waterAmount < 50){
//             console.log("Don't Joke!");
//             return;
//         }

//         this.#boilWater();
//         this.#brew();
//         console.log("Coffee is Ready!");
//     }

//     // Private Methods (Abstraction)
//     #boilWater(){
//         console.log("Boiling Water...")
//     }

//     #brew(){
//         console.log("Brewing Coffee...")
//     }
// }
// const machine = new CoffeeMachine();
// machine.fillWater(100);
// machine.makeCoffee();

// Composition = “Has-a” relationship. Instead of inheriting everything, you put an object inside another object.
// class Engine{
//     start(){
//         console.log("Engine Started!")
//     }
// }
// class Car{
//     constructor(){
//         this.engine = new Engine();                // Car HAS an Engine
//     }

//     startCar(){
//         this.engine.start();
//     }
// }

// const c1 = new Car();
// c1.startCar();                                     // Here Car does not inherit from Engine. It contains an Engine.



// Asynchronous JS :
// Synchronous vs asynchronous - Synchronous code runs line by line. Each line waits for the previous one to finish.
// Asynchronous code starts a slow task (a timer, a network request, a file read), lets the rest of the program keep running, and handles the result when it’s ready.
// Need of Asynchronous - JavaScript runs on a single thread. It can do only one thing at a time.
// If everything was synchronous then whenever JS faced a slow task (like fetching data from server, etc.), the entire website would freeze until that task finished. 
// So by using async JS - The program doesn’t wait. It continues running, and when the slow task finishes, the result is handled.

// Real Uses of Async - Fetching data from an API, Timers (setTimeout, setInterval), Reading files, Database queries, User input events.

// console.log("start");
// setTimeout(function(){
//     console.log("HeyHey!")
// }, 3000);
// console.log("end");

// Callbacks - A callback is a function that you pass into another function, to be called later.
// function greet1(name, callback){
//     console.log(`Hello ${name}`)
//     callback();
// }
// function sayBye(){
//     console.log("GoodBye!");
// }
// function askQuestion(){
//     console.log("How are you doing today?")
// }
// greet1("Shivansh", sayBye);
// greet1("Shivansh", askQuestion);

// another example - 
// function fetchUserData(userName, callbackFunction){
//     console.log(`⏳ Searching database for ${userName}...`)

//     setTimeout(()=>{
//         const userData = {
//             name: userName,
//             role: "Frontend Developer"
//         }

//         callbackFunction(userData);
//     }, 3000);
// };
// function displayProfie(user){
//     console.log(`Profile Loaded: ${user.name}, ${user.role}`);
// }

// fetchUserData("Shivansh", displayProfie);
// console.log("The page is running even though the data is fetching");

// function getUser(id, callback) {
//     setTimeout(() => callback({ id, name: "Shivansh" }), 1000);
// }

// getUser(1, (user) => console.log(user));

// simplified - 
// function getUser1(id, callback){
//     setTimeout(function(){
//         callback({id, name: "Shivansh"})
//     }, 2000)
// }
// getUser1(1, function(user){
//     console.log(user);
// })

// Callback hell - Callback Hell is just deeply nested callbacks (one inside another). It is the main reason Promises and Async/Await were introduced. ex - 
// function getProfile(username, callback){
//     console.log("Fetching Profile data...");
//     setTimeout(()=>{
//         callback({_id: 121, username, age:22, email:"ankahunmein@gmail.com"})
//     }, 2000)
// }
// function getAllPosts(id, callback){
//     console.log("Fetching All Posts...")
//     setTimeout(()=>{
//         callback({_id: id, posts: ["Hey", "What'cha doing?", "Everything's okay?", "TimePass Posts", "Kya haal chal?"]})
//     }, 3000)
// }
// function getSavedPosts(id, callback){
//     console.log("Fetching saved posts...");
//     setTimeout(()=>{
//         callback({_id: id, saved: [2, 6, 14, 43]})
//     }, 3000)
// }

// getProfile("Ankush", function(data){
//     console.log(data);
//     getAllPosts(data._id, function(posts){
//         console.log(posts);
//         getSavedPosts(data._id, function(saved){
//             console.log(saved);
//         })
//     })
// })



// Promises - A promise is an object representing a value that isn’t available yet but will be (or will fail).
// Why Promises? - Callbacks become messy when nested. Promises give a clearer way to handle success and failure.
// Promise States - A Promise can be in one of three states: 1) Pending - Initial state (neither success nor failure);
// 2) Fulfilled- Operation completed successfully; 3) Rejected - Operation failed. Once a promise is fulfilled or rejected, it is settled and cannot change.
// Creating a Promise - 
// const orderPizza = new Promise(function(resolve, reject){
//     let shopIsOpen = true;

//     console.log("🍕 Placing your pizza order...");

//     setTimeout(()=>{
//         if(shopIsOpen){
//             resolve("Hot Pizza delivered! 🥳")
//         }
//         else{
//             reject("Sorry, the shop is closed. 😢")
//         }
//     }, 3000)
// })

// // Consuming a Promise - 
// orderPizza.then((successMessage)=>{
//     // Catches whatever was passed inside resolve()
//     console.log("SUCCESS:", successMessage);
// }).catch((errorMessage)=>{
//     // Catches whatever was passed inside reject()
//     console.log("FAILED:", errorMessage);
// });

// another example - 
// const fetchData = new Promise(function(resolve, reject){
//     let serverOnline = false;
//     console.log("🔄 Showing loading spinner...");
//     setTimeout(()=>{
//         if(serverOnline){
//             resolve("User Profile Loaded!")
//         }
//         else{
//             reject("Network Error 404")
//         }
//     }, 3000)
// })
// fetchData.then((data)=>{
//     console.log("✅ Success:", data);
// }).catch((err)=>{
//     console.log("❌ Error:", err);
// }).finally(()=>{
//     // Runs EVERY time, whether it succeeded or failed!
//     console.log("🛑 Hiding loading spinner.");
// });
// finally : .finally() runs automatically at the very end after promise is settled — it simply executes cleanup code after the waiting is over.


// Promise Chaining - Promise chaining connects multiple asynchronous tasks in a clean, step-by-step sequence by returning a new Promise (or value) inside 
// each .then() while letting a single .catch() at the bottom handle errors from any step. We can chain multiple .then() calls. ex - 
// function getProfile(username){
//     return new Promise(function(resolve){
//         console.log("Fetching Profile data...");
//         setTimeout(()=>{
//             resolve({_id: 121, username, age:22, email:"ankahunmein@gmail.com"})
//         }, 2000)
//     })
// }
// function getAllPosts(id){
//     return new Promise(function(resolve){
//         console.log("Fetching All Posts...");
//         setTimeout(()=>{
//             resolve({_id: id, posts: ["Hey", "What'cha doing?", "Everything's okay?", "TimePass Posts", "Kya haal chal?"]});
//         }, 3000)
//     });
// }
// function getSavedPosts(id){
//     return new Promise(function(resolve){
//         console.log("Fetching saved posts...");
//         setTimeout(()=>{
//             resolve({_id: id, saved: [2, 6, 14, 43]})
//         }, 3000)
//     })
// }

// getProfile("Ankit").then((data)=>{
//     console.log(data);
//     return getAllPosts(data._id);
// }).then((posts)=>{
//     console.log(posts);
//     return getSavedPosts(posts._id);
// }).then((saved)=>{
//     console.log(saved);
// }).catch((err)=>{
//     console.log("Error fetching data:", err)
// }).finally(()=>{
//     console.log("All done!")
// })


// Important Promise methods - 
// 1) Promise.all() : Waits for all promises to succeed. Fails if any one fails. Use: Independent requests you need all of.
// 2) Promise.race() : Returns the result of the first settled promise (success or fail). Use: Timeouts.
// 3) Promise.allSettled() : Waits for all promises to settle (whether success or fail) and gives the status of each. Use: You want every outcome, even failures.
// 4) Promise.any() : Returns the first successful promise. Ignores failures unless all fail. Use: Fastest successful source.



// Async/Await : async/await is modern syntax built on top of Promises. It makes asynchronous code look and behave more like synchronous code.
// 1) async keyword : When you put async before a function, that function always returns a Promise.
// async function greet2(){
//     return "Hello from async!";
// }

// greet2().then(result => console.log(result));
// Even if we return a normal value, JavaScript wraps it in a resolved Promise.

// 2) await keyword : await can only be used inside an async function. 
// It pauses the execution of the async function until the Promise is settled, then returns the result.
// const somePromise = new Promise((resolve)=>{
//     setTimeout(()=>{
//         console.log("Data Arrived succesfully");
//     }, 2000)
// })
// async function fetchData1(){
//     console.log("⏳ Fetching for data...")

//     // JavaScript pauses on this line until somePromise resolves!
//     const result = await somePromise;

//     // Runs automatically after 2 seconds with the resolved string
//     console.log(result);
// }
// fetchData1();

// OR,

function somePromise(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
        resolve("Data Arrived succesfully");
    }, 2000)
    });
}
// async function fetchData1(){
//     console.log("⏳ Fetching for data...");

//     // JavaScript pauses on this line until somePromise resolves!
//     const result = await somePromise();

//     // Runs automatically after 2 seconds with the resolved string
//     console.log(result);
//     console.log("End");
// }
// fetchData1();

// Error Handling with try...catch - With async/await we use normal try...catch instead of .catch().
// async function fetchData1(){
//     console.log("⏳ Fetching for data...");
//     try{
//         const result = await somePromise();
//         console.log(result);
//     }
//     catch(error){
//         console.log("Error:", error);
//     }
//     finally{
//         console.log("All done!");
//     }
// };
// fetchData1();

// another example - 
// function getProfile(username){
//     return new Promise(function(resolve){
//         console.log("Fetching Profile data...");
//         setTimeout(()=>{
//             resolve({_id: 121, username, age:22, email:"ankahunmein@gmail.com"})
//         }, 2000)
//     })
// }
// function getAllPosts(id){
//     return new Promise(function(resolve){
//         console.log("Fetching All Posts...");
//         setTimeout(()=>{
//             resolve({_id: id, posts: ["Hey", "What'cha doing?", "Everything's okay?", "TimePass Posts", "Kya haal chal?"]});
//         }, 3000)
//     });
// }
// function getSavedPosts(id){
//     return new Promise(function(resolve){
//         console.log("Fetching saved posts...");
//         setTimeout(()=>{
//             resolve({_id: id, saved: [2, 6, 14, 43]})
//         }, 3000)
//     })
// }
// async function loadUserInfo(){
//     try{
//         const profile = await getProfile("Ajay");
//         console.log(profile);
//         console.log("Got User Data!");

//         const posts = await getAllPosts(profile._id);
//         console.log(posts);
//         console.log("Got All Posts!");

//         const saved = await getSavedPosts(profile._id);
//         console.log(saved);
//         console.log("Got Saved Posts!");
//     }
//     catch (err){
//         console.log("Error:", err);
//     }
//     finally{
//         console.log("All done!");
//     }
// }
// loadUserInfo();


// Sequential vs Parallel - Sequential execution runs tasks one after another in a single-file line,
// While Parallel execution starts all tasks at the exact same time so they run simultaneously.
// function getUser2(){
//     return new Promise((resolve)=>{
//         setTimeout(()=> resolve("Shivansh"), 2000);
//     })
// }
// function getNotifications(){
//     return new Promise((resolve)=>{
//         setTimeout(()=> resolve("🔔 5 New Alerts"), 2000);
//     })
// }
// async function loadSequential(){
//     console.time("Sequential Time");

//     const user = await getUser2();                           // Waits 2 seconds...
//     const alerts = await getNotifications();                 // Waits ANOTHER 2 seconds...

//     console.log("Sequential:", user, "|", alerts);
//     console.timeEnd("Sequential Time");
// }
// async function loadParallel(){
//     console.time("Parallel Time");

//     const [user, alerts] = await Promise.all([
//         getUser2(),
//         getNotifications()
//     ]);

//     console.log("Parallel:", user, "|", alerts);
//     console.timeEnd("Parallel Time");
// }
// // loadSequential();
// loadParallel();

// Some doubts in async and await:
// i) forEach vs for...of - We avoid await inside .forEach() because .forEach() does not wait for Promises—it fires all iterations at once and immediately moves on,
// whereas for...of properly pauses at each await until that step finishes. ex - 

// function downloadItem(item) {                  // Helper function that takes 1 second per item;
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log(`✅ Downloaded: ${item}`);
//             resolve();
//         }, 1000);
//     });
// }
// const files = ["File 1", "File 2", "File 3"];

// // Using .forEach() with await
// async function badDownload() {
//     console.log("--- Starting forEach ---");
    
//     files.forEach(async (file) => {
//         await downloadItem(file);                            // Fires all 3 timers at once!
//     });

//     console.log("🛑 All downloads complete!");              // ⚠️ BUG: Prints IMMEDIATELY before any file downloads!
// }

// // ✅ Using for...of with await - 
// async function goodDownload() {
//     console.log("--- Starting for...of ---");

//     for (const file of files) {
//         await downloadItem(file);                            // Properly pauses 1s -> 2s -> 3s in strict order!
//     }

//     console.log("🎉 All downloads complete!");               // Runs ONLY after File 3 finishes!
// }
// // badDownload();
// goodDownload();

// ii) Forgetting await. You get a pending Promise object, not the data. If a variable prints Promise { <pending> }, this is why.
// iii) In JS, writing a try{} block alone without a catch (or finally) block is actually a syntax error—
// JS physically refuses to run your code unless try is paired with catch or finally.
// iv) Order of Multiple Requests - multiple async requests can finish in a different order than you started them.

// function fetchAPI(taskName, delayMs) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log(`✅ Finished: ${taskName} (took ${delayMs / 1000}s)`);
//             resolve(taskName);
//         }, delayMs);
//     });
// }
// console.log("🚀 Starting all 3 requests at 0s...");

// fetchAPI("Request 1: Heavy Video", 3000);     // Started 1st, finishes LAST (at 3s)
// fetchAPI("Request 2: User Profile", 1000);    // Started 2nd, finishes 2nd (at 1s)
// fetchAPI("Request 3: Quick Ping", 500);       // Started 3rd, finishes FIRST (at 0.5s)

// v) Event Loop (Simple Version):- JavaScript has: a) Call Stack → Where functions run; b) Web APIs → setTimeout, fetch, DOM events, etc;
// c) Microtask Queue → Promises (.then, async/await); d) Macrotask Queue → setTimeout, setInterval, etc.
// How it works: Call Stack runs normal synchronous code -> Any async tasks (like setTimeout, fetch) are sent to Web APIs ->
// When a Web API finishes, it puts the callback into the correct queue: a) Promises → Microtask Queue; b) setTimeout / setInterval → Macrotask Queue
// When the Call Stack is empty: a) First, all Microtasks are executed; b) Then one Macrotask is executed; c)Then again check Microtasks, and so on. ex - 
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
(async () => {
    console.log("D");
    await null;
    console.log("E");
})();
console.log("F");
// output - A->D->F->C->E->B 
//                                                    <--- Async JS Done --->


// Fetch API :-
// 1) HTTP - HTTP (HyperText Transfer Protocol) is the system that browsers and servers use to talk to each other.
// When you open a website or call an API, your browser sends an HTTP Request, and the server sends back an HTTP Response.
// i) Main Parts of an HTTP Request: a) URL - Address of the resource (ex- https://api.example.com/users); 
// b) Method - What action you want to perform (ex- GET, POST, PUT, DELETE); c) Headers - Extra information (ex- Content-Type: application/json); 
// d) Body - Data you send (mostly with POST/PUT){ex- "name": "Shivansh" }. 

// ii) Common terms need to know: a) Request - What the browser sends to the server; b) Response - What the server sends back;
// c) URL / Endpoint - The address you are requesting; d) Method - Type of request (GET, POST, PUT, DELETE...);
// e) Status Code - Number that tells success or failure (200, 404, 500...); f) Headers - Extra information about the request/response;
// g) Body - The actual data being sent (usually in POST/PUT).

// iii) Main HTTP Methods: a) GET - Read/fetch data (ex- get list of users); b) POST- Create new data (ex- add a new user);
// c) PUT - Update entire data (ex- Replace a user); d) PATCH - Update partial data (ex- Change only user email); e) DELETE - Delete data (ex- Remove a user).

// iv) HTTP Status Codes (Very Important): a) 2xx - Success (ex- 200 OK, 201 Created); b) 3xx - Redirect (ex- 301, 302);
// c) 4xx - Client Error (your fault) {ex- 400 Bad Request, 401 Unauthorized, 404 Not Found}; d) 5xx - Server Error (ex- 500 Internal Server Error).

// Some common HTTP status codes - 200 → Success; 201 → Created successfully; 400 → Bad request (wrong data); 401 → Unauthorized (not logged in)
// 403 → Forbidden; 404 → Not found; 500 → Server crashed / error. ex - 
// fetch("https://jsonplaceholder.typicode.com/users")                // You are sending a GET request to that URL.
// .then(response => response.json())                               // The server responds with status 200 and the list of users.
// .then(data => console.log(data))
// .catch(error => console.log("Error:", error));


// 2) fetch() - fetch() is the modern built-in function in JavaScript used to make HTTP requests. It returns a Promise. ex - fetch(URL, options):
// URL- the address you want to request; options → (optional) object where you can set method, headers, body, etc; By default, fetch makes a GET request.

// i) Simple GET Request - 
// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response)=>{
//     return response.json();                  // converts response to JS object;
// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log("Error:", err);
// })
// with async/await - 
// async function getUsers(){
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");
//         const response_data = await response.json();
//         console.log(response_data);
//     }
//     catch(err){
//         console.log("Error:", err)
//     }
// }
// getUsers();

// ii) When we do fetch(...), we get a response object.
// Useful properties and methods: a) response.ok - true if status is 200–299; b) response.status - Status code (200, 404, 500, etc.); 
// c) response.json() - Converts response body to JS object; d) response.text() - Converts response body to plain text; e) response.headers - Response headers.

// iii) Checking if Request was Successful: fetch does not reject on 404 or 500. It only rejects on network failure. So we should always check response.ok
async function getUsers1(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const response_data = await response.json();
        console.log(response_data);
    }
    catch(err){
        console.log("Failed:", err.message);
    }
}
getUsers1();


// 3) POST - POST is used to send data to the server (usually to create something new). 
// Examples: Creating a new user; Submitting a form; Adding a new post/comment. ex - 
// async function createUser(){
//     const newUser = {
//         name: "Ankit",
//         role: "Purchase Executive",
//         bio: "A fresh graduate working as purchase executive"
//     };

//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/users", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(newUser)
//         });

//         if(!response.ok){
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log("User Created: ", data);
//     }
//     catch(err){
//         console.log("Error:", err.message);
//     }
// }
// createUser();
// a) method- Tells server we want to POST; b) headers- Extra information (especially Content-Type); c) body- The actual data we are sending;
// Important Points: a) The body must be a string, so we use JSON.stringify(); b) Always set method: "POST"; 
// c) Almost always set header: "Content-Type": "application/json"; d) The server usually responds with the newly created data (often with an id).

// async function newPost(){
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 title: "My First Post",  
//                 body: "This is a practice post using fetch POST request",
//                 userId: 1
//             })
//             });
        
//         if(!response.ok){
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log(data);
//     }
//     catch(err){
//         console.log("Error:", err.message);
//     }
// }
// newPost();


// 4) PUT - Replace entire data; Use PUT when you want to completely update a resource.
// async function updatePost() {
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
//             method: "PUT",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 id: 1,
//                 title: "Updated Title",
//                 body: "This post has been completely updated",
//                 userId: 1
//             })
//         }); 

//         if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log("Updated:", data);
//     }
//     catch(err){
//         console.log("Error:", err.message);
//     }
// }
// updatePost();


// 5) PATCH – Update only some fields; Use PATCH when you want to change only specific fields.
// async function patchPost() {
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
//             method: "PATCH",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 title: "Only title is updated"
//             })
//         }); 

//         if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log("Pacthed:", data);
//     }
//     catch(err){
//         console.log("Error:", err.message);
//     }
// }
// patchPost();


// 6) DELETE – Remove data.
// async function deletePost() {
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
//             method: "DELETE"
//         }); 

//         if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log("Post deleted successfully!");
//     }
//     catch(err){
//         console.log("Error:", err.message);
//     }
// }
// deletePost();
// Important Notes: a) For PUT and PATCH, you still need: method, headers (Content-Type), body: JSON.stringify(...);
// For DELETE, body is usually not needed; Always check response.ok.


// 7) Headers - Headers are extra information you send with an HTTP request (or receive in a response). i) They tell the server things like:
// a) What type of data you are sending; b) What type of data you expect back; c) Authentication tokens; etc..
// fetch(url, {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//     "Authorization": "Bearer your-token-here"            // example of another header
//   },
//   body: JSON.stringify(data)
// })

// ii) Common Headers you will see: a) Content-Type - Format of the data you are sending; b) Accept - Format you want the server to send back; 
// c) Authorization - For login / protected APIs (tokens); d) Cache-Control - Caching instructions.

// 8) Common mistakes in fetch - a) forgetting await on response.json(); b) not checking response.ok; c) forgetting JSON.stringify() in PATCH, PUT, POST;
// d) forgetting content-type header; 


// 8) Query Parameters (URLSearchParams) - Query parameters are the part of the URL after ?.
// ex - https://api.example.com/users?page=2&limit=10&role=admin .
// How to use (correct way) - 
// const params = new URLSearchParams({
//     page: 2,
//     limit: 10,
//     role: "admin"
// });
// const url = `https://api.example.com/users?${params.toString()}`;
// Result: https://api.example.com/users?page=2&limit=10&role=admin.

// full example with fetch - 
// async function getUsers2(page = 1, limit = 5){
//     const params = new URLSearchParams({
//         page: page,
//         limit: limit
//     })

//     const response = await fetch(`https://jsonplaceholder.typicode.com/users?${params}`);
//     const data = await response.json();
//     console.log(data);
// }
// getUsers2();
// Uses - a) Automatically encodes special characters; b) Cleaner and safer; c) Easy to add/remove parameters


// 9) Four UI States - Whenever you fetch data, your UI should handle these 4 states: a) Loading - Request is in progress (what to show: Spinner / "Loading...");
// b) Error - Request failed (what to show: Error message); c) Empty - Request succeeded but no data (what to show: "No data found");
// d) Success - Request succeeded with dataShow (what to show: the actual data); ex - (not running but just to understand) 
async function loadUsers() {
    // 1. Loading state
    container.innerHTML = `<p>Loading...</p>`;

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        // 2. Empty state
        if (users.length === 0) {
            container.innerHTML = `<p>No users found</p>`;
            return;
        }

        // 3. Success state
        container.innerHTML = users.map(user => `
            <div class="user-card">
                <h3>${user.name}</h3>
                <p>${user.email}</p>
            </div>
        `).join("");
    
    } 
    catch (error) {
        // 4. Error state
        container.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}


// 10) CORS (just infor for now) - CORS stands for Cross-Origin Resource Sharing. ex - http://localhost:5500 and https://api.example.com are different origins. 
// Browsers block requests from one origin to another by default for security reasons.
// So if your frontend is running on localhost:5500 and you try to fetch data from another domain, the browser may block it.
// How it works: a) Browser sends the request; b) Server responds with special headers (like Access-Control-Allow-Origin);
// c) If the server allows your origin → request succeeds; d) If not → Browser blocks it and you get a CORS error

// Rule: Always treat data coming from an API as untrusted; Use network tab in devtools for work & debugging.
//                                     < - - FETCH API Done - - >


// Modules - 
// 1) a) Problems without Modules: In normal JavaScript files, everything is in the global scope.
// file1.js
// const name = "Shivansh";

// file2.js
// const name = "Rahul";            // Error or overwrites the previous one

// This causes: a) Naming conflicts; b) Hard to manage large code; c) Difficult to reuse code
// b) Solution → Modules. Modules let us split code into separate files and control what is shared.
// c) Benefits: a) Avoid global scope pollution; b) Better code organization c) Reusability; d) Easier maintenance.


// 2) Basic Syntax - Step 1: Tell the browser (html) it’s a module -> <script type="module" src="main.js"></script>.

// Step 2: Export -> We only export the public functions/variables that other files need to use. 
// export (Sender): Unlocks specific functions/variables inside a file1.js and places them in the delivery window so other JS files are allowed to take them.

// file1.js
// export const name = "Shivansh";               // Named Export (many per file)
// export function greet(){                      // Named Export (many per file)  
//   console.log("Hello");
// }

// export default function sayHello(){             // Default Export (strictly one main thing per file)
//   console.log("Hello");
// }

// Step 3: Import (Receiver): Reaches into a file1.js's delivery window from file2/main.js and pulls those exact pieces into file2/main.js so you can call them.
// • Named imports require curly braces { } and must match the exact exported name; • Default imports use no curly braces and can be given any name you choose.

// file2/main.js
// import { name, greet } from './file1.js';          // named import
// console.log(name);
// greet(); 

// import sayHello from './file1.js';                   // Default Import
// sayHello();

// export and import talk directly between JS files—not to the HTML file. 
// We only link our main entry file (<script type="module" src="first.js"></script>) in HTML— none of the other .js files need <script> tags;


// 3) Named Export vs Default Export: 
// a) Named Export - You can export multiple things from one file; b) You must use the exact same name while importing; c) Use curly braces {}.
// file1.js
// export const name = "Shivansh";
// export const age = 20;
// export function greet() {
//   console.log("Hello");
// }

// file2/main.js
// import { name, age, greet } from './file1.js';

// b) Default Export - Only one default export per file; b) You can give it any name while importing; c) No curly braces.
// file1.js
// export default function greet() {
//   console.log("Hello");
// }
// file2/main.js
// import greet from './file1.js';
// or even
// import somethingElse from './file1.js';


// 4) Importing Multiple Things: a) Import several named exports - ex - 
// import { name, age, greet } from './file1.js';

// b) Rename while importing - 
// import { name as userName, greet as sayHello } from './file1.js';
// console.log(userName);
// sayHello();

// c) Import everything as an object - It takes all individual named exports inside file1.js and 
// automatically bundles them together into a single namespace object named whatever you give when you import them.
// import * as obj from './file1.js';
// console.log(obj.name);
// obj.greet();

// d) Mix default + named imports: we can mix default + named import - 
// file1.js
// export default function greet(){
//     // something...
// }
// export const name = "Shivansh";

// file2/main.js
// import greet, { name } from './file1.js';


// 5)Live Bindings:a) When we export a variable from a module, we are not exporting a copy of the value; We are exporting a live connection (binding) to that variable. 
// counter.js
// export let count = 0;
// export function increment() {
//   count++;
// }

// file2/main.js
// import { count, increment } from './counter.js';
// console.log(count);     // 0
// increment();
// console.log(count);     // 1  ← value updatedEven though count was imported, it still reflects the changes made inside the original module.

// b) Important: A live binding works for any exported binding (let, var, functions, classes), and const just never changes. 
// Assigning to an imported name, like count = 10, throws a TypeError ("Assignment to constant variable"), so only the owner file can change it. 
// We cannot reassign an imported binding directly :
// import { count } from './counter.js';
// count = 10;               // Error
// We must use a function (like increment) to change it. Only the owner file is allowed to modify its own variable.


// 6) Static import vs. Dynamic import(): a) Static import (Top of file): It has to be at the module's top level meaning not inside an if,a function,or event listener. 
// It doesn't have to be the first line, because imports are hoisted. Putting them at the top is a convention.
// • Downloads and loads immediately when the page opens, even if the user never clicks the button that needs that code; 
// • Cannot be placed inside an if statement or event listener.
// b) Dynamic import()(On-demand /Lazy Loading):Called just like a function (import('./heavyChart.js')) anywhere in your code (inside if blocks, event listeners, etc.)
// • Returns a Promise that resolves to the module namespace object (containing all named exports + .default), meaning we can await it cleanly!


// 7) Important Points: a) Top-level await works only in modules. In a normal script, await needs an async function.; b) Must include file extension
// c) CORS Restriction- If we open an HTML file directly using file:// protocol, modules often fail due to CORS. Always run using a live server (VS Code Live Server).
// d) Circular Dependencies: If File A imports File B and File B imports File A, it can cause problems. Avoid it.
// e) Always use await import(...) (inside try...catch if the network might fail) or .then(...)


// 8) Imp points by Claude:
// a) Module behavior. Modules are deferred by default (like defer), always run in strict mode, run only once even if many files import them, 
// and top-level variables don't become window properties.
// b) Inline handlers break. onclick="fn()" in HTML can't see functions defined in a module. 
// Attach listeners with addEventListener inside the module. You already do this, but you'll see tutorials that don't.
// c) Bare imports. import React from "react" works only through a bundler like Vite (or Node). 
// In the browser, paths must start with ./, ../ or /. Your "must include the file extension" is right for native browser modules. 
// As far as I know, Vite often lets you leave it off, so React code that omits it isn't wrong.
// d) Re-exports. export { x } from "./a.js" and export * from "./b.js". React projects use these in "barrel" files, so you'll meet them soon.
// e) Export lists. export { a, b as c } at the bottom of a file is the other valid syntax.
// Later, for Node. CommonJS (require/module.exports) is the older system. You'll see it in backend tutorials, so know it exists.