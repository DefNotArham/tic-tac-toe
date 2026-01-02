let playerO = "O";
let playerX = "X";
let humanPlayer;

let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameCells;

let computerPlayer;
const winnerDisplay = document.querySelector(".winner");

let winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

document.getElementById("playerbtn").addEventListener("click", function () {
  window.location.href = "../index.html";
});

window.onload = function () {
  const randomMove = Math.floor(Math.random() * 2);

  if (randomMove === 1) {
    computerPlayer = playerO;
  } else {
    computerPlayer = playerX;
  }

  humanPlayer = computerPlayer === playerX ? playerO : playerX;

  gameCells = document.getElementsByClassName("game-cell");

  if (computerPlayer === "O") {
    computerMove();
  }

  for (cell of gameCells) {
    cell.addEventListener("click", placeCell);
  }

  restartGameButton = document.getElementById("game-restart-button");
  restartGameButton.addEventListener("click", restartGame);
};

function placeCell() {
  if (gameOver) {
    return;
  }

  const index = this.getAttribute("data-cell-index");

  if (gameBoard[index] != "") {
    return;
  }

  this.innerText = humanPlayer;
  gameBoard[index] = humanPlayer;
  checkWinner();
  if (!gameOver) {
    computerMove();
  }
}

let gameOver = false;

function checkWinner() {
  let winner = null;

  for (let winCondition of winningConditions) {
    let a = gameBoard[winCondition[0]];
    let b = gameBoard[winCondition[1]];
    let c = gameBoard[winCondition[2]];

    if (a === b && b === c && a !== "") {
      winner = a;

      for (let i = 0; i < gameBoard.length; i++) {
        if (winCondition.includes(i)) {
          gameCells[i].classList.add("winning-game-cell");
        }
      }

      gameOver = true;
      break;
    }
  }

  if (winner === humanPlayer) {
    winnerDisplay.innerText = "You won!";
  } else if (winner === computerPlayer) {
    winnerDisplay.innerText = "Computer won!";
  }
}

function computerMove() {
  let emptyCells = [];
  for (let i = 0; i < gameBoard.length; i++) {
    if (gameBoard[i] === "") {
      emptyCells.push(i);
    }
  }

  if (emptyCells.length === 0) return;

  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  gameBoard[randomCell] = computerPlayer;
  gameCells[randomCell].innerText = computerPlayer;

  checkWinner();
}

function restartGame() {
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;
  winnerDisplay.innerText = "";

  for (let cell of gameCells) {
    cell.innerText = "";
    cell.classList.remove("winning-game-cell");
  }
}
