// // We can write same js code in ts
// function greet1(name) {
//     return "Hello, " + name;
// }

// console.log(greet1("Nimra"));
// console.log(greet1(5));
// console.log(greet1(true));


// // Converting js to ts
// It tells the function will receive string as an argument and will return a string as well
function greet2(name: string): string {
    // return "Hello, " + name;
    return `Hello, ${name}`;
}

console.log(greet2("Nimra"));
// console.log(greet2(true));  // Error: Argument of type 'boolean' is not assignable to parameter of type 'string'.