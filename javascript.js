var score = document.getElementById("score");
var matchBox = document.querySelector(".match");
var cardContainer = document.querySelector(".card-container");
var colors = ["red", "yellow", "green", "blue"];
var currentColor = "";
var currentScore = 0;

function getRandomColor() {
    return colors[Math.floor(Math.random() * colors.length)];
}

function setMatchColor() {
    currentColor = getRandomColor();
    matchBox.style.backgroundColor = currentColor;
}

function handleCardClick(e) {
    var clickedColor = e.target.style.backgroundColor;
    if (clickedColor === currentColor) {
        currentScore++;
        score.innerText = currentScore;
        setMatchColor();
        resetCards();
    } else {
        alert("Game Over! Try Again!");
        location.reload();
    }
}

function createCards() {
    for (let i = 0; i < 30; i++) {
        var divElm = document.createElement("div");
        divElm.className = "card";
        divElm.style.backgroundColor = getRandomColor();
        divElm.addEventListener("click", handleCardClick);
        cardContainer.appendChild(divElm);
    }
}

function resetCards() {
    cardContainer.innerHTML = "";
    createCards();
}

setMatchColor();
createCards();