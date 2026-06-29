let target = 0;
let attempt = 0;
let gameOver = true;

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

// Restart Button
restartBtn.onclick = function () {

    gameOver = false;

    target = Math.floor(Math.random() * 20) + 1;

    attempt = 0;

    attemptText.innerHTML = attempt;

    result.innerHTML = "";

    guessInput.value = "";

    guessInput.focus();

    restartBtn.style.display = "none";
    guessBtn.style.display = "inline";

    console.log(target); // Remove before submitting if required
};

// Guess Button
guessBtn.onclick = function () {

    if (gameOver) {
        return;
    }

    let value = guessInput.value;

    if (value == "" || isNaN(value)) {
        return;
    }

    value = Number(value);

    // Only allow numbers 1-20
    if (value < 1 || value > 20) {
        result.innerHTML = "Please enter a number between 1 and 20.";
        guessInput.value = "";
        guessInput.focus();
        return;
    }

    attempt++;
    attemptText.innerHTML = attempt;

    if (value > target) {
        result.innerHTML = value + " is too high";
    }
    else if (value < target) {
        result.innerHTML = value + " is too low";
    }
    else {
        result.innerHTML = "You WIN";

        gameOver = true;

        guessBtn.style.display = "none";
        restartBtn.style.display = "inline";

        guessInput.value = "";

        return;
    }

    // Lose after 5 wrong attempts
    if (attempt >= 5) {

        result.innerHTML = "You LOSE";

        gameOver = true;

        guessBtn.style.display = "none";
        restartBtn.style.display = "inline";

        guessInput.value = "";

        return;
    }

    guessInput.value = "";
    guessInput.focus();
};

// Press Enter to Guess
guessInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        event.preventDefault();
        guessBtn.click();
    }

});