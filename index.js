const min = 1;
const max = 100;
const input = document.getElementById("guessInput");
const mess = document.getElementById("message");
const randnum = Math.floor(Math.random() * (max - min + 1)) + min;

console.log(randnum);

let attempts = 0;

document.getElementById("guessBtn").onclick = function() {
    let num = Number(input.value);

    if (isNaN(num)) {
        window.alert("Enter a valid number");
    } else if (num < min || num > max) {
        window.alert("Exceeding limit");
    } else {
        attempts++;

        if (num < randnum) {
            mess.textContent = "Too low";
        } else if (num > randnum) {
            mess.textContent = "Too high";
        } else {
            mess.textContent = `Correct! The number was ${randnum}`;
        }
    }

    setTimeout(() => {
        mess.textContent = "";
        input.value = "";
    }, 2000);
};
