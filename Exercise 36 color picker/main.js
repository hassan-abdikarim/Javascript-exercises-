

const color = document.querySelector("#color");
const preview = document.querySelector("#colorPreview");
const historyList = document.querySelector("#colorHistory");
const clearButton = document.querySelector("#clearColorHistory");


color.addEventListener("input", function(){

    const selectedColor = color.value;
    
    preview.style.backgroundColor = selectedColor;

})


color.addEventListener("change", function() {

    const selectedColor = color.value;

    const li = document.createElement("li");

    li.textContent = selectedColor;

    li.style.color = selectedColor;

    historyList.appendChild(li);

});

clearButton.addEventListener("click", function() {

    historyList.innerHTML = "";

});