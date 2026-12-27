

function operate ( a,b, callack){
    return callack(a,b)
}

function add (a,b) {
    return(a + b )
}

function substract(a,b) {
    return(a-b)
}

function multiply(a,b) {
    return(a * b)
}

function divide(a,b) {
    return(a / b)
}

console.log("Addition",  operate(2,3, add))
console.log("Substract", operate(6,3, substract))
console.log("multiply", operate(3,3, multiply))
console.log("divide", operate(3,3, divide))