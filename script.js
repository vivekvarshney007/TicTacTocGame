const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");
const message = document.getElementById("message");

const restartBtn = document.getElementById("restartBtn");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

let board = ["", "", "", "", "", "", "", "", ""];

let playerScore = 0;
let computerScore = 0;

let gameActive = true;
let playerTurn = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Player Move
cells.forEach(cell => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (!gameActive || !playerTurn || board[index] !== "") {
            return;
        }

        makeMove(index, "X");

        if (checkWinner("X")) {
            endGame("You Win! 🎉", "player");
            return;
        }

        if (!board.includes("")) {
            endGame("Match Draw! 🤝", "draw");
            return;
        }

        playerTurn = false;
        statusText.textContent = "Computer Thinking... 🤖";

        setTimeout(computerMove, 500);

    });

});

// Make Move
function makeMove(index, symbol) {

    board[index] = symbol;

    cells[index].textContent = symbol;

    cells[index].classList.add(
        symbol.toLowerCase()
    );

}

// Check Winner
function checkWinner(symbol) {

    return winningConditions.some(condition => {

        return condition.every(index => {
            return board[index] === symbol;
        });

    });

}

// Computer AI Move
function computerMove() {

    if (!gameActive) return;

    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = "O";

            let score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }

        }

    }

    if (bestMove !== -1) {

        makeMove(bestMove, "O");

    }

    if (checkWinner("O")) {
        endGame("Computer Wins! 🤖", "computer");
        return;
    }

    if (!board.includes("")) {
        endGame("Match Draw! 🤝", "draw");
        return;
    }

    playerTurn = true;

    statusText.textContent = "Your Turn (X)";

}

// AI Intelligence - Minimax
function minimax(newBoard, depth, isMaximizing) {

    if (checkWinner("O")) return 10 - depth;

    if (checkWinner("X")) return depth - 10;

    if (!newBoard.includes("")) return 0;

    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {

            if (newBoard[i] === "") {

                newBoard[i] = "O";

                let score = minimax(newBoard, depth + 1, false);

                newBoard[i] = "";

                bestScore = Math.max(score, bestScore);

            }

        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {

            if (newBoard[i] === "") {

                newBoard[i] = "X";

                let score = minimax(newBoard, depth + 1, true);

                newBoard[i] = "";

                bestScore = Math.min(score, bestScore);

            }

        }

        return bestScore;

    }

}

// End Game
function endGame(result, winner) {

    gameActive = false;

    statusText.textContent = result;
    message.textContent = result;

    if (winner === "player") {

        playerScore++;
        playerScoreText.textContent = playerScore;

    }

    if (winner === "computer") {

        computerScore++;
        computerScoreText.textContent = computerScore;

    }

}

// Restart Game
restartBtn.addEventListener("click", restartGame);

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    gameActive = true;
    playerTurn = true;

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("x", "o");

    });

    statusText.textContent = "Your Turn (X)";
    message.textContent = "🏆 Try to win!";

}