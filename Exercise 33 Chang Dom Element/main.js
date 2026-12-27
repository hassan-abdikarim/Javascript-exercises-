
function changeContent() {

    const header = document.querySelector("#header");
    const paragraph = document.querySelector("#paragraph");

    header.textContent = "Welcome to JavaScript";

    paragraph.innerHTML = "I am learning <strong>DOM Manipulation</strong>.";

}