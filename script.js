let target = 0;
let attempt = 0;

const guessInput = document.getElementById("guess-value");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const attemptText = document.getElementById("attempt");
const result = document.getElementById("result");

// Initial State
guessInput.value = "";
guessBtn.style.display = "none";
restartBtn.style.display = "inline";
attemptText.innerHTML = "0";
result.innerHTML = "";

restartBtn.onclick = function(){

    target = Math.floor(Math.random() * 20) + 1;

    attempt = 0;

    attemptText.innerHTML = attempt;

    result.innerHTML = "";

    guessInput.value = "";

    guessInput.focus();

    restartBtn.style.display = "none";

    guessBtn.style.display = "inline";

    console.log(target);   // remove if your teacher doesn't want it
};

guessBtn.onclick = function(){

    let value = guessInput.value;

    if(value == "" || isNaN(value))
        return;

    value = Number(value);

    attempt++;

    attemptText.innerHTML = attempt;

    if(value > target){

        result.innerHTML = value + " is too high";

    }
    else if(value < target){

        result.innerHTML = value + " is too low";

    }
    else{

        result.innerHTML = "You WIN";

        guessBtn.style.display = "none";
        restartBtn.style.display = "inline";

        return;
    }

    if(attempt >= 5){

        result.innerHTML = "You LOSE";

        guessBtn.style.display = "none";
        restartBtn.style.display = "inline";
    }

    guessInput.value = "";

    guessInput.focus();
};

guessInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        guessBtn.click();
    }

});