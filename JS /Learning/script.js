// Section 1:

const password = 2484;
const attempts = 3;

let luckNumber = 7;

let result1 = 1 + 2;
let result2 = 2 + 3;

console.log("The password is: " + password);
console.log("You have " + attempts + " attempts to guess the password.");
console.log("Your lucky number is: " + luckNumber);
console.log("The result of 1 + 2 is: " + result1);
console.log("The result of 2 + 3 is: " + result2);

// Section 2:

const username = "JohnDoe";
let sentenceEx = "She said 'Hi!' to everyone.";

console.log("Username: " + username);
console.log("Sentence example: " + sentenceEx);

let animal = "Octopus";
let stringIndexAnimal = animal[-1];
console.log(animal[5]);

animal.length;
console.log("animal".length);

// Template literals:

let name = "Gyansh Saini";
let age = 18;
let city = "Delhi";
// Use Backtick to create a template literal (` `) and embed variables using ${variableName}
let introduction1 = `My name is ${name}, I am ${age} years old and I live in ${city}.`;
console.log(introduction1);

Math.ceil(4.2);
Math.floor(4.8);

// Section 3

3 > 1;
1 < 3;
2 >= 1;
1 >= 1;
1 <= 1;
1 <= 3;

// Conditional statements format -> if (condition) { code to execute if condition is met }

const userName = prompt("What is your name?");
const userAge = prompt("What is your age?");

if (userAge >= 18) {
  console.log(`Welcome ${userName}, you are old enough to enter!`);
} else {
  console.log(`Sorry ${userName}, you are not old enough to enter.`);
}

// 0-5 - Free
// 5 - 10 CHILD $10
// 10 - 65 ADULT $20
// 65+  SENIOR $10

const age1 = prompt("Please enter your age to determine your ticket price:");

if (age1 <= 5) {
  console.log("Free");
} else if (age1 <= 10) {
  console.log("$10");
} else if (age1 <= 65) {
  console.log("$20");
} else if (age1 > 65) {
  console.log("$10");
}

const pass = prompt("Please enter the password:");

if (pass.length > 6 && !pass.includes(" ")) {
  console.log("Password is valid.");
} else if (pass.length < 6 && pass.includes(" ")) {
  console.log(
    "Password is too short. It must be at least 6 characters long and should not contain spaces.",
  );
} else if (pass.includes(" ")) {
  console.log("Password should not contain spaces.");
} else if (pass.length < 6) {
  console.log("Password is too short. It must be at least 6 characters long.");
}

// Section 4

let movieLine = ["Gyansh", "Munish", "Ritu"];
movieLine[0]; // Indexes of each element
movieLine[0][1]; // Indexes of each element then the index of the element
movieLine.length; // Should equal to 3,

movieLine.push("Neetu"); // Adds "Neetu" to the end of the array
movieLine.pop("Neetu"); // Removes the last element from the array (pop ignores any argument)

movieLine.unshift("VIP Jeevan"); // Adds "VIP Jeevan" to the start of the array
movieLine.shift(); // Removes the first element from the array

// Methods

// Methods that do not modify the original array:

movieLine.slice(0, 2); // Returns a new array containing the elements from index 0 to 1 (not including index 2)
movieLine.indexOf("Ritu"); // Returns the index of the first occurrence of "Ritu" in the array, which is 2
movieLine.includes("Munish"); // Returns true if "Munish" is in the array, otherwise returns false

// Methods that do modify the original array:

movieLine.splice(1, 1); // Removes 1 element at index 1 (removes "Munish")
movieLine.splice(1, 0, "Neetu"); // Inserts "Neetu" at index 1 without removing any elements
movieLine.reverse(); // Reverses the order of the elements in the array
movieLine.sort(); // Sorts the elements in the array in alphabetical order

array1 = [1, 2, 3];
array2 = [4, 5, 6];

let combinedArray = array1.concat(array2); // Combines array1 and array2 into a new array
console.log(combinedArray); // Output: [1, 2, 3, 4, 5, 6]

array3 = [7, 8, 9];
array4 = [7, 8, 9];

array3 === array4; // This will return false because they are different objects in memory, even though they have the same content

array5 = array4;

array5 === array4; // This will return true because array5 and array4 reference the same object in memory

// Section 5

const userData = {
  name: "Gyansh Saini",
  age: 18,
  city: "Delhi",
  isStudent: true,
  nationality: "Indian",
  hobbies: ["Coding", "Gaming", "Traveling"],
};

userData.name; // Accessing the name property
userData["age"]; // Accessing the age property using bracket notation
userData.hobbies[0]; // Accessing the first hobby in the hobbies array
userData.isStudent; // Accessing the isStudent property
userData.nationality; // Accessing the nationality property

userData.profession = "Software Developer"; // Adding a new property to the userData object
userData.hobbies.push("Cooking"); // Adding a new hobby to the hobbies array
userData.city = ["Manila", "Delhi", "Punjab"]; // Replacing the city property in the userData object

console.log(userData); // Output the updated userData object

const users = [
  {
    name: "Gyansh Saini",
    age: 18,
    city: "Delhi",
    isStudent: true,
  },

  {
    name: "Munish Saini",
    age: 20,
    city: "Delhi",
    isStudent: true,
  },

  {
    name: "Ritu Saini",
    age: 45,
    city: "Delhi",
    isStudent: false,
  },
];

// Section 6

// Functions are reusable blocks of code that perform a specific task. They can take input parameters, perform operations, and return a result.
//Function syntax -> function functionName(parameters) { code to execute }

function greet(firstName, lastName) {
  let initial = firstName[0] + lastName[0];
  console.log(`Hello, ${initial}! Welcome to JavaScript programming.`);
}

greet("Gyansh", "Saini"); // Output: "Hello, GS! Welcome to JavaScript programming."

function add(a, b) {
  console.log(a + b);
}

add(5, 3); // Output: 8

function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isEven(4)); // Output: true

function isOdd(num) {
  if (num % 2 !== 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isOdd(4)); // Output: false

// Function Scope

function test() {
  let my = `Gyansh`;
  console.log(my);
}

test();
// console.log(my); // Will throw error because 'my' is block/function scoped inside test()

// ************************

let my2 = `Gyansh`;
function test2() {
  console.log(my2);
}

test2();
console.log(my2);
// Conclusion neither access out or in

// Block Scope

const myNum = 100;

if (myNum > 2) {
  console.log(`${myNum} > 2`);
}

// Fixed minor bug here: myNum2 can't be used in the condition before declaration if block-scoped
const myNum2 = 100;
if (myNum2 > 2) {
  console.log(`${myNum2} > 2`);
}

// Lexical Scope

function grandParent() {
  let oldCoins = "🪙"; // Parent variable

  function parent() {
    // The parent function can see oldCoins because it looks outward
    let paperMoney = "💵";
    console.log(oldCoins);

    function child() {
      // The child can look outward and see EVERYTHING above it!
      console.log(oldCoins); // Works! "🪙"
      console.log(paperMoney); // Works! "💵"

      let shinyToy = "🧸"; // Inner variable
    }

    child();
    // console.log(shinyToy); // ❌ CRASH! Parent cannot look inside child.
  }

  parent();
}

grandParent();

// Function Expressions

// Defining a function using a function expression and assigning it to a variable a function expression is an anonymous (No Name) function that is assigned to a variable.
// It can be used to create functions that can be passed as arguments to other functions or stored in data structures.

const greet2 = function (firstName, lastName) {
  let initial = firstName[0] + lastName[0];
  console.log(`Hello, ${initial}! Welcome to JavaScript programming.`);
};

greet2("Gyansh", "Saini"); // Output: "Hello, GS! Welcome to JavaScript programming."

// ***********************

// Passing a function as an argument
function callTwice(func) {
  func();
  func();
}

function laugh() {
  console.log("HAHAHA");
}

callTwice(laugh);

// Returning a function from inside another function
function makeMysteryFunction() {
  const rand = Math.random();
  if (rand > 0.5) {
    return function () {
      console.log("Congrats, you won a million dollars!");
    };
  } else {
    return function () {
      console.log("Oh no, you hit a bad virus!");
    };
  }
}

const mystery = makeMysteryFunction();
mystery();

// Object methods and the 'this' keyword
const instructor = {
  firstName: "Colt",
  lastName: "Steele",
  course: "JavaScript Bootcamp",

  introduce() {
    return `Hi, I am ${this.firstName} ${this.lastName}, welcome to my ${this.course}!`;
  },

  changeCourse(newCourse) {
    this.course = newCourse;
  },
};

console.log(instructor.introduce());
instructor.changeCourse("Web Development 101");
console.log(instructor.introduce());

// Error handling with try/catch
function yellMessage(msg) {
  try {
    console.log(msg.toUpperCase().repeat(3));
  } catch (error) {
    console.log("--- ERROR CAUGHT ---");
    console.log("Please pass a string! Numbers do not work.");
    console.log(`System Error Details: ${error.message}`);
  }
}

yellMessage("hello ");
yellMessage(12345);

// ==========================================
// NEW MATERIAL - Section 7: Advanced Array Methods & Arrow Functions
// ==========================================

const numbers = [1, 2, 3, 4, 5];

// 1. The forEach Method
// Runs a callback function once per array element.
numbers.forEach(function (num) {
  console.log(`forEach item: ${num * 2}`);
});

// 2. The map Method
// Generates a BRAND NEW array by mapping/transforming elements from the original array.
const doubledNumbers = numbers.map(function (num) {
  return num * 2;
});
console.log("Mapped Array:", doubledNumbers);

// 3. Arrow Functions Basics
// Syntactical alternative to regular function expressions.
const squareArrow = (x) => {
  return x * x;
};

// 4. Arrow Function Implicit Returns
// If there is ONLY one expression inside the function body, you can drop the 'return' keyword and the curly braces.
const squareImplicit = (x) => x * x;
const addImplicit = (a, b) => a + b;

// 5. setTimeout and setInterval
// setTimeout delays execution. setInterval runs a block repeatedly at set time blocks.
setTimeout(() => {
  console.log("Hello after 3 seconds!");
}, 3000);

const intervalId = setInterval(() => {
  console.log("I repeat every 2 seconds!");
}, 2000);

// Clear an interval using its ID so it doesn't run forever
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Interval cleared!");
}, 7000);

// 6. The filter Method
// Creates a new filtered array containing only elements that pass a boolean test condition.
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log("Filtered Evens:", evenNumbers);

// 7. Some & Every Methods
// 'every' returns true if ALL elements pass the test. 'some' returns true if AT LEAST ONE passes.
const allPositive = numbers.every((num) => num > 0); // true
const hasLargeNum = numbers.some((num) => num > 4); // true
console.log(`Every > 0: ${allPositive}, Some > 4: ${hasLargeNum}`);

// 8. The Notorious Reduce Method
// Executes a reducer function on each element, accumulating into a single output value.
const totalSum = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0); // 0 is the starting value for the accumulator
console.log("Reduced Total Sum:", totalSum);

// 9. Arrow Functions & 'this'
// Arrow functions do NOT capture their own 'this' keyword value. They inherit it lexically from the scope they are defined in.
const personObj = {
  firstName: "Gyansh",
  sayHiRegular: function () {
    console.log(`Regular: Hi ${this.firstName}`); // 'this' refers to personObj
  },
  sayHiArrow: () => {
    console.log(`Arrow: Hi ${this.firstName}`); // 'this' refers to global/window scope! (Prints undefined)
  },
};
personObj.sayHiRegular();
personObj.sayHiArrow();

// ==========================================
// NEW MATERIAL - Section 8: Rest, Spread, Default Params, & Destructuring
// ==========================================

// 1. Default Params
// Gives function arguments fallback values if nothing is supplied during invocation.
function multiply(a, b = 1) {
  return a * b;
}
console.log("Default Params dynamic output:", multiply(5)); // Uses default b = 1 -> Output: 5

// 2. Spread Operator (...)
// Expands or "unpacks" an iterable (like an array or string) into individual arguments or elements.

// Spread in Function Calls:
const maxNumList = [45, 23, 99, 12];
console.log("Math.max with Spread:", Math.max(...maxNumList)); // Evaluates as Math.max(45, 23, 99, 12)

// Spread with Array Literals:
const cats = ["Blue", "Scout"];
const dogs = ["Rusty", "Wyatt"];
const allPets = [...cats, ...dogs, "Speedy"];
console.log("Spread Arrays:", allPets);

// Spread with Objects:
const baseStats = { legs: 4, tail: true };
const dogObj = { ...baseStats, breed: "Golden Retriever", bark: true };
console.log("Spread Objects:", dogObj);

// 3. Rest Parameters (...)
// Collects multiple individual arguments passed to a function back down into a single comprehensive array.
function sumAll(...nums) {
  return nums.reduce((total, el) => total + el);
}
console.log("Rest Param Sum result:", sumAll(1, 2, 3, 4, 5));

// 4. Destructuring Arrays
// Unpack values from arrays into distinct variables sequentially.
const raceResults = ["GoldMedal", "SilverMedal", "BronzeMedal", "FourthPlace"];
const [gold, silver, bronze] = raceResults;
console.log(`Winners: 1st: ${gold}, 2nd: ${silver}, 3rd: ${bronze}`);

// 5. Destructuring Objects
// Pull properties clean out of an object directly into dedicated custom variables.
const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  rating: 8.8,
};
const { title, director, year: releaseYear } = movie; // Renamed 'year' to 'releaseYear'
console.log(`Movie: ${title} by ${director} (${releaseYear})`);

// 6. Destructuring Params
// Deconstruct properties from an object right inside a function signature parameter block.
function printMovieSummary({ title, rating }) {
  console.log(`${title} is rated ${rating}/10`);
}
printMovieSummary(movie);

// inputEmail = document.querySelector("#input-email")
// resetButton = document.querySelector("#reset-button")

// resetButton.addEvenListener("click", () => {
//   inputEmail.textContent = ""
// })

// input, addBtn, display

let displayTodos = document.getElementById("display");
let input = document.getElementById("input");
let addBtn = document.getElementById("addBtn");

todos = [];

addBtn.addEventListener("click", () => {
  let todoTask = input.textContent;

  displayTodos.innerHTML = <li> ${todoTask} </li>;
});
