
//accessing HTML elements using the .querySelector()
let Firstheading = document.querySelector(".cardheader");
console.log(Firstheading);

let para = document.querySelector(".pam");
console.log(para);

// attaching event listeners to the DOM
Firstheading.addEventListener("mouseover", () => {
    Firstheading.style.fontSize = "30px";
    Firstheading.style.color = "blue";
});
Firstheading.addEventListener("mouseleave", () => {
    Firstheading.style.fontSize = "20px";
    Firstheading.style.color = "black";
});

function greet() {
    let userProfile = {
        age: 23,
        color: "black",
        nationality: "nigerian",
        name: "Daniel"
    };
    alert(`Name: ${userProfile.name}`)
};
greet();

// function that accepts parameters
function greetUser(message, name) {
    const name = prompt("what is your name?");
    const message = "good morning";
};
greetUser()


// create a function that gets users name and greets them according to their name
let bottonAction = document.getElementById("CLICK");

// Write a function to retrieve user's name
function checkUser() {
    let nameDictate = prompt("Enter your name");
    if (!nameDictate) {
        alert('')
    }
}