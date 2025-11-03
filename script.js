const pi = 3.14;
// pi = 10; //showing error

console.log(pi); // 3.14

let age = 11;
console.log(age); // 11

age = 54;
console.log(age); // 54

let a = (3 + 2) - 76 * (1 + 1);
console.log(a); //-147

let b = 32;
console.log(b); //32

let c = 7*b;
console.log(c); //224


let max = 57;
let actual = max-13;
let percentage = actual/max;
console.log(percentage); //0.7719298245614035

console.log(x); // undefined
var x = 5;

console.log(0 / 0);        // NaN
console.log(parseInt("abc")); // NaN
console.log("hello" * 3);  // NaN

let y = 5;
console.log(++y); // 6 (prefix)
console.log(y++); // 6 (postfix)
console.log(y);   // 7

console.log("Hello"); //Hello
console.error("Error message"); //shown error message
console.warn("Warning!"); //shown warning message
console.table([1,2,3]); //create a table with index

console.log(+"10"); // 10 (number)
console.log(typeof +"10"); // "number"

let m;
console.log(m); // undefined

let n = null;
console.log(n); // null


let name1 = "Nasrin";
console.log(`My name is ${name1}`);

let color = "red";
switch (color) {
  case "blue":
    console.log("Blue color");
    break;
  case "red":
    console.log("Red color"); //this alone print
    break;
  default:
    console.log("Unknown color");
}

//condition ? expressionIfTrue : expressionIfFalse
let age2 = 20;
let message = (age2 >= 18) ? "Adult" : "Minor";
console.log(message); // "Adult"

function testScope() {
  let message = "Inside function";
  console.log(message); // ✅ Works
}

testScope();
//console.log(message); // ❌ Error: message is not defined


