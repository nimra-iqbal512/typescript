// ========= Type Inferencing

let drink = 'chai';    // TS implicitly knows that drink will accept the string value.

// drink = 5;  // ERROR! Bcoz drink can't accept any other type of value.

let cups = Math.random() > 0.5 ? 10 : 5;  // TS implicitly knows that cups will accept the number value.

let cups2 = Math.random() > 0.5 ? 10 : '5';  // TS implicitly knows that cups will accept either number or string value.


// ========= Type Annotation
let chaiFlavour:string = "masala chai";
chaiFlavour = "ginger chai";

let chaiOrder:number = 5;
let isTasty:boolean = true;