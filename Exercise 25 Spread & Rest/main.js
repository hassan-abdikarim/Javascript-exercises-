
// Spread 

const number = [1,2,3];

const allNumber = [...number , 4,5,6]

console.log(allNumber)

console.log("-----------------")

// Rest 



function multiply (...numbers){
    return numbers.reduce((total, num) => total * num, 1)
}

console.log(multiply(3,3))