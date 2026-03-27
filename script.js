

let imageEl = document.querySelectorAll("img");
let playScore = document.getElementById("PlayerScore");
let ComputerScore = document.getElementById("ComputerScore");
let resultEl = document.querySelector("#result");
const resultDisplay = document.querySelector("#result")
const userScorePara = document.querySelector("#playerScore");
const compScorePara = document.querySelector("#ComputerScore")

let userScore = 0;
let computerScore = 0;

imageEl.forEach((img) => {
  img.addEventListener("click", () => {
    const result = playRound(img.id, computerPlay());
    console.log("userSel", img.id);
    resultEl.textContent = result;
  });
});


const computerPlay = () => {
  const computer = ["rock", "paper", "scissors"];
  const comselect = Math.floor(Math.random() * computer.length);
  console.log("computersel", computer[comselect]);
  return computer[comselect];
};

const playRound = (playSection, computerSection) => {
  if (playSection === computerSection) {
    resultDisplay.style.color = "yellow";
    resultDisplay.style.fontSize = "30px"
    resultDisplay.style.fontWeight = "bold"
    resultDisplay.style.textAlign = "center"
    return "Drow 😅";
  } else if (
    (playSection === "rock" && computerSection === "scissors") ||
    (playSection === "paper" && computerSection === "rock") ||
    (playSection === "scissors" && computerSection === "paper")
  ) {
    userScore++;
    console.log("user score", userScore);

    playScore.textContent = userScore;
    // playScoreDisplay.style.color="white"
    resultDisplay.style.color = "greenyellow";
    resultDisplay.style.fontSize = "30px";
    resultDisplay.style.fontWeight = "bold";
    resultDisplay.style.textAlign = "center";


    // return "You Won Computer Lose";
    return `You Won! 😄 ${playSection} Beat ${computerSection}`

  } else {
    computerScore++;
    console.log("computer score", computerScore);
    ComputerScore.textContent = computerScore;
    resultDisplay.style.color = "red";
    resultDisplay.style.fontSize = "30px"
    resultDisplay.style.fontWeight = "bold"
    resultDisplay.style.textAlign = "center"
  
    // return "You Lose Computer Won";
    return `Computer Won! 🥲 ${computerSection} Beat ${playSection}`
  }
};

