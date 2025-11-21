let number = document.querySelector("#number");
let result = document.querySelector("#result");
let check = document.querySelector("#check");


function checkNumber() {
    let num = parseInt(number.value);
    if (number.isNaN(num)) {
        result.innerHTML = `Please enter the valid number again`;

    } else if (num % 2 == 0) {
        result.innerHTML = `${num} : the number is even `;

    } else if (num % 2 == 1) {
        result.innerHTML = `${num} : the number is odd`;
    }
}

check.addEventListener("click", function () {
    checkNumber();
});