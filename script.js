const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("mesg");
const userScorePara = document.getElementById("user-score");
const aiScorePara = document.getElementById("AI-score");

let userScore = 0;
let aiScore = 0;
let gameOver = false;

// Sound elements
const winSound = document.getElementById("win-sound");
const loseSound = document.getElementById("lose-sound");
const drawSound = document.getElementById("draw-sound");

// Play round
function playRound(userChoice) {
  if (gameOver) return;

  const aiChoice = getAIChoice();

  if (userChoice === aiChoice) {
    showMessage("Draw. Game was draw.", "draw");
    drawSound.play();
  } else if (
    (userChoice === "rock" && aiChoice === "scissors") ||
    (userChoice === "paper" && aiChoice === "rock") ||
    (userChoice === "scissors" && aiChoice === "paper")
  ) {
    userScore++;
    showMessage(`You Win. ${capitalize(userChoice)} beats ${aiChoice}.`, "win");
    winSound.play();
    animateScore(userScorePara);
  } else {
    aiScore++;
    showMessage(`You Lose. ${capitalize(aiChoice)} beats ${userChoice}.`, "lose");
    loseSound.play();
    animateScore(aiScorePara);
  }

  userScorePara.textContent = userScore;
  aiScorePara.textContent = aiScore;

  if (userScore === 10 || aiScore === 10) {
    endGame();
  }
}

function getAIChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
}

function showMessage(text, resultType) {
  msg.textContent = text;
  msg.className = "message";
  if (resultType === "win") msg.classList.add("result-win");
  else if (resultType === "lose") msg.classList.add("result-lose");
  else msg.classList.add("result-draw");
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function animateScore(element) {
  element.classList.add("animate-score");
  setTimeout(() => element.classList.remove("animate-score"), 300);
}

function endGame() {
  gameOver = true;
  const finalMessage = userScore === 10 ? "🎉 You Win the Game!" : "💻 AI Wins the Game!";
  msg.textContent = finalMessage;
  msg.className = "message";
  msg.classList.add(userScore === 10 ? "result-win" : "result-lose");

  const btn = document.createElement("button");
  btn.id = "play-again-btn";
  btn.textContent = "Play Again";
  document.querySelector(".message-container").appendChild(btn);
  btn.addEventListener("click", resetGame);
}

function resetGame() {
  userScore = 0;
  aiScore = 0;
  gameOver = false;
  userScorePara.textContent = "0";
  aiScorePara.textContent = "0";
  msg.textContent = "Play your move";
  msg.className = "message";

  const btn = document.getElementById("play-again-btn");
  if (btn) btn.remove();
}

// Choice click events
choices.forEach(choice => {
  choice.addEventListener("click", () => {
    playRound(choice.id);
  });
});
