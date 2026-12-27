
function changeImage(){
    
    const image = document.querySelector("#image")

    const url = prompt("Please enter your image url")

    const color = prompt("Please enter your border color");

    const width = prompt("Please enter image width in pixels");

    const height = prompt("Please enter image height in pixels");

    const radius = prompt("Please enter border radius in pixels");




    image.setAttribute('src', url)

    image.style.border = `3px solid ${color}`
    image.style.width = `${width}px`;
    image.style.height = `${height}px`;
    image.style.borderRadius = `${radius}px`;
}