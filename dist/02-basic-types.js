"use strict";
// Primitives
let username = "Hardik";
let age = 27;
let isadmin = true;
//Arrays
let numbers = [1, 2, 3, 4];
let names = ['John', 'Peter'];
// Tuples
let person = ["Piyush", 27];
// Enum
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Greeen"] = 1] = "Greeen";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let favoriteColor = Color.Blue;
// Any (avoid when possible)
let randomValue = 10;
randomValue = 'piyush';
randomValue = true;
// Unknow (safer than any)
let userInput;
userInput = 5;
userInput = "text";
// Void
function subscribe(message) {
    console.log(message);
}
// Null and Undefined
let nullValue = null;
let UndefinedValue = undefined;
