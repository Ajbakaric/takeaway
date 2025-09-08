// 'null' is an intentional assignment of "no value"
// “this variable has no value right now”
var test1 = null;
console.log(test1); // Output: null

// 'undefined' means the variable exists, but has not been assigned a value
var test2;
console.log(test2); // Output: undefined



// Closures
// A closure is when an inner function remembers variables from the outer function
function init() {
  var name = "Mozilla"; // 'name' is defined in the outer function

  function displayName() {
    // Even though 'name' is not defined here, it can access it from init()
    console.log(name);
  }

  displayName(); // Calls the inner function
}
init(); // Output: Mozilla



// Event Delegation

// Instead of adding click listeners to each button,
// we add ONE listener to a parent element (a <div> in this case)
const div = document.getElementsByTagName("div")[0];

// This function runs when *anything* in the div is clicked
div.addEventListener("click", (event) => {
  // We check if the clicked element is a BUTTON
  if (event.target.tagName === "BUTTON") {
    console.log("button was clicked");
  }
});



// Function.prototype.bind
// The 'bind' method allows us to permanently set the value of 'this' inside a function

const module = {
  x: 42,
  getX: function () {
    return this.x;
  },
};

const unboundGetX = module.getX;
// We lose the original context (module), so 'this.x' is undefined here
console.log(unboundGetX()); // Output: undefined

// 'bind' creates a new function with 'this' set to 'module'
const boundGetX = unboundGetX.bind(module);
console.log(boundGetX()); // Output: 42



// Higher-Order Functions
// A higher-order function is any function that:
// - takes another function as an argument
// - or returns a function

// Simple function that adds 2 to a number
const originalFunc = (num) => {
  return num + 2;
};

// We assign the function to a new variable
const newFunc = originalFunc;

// Functions have a .name property
console.log(newFunc.name); // 'originalFunc'

// We can see the function body as a string
console.log(newFunc.toString()); // Output: (num) => { return num + 2 }

// Functions in JavaScript are objects, so we can add custom properties
newFunc.isMathFunction = true;

// Pass function to another function (higher-order behavior)
const functionNameLength = (func) => {
  return func.name.length;
};

console.log(functionNameLength(originalFunc)); // 12

// Returning a function from another function
const returnFunc = () => {
  return newFunc;
};

console.log(returnFunc()); // Output: [Function: originalFunc]



// Array.prototype.map()

// map() transforms each element in an array and returns a new array

const array1 = [1, 4, 9, 16];

// For each item in the array, multiply it by 2
const map1 = array1.map((x) => x * 2);

console.log(map1); // Output: [2, 8, 18, 32]



//  The 'arguments' Object

// The 'arguments' object is available in regular (non-arrow) functions
// It holds all arguments passed to the function, even if they’re not listed in the parameters

function func1(a, b, c) {
  console.log(arguments[0]); // 1
  console.log(arguments[1]); // 2
  console.log(arguments[2]); // 3
}
func1(1, 2, 3);



//  Creating Object Without Prototype

// Normally, objects inherit from Object.prototype (which includes things like toString, constructor)
// Object.create(null) creates a clean object with no inheritance

var dictionary = Object.create(null, {
  destructor: { value: "A destructive element" },
});

function getDefinition(word) {
  return dictionary[word];
}

console.log(getDefinition("destructor"));  // Output: "A destructive element"
console.log(getDefinition("constructor")); // Output: undefined (no inherited props)


//  Arrow Functions

// Arrow functions are a shorter way to write functions
// They do NOT have their own 'this' or 'arguments' keyword

const materials = ["Hydrogen", "Helium", "Lithium", "Beryllium"];

// map() returns the length of each string in the array
console.log(materials.map((material) => material.length));
// Output: [8, 6, 7, 9]



//  Check if Property Exists in Object

const user = {
  name: "John Doe",
  age: 30,
  email: "johndoe@example.com",
};

// hasOwnProperty() checks if the object has that property (not inherited)
console.log(user.hasOwnProperty("name"));    // true
console.log(user.hasOwnProperty("address")); // false



//  Wrapper Object Behavior

// Even though 's' looks like a string, JS temporarily wraps it in a String object
var s = "hello world!";

// Extracts the second word from the sentence
var word = s.substring(s.indexOf(" ") + 1, s.length);
console.log(word); // Output: "world!"

// Strings are primitives and can't hold new properties
var s2 = "test";
s2.len = 4; // This line does nothing!
console.log(s2.len); // Output: undefined
