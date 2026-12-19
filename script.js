const submitBtn = document.getElementById("submit");
const playerInputs = document.getElementById("player-inputs");
const gameBoard = document.getElementById("game-board");
const messageDiv = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let currentPlayer = "";
let currentSymbol = "x";
let gameActive = true;

const winConditions = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6]
];

submitBtn.addEventListener("click", () => {
	player1 = document.getElementById("player-1").value.trim();
	player2 = document.getElementById("player-2").value.trim();

	if (!player1 || !player2) {
		return;
	}

	currentPlayer = player1;
	currentSymbol = "x";
	gameActive = true;

	playerInputs.style.display = "none";
	gameBoard.style.display = "block";
	messageDiv.textContent = `${currentPlayer}, you're up`;
});

cells.forEach((cell) => {
	cell.addEventListener("click", () => {
		if (!gameActive || cell.textContent !== "") {
			return;
		}

		cell.textContent = currentSymbol;

		if (checkWin()) {
			messageDiv.textContent = `${currentPlayer} congratulations you won!`;
			gameActive = false;
			return;
		}

		const isDraw = [...cells].every((c) => c.textContent !== "");
		if (isDraw) {
			messageDiv.textContent = "It's a draw!";
			gameActive = false;
			return;
		}

		if (currentPlayer === player1) {
			currentPlayer = player2;
			currentSymbol = "o";
		} else {
			currentPlayer = player1;
			currentSymbol = "x";
		}

		messageDiv.textContent = `${currentPlayer}, you're up`;
	});
});

function checkWin() {
	return winConditions.some((condition) => {
		const [a, b, c] = condition;
		return (
			cells[a].textContent === currentSymbol &&
			cells[b].textContent === currentSymbol &&
			cells[c].textContent === currentSymbol
		);
	});
}