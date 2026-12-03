function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function mutiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(sign, a, b) {
    switch (sign) {
        case "+":
            return add(a, b);
            break;
        case "-":
            return subtract(a, b);
            break;
        case "*":
            return mutiply(a, b);
            break;
        case "/":
            return divide(a, b)
            break;
    }
}

const buttons = document.querySelectorAll("button");
const input = document.querySelector(".display");
let num1;
let num2;
let total;
let curr = "";
let sign;
  
function handle(event) {
    const clickedButton = event.currentTarget.textContent.trim();
    const value = Number(clickedButton);
    if(clickedButton !== "" && Number.isFinite(value)) {
        if (input.textContent === "input" || input.textContent === "") {
            curr = clickedButton;
        } 
        else {
            curr += clickedButton;
        } 

        input.textContent = curr;
    } 
    else if(["+", "-", "*", "/", "="].includes(clickedButton)) {
        if(clickedButton === "=") {
            num2 = curr;
            input.textContent = operate(sign, Number(num1), Number(num2));
            total = input.textContent;
        }
        if(num1 == null) {
            num1 = curr;
            curr = "";
            sign = clickedButton;
            input.textContent = clickedButton;
        }
        else if(["+", "-", "*", "/"].includes(clickedButton) && num1 != null) {
            num2 = curr;
            input.textContent = operate(sign, Number(num1), Number(num2));
            sign = clickedButton;
            total = input.textContent;
            num1 = total;
            curr = "";
        } 
    } 
    else {
        num1 = null;
        num2 = null;
        total = null;
        curr = "";
        sign = null;
        input.textContent = "input";
    }
}
        
  
buttons.forEach(button => {
    button.addEventListener('click', handle);
});