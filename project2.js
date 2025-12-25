const prompt = require("prompt-sync")();

function getNumber(numberString) {
    while(true) {
    const number = parseFloat(prompt("enter num" +numberString+ ":"));
    if (isNaN(number)) {
        console.log("invalid input")
    } else {
        return number;
    }

    }
}
const number1 = getNumber('One');
const number2 = getNumber('Two');
const operator = prompt("enter sign: ");

// checks what operator, and runs throgh cases depending on operator type
let result;
let valid = true;
switch(operator) {
    case"+":
    result = number1 + number2;
    break;
    case"-": 
    result = number1 + number2;
    break;
    case"/":
    if (number2 == 0) {
        valid = false
        console.log("zero division error");
    } else {
        result = number1 / number2;
        break;
    }
    case"%":
    result = number1 % number2;
    break;
    case"*":
    result = number1 * number2;
    break;
    default:
        console.log("invalid")
        valid = false;
        break;
}

if (valid) console.log(number1, operator, number2, "= " , result);
