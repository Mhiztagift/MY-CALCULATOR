let a= "I made a calculator";
console.log(a);

var b = "calculator is made of number";
console.log (b);

const c= 30;
const d = 20;
console.log (c +d);

const isCalculatorScreenWhite =true;
console.log (isCalculatorScreenWhite);

//FUNCTIONS

const e="Calculator";
const f = "has";
const g = "12";
const h = "keys";

//const calculatorkeys =  (e,f,g,h) => `${e} ${f} ${g} ${h}.`;
//console.log (calculatorkeys (e,f,g,h));

const calculatorkeys =  e + " " + f +" "+ g +" "+ h;
console.log (calculatorkeys);


//IF ELSE STATMENT

//Using an if-else statement, a function can be created to check if a calculator's result is positive, negative, or zero, and then display the corresponding message: "Result is positive," "Result is negative," or "Result is zero."

//const result = 10;
//const result = -5;
const result = 0;
function resultchecker (result) {
    if (result > 0) {
        console.log ("Result is positive");
    } else if (result < 0) {
        console.log ("Result is negative");
    }
    else {
        console.log ("Result is zero");
    }
}

resultchecker (result);


//How would you use an if-else statement to determine if a user's age is old enough to use a calculator app that requires users to be at least 13 years old?

//const userAge = 15;
const userAge = 10;

function agechecker (userAge) {
    if (userAge > 13) {
        console.log ("old enough");
    } else if (userAge <13) {
        console.log ("not old enough");
    }
    
    else {
        console.log ("age");
    }
}

agechecker (userAge);


//ANONYMOUS FUNCTION 

