
const header = document.querySelector('#header')
console.log(header)


const h2 = document.querySelector('.h2')
console.log(h2)

const myhobbies = document.querySelectorAll('ul')
console.log(myhobbies)

const text = document.querySelector('.text');

function changContent(){
    header.textContent = "Hello, Hassan "
}

function changElement(){
    text.innerHTML  = `Hi welcome <strong> Like . comment</strong>`
}