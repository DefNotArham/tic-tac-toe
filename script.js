let playerO = "O";
let playerX = "X";
let currentPlayer = playerO;

let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameCells;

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
document.getElementById("playComputer").addEventListener("click", function () {
  window.location.href = "computerTicTacToe/index.html";
});

window.onload = function () {
  gameCells = document.getElementsByClassName("game-cell");

  for (let cell of gameCells) {
    cell.addEventListener("click", placeCell);
  }

  restartGameButton = document.getElementById("game-restart-button");
  restartGameButton.addEventListener("click", restartGame);
};

function placeCell() {
  if (gameOver) {
    return;
  }

  const index = parseInt(this.getAttribute("data-cell-index"));
  if (gameBoard[index] != "") {
    return;
  }

  this.innerText = currentPlayer;
  gameBoard[index] = currentPlayer;

  if (currentPlayer == playerO) {
    currentPlayer = playerX;
  } else {
    currentPlayer = playerO;
  }

  checkWinner();
}

let gameOver = false;
let restartGameButton;

function checkWinner() {
  for (let winCondition of winningConditions) {
    let a = gameBoard[winCondition[0]];
    let b = gameBoard[winCondition[1]];
    let c = gameBoard[winCondition[2]];

    if (a === b && b === c && a !== "") {
      for (let i = 0; i < gameBoard.length; i++) {
        if (winCondition.includes(i)) {
          gameCells[i].classList.add("winning-game-cell");
        }
      }
      gameOver = true;
      return;
    }
  }
}

function restartGame() {
  gameOver = false;
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  for (let cell of gameCells) {
    cell.innerText = "";
    cell.classList.remove("winning-game-cell");
  }
}
