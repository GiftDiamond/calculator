const cal = document.querySelectorAll ('.calculatorcontainer button'); // to store buttons
console.log(cal);
let inputdata = document.getElementById("input"); // to s6ore input
let preView = document.getElementById('view');
// loop through the buttons
cal.forEach((btn) => {
    btn.addEventListener("click", () => {
        let buttonContent = btn.textContent; // store each button content
        // alert(buttonContent);
        if (buttonContent === "AC") {
            clearData()
        }else if (buttonContent === "="){
            Evaluate()
        }else if (buttonContent === "X") {
            clearOne()
        }
        else{
            appendValue(buttonContent)
        }
    })
});

// function to clear data in input
const clearData = () => {
    inputdata.value = ""
}

// function to append value to the input - to show contents on input
const appendValue = (buttonContent) => {
    // let inputvalue = inputdata.value;
    inputdata.value += buttonContent;
};

// run calculation
const Evaluate = () => {
    let inputValue = inputdata.value;
    inputValue = inputValue.replace(/%/g, "/100");
    try {
        preView.innerHTML = eval(inputValue);
    } catch (e) {
        inputdata.value = "error";
        inputdata.style.color = 'red';
        setTimeout(() => {
            inputdata.value = "";
            inputdata.style.color = "black"
        }, 2000)
    }
    // inputdata.value = eval(inputValue)
};

// clear from left
const clearOne = () => {
    let inputData = inputdata.value;
    inputdata.value = inputData.slice(0, -1);
}