const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

// Jeetne ki saari possible combinations (Rows, Columns, aur Diagonals)
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

// Cell par click karne ka logic
function cellClicked() {
    const cellIndex = this.getAttribute('data-index');

    // Agar cell pehle se bhari ho ya game khatam ho chuka ho, toh kuch mat karo
    if (options[cellIndex] !== "" || !isGameActive) {
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

// Cell ko update karne ke liye
function updateCell(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer); // X ya O ka color style apply karne ke liye
}

// Player badalne ke liye
function changePlayer() {
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// Winner check karne ka logic
function checkWinner() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const condition = winningConditions[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];

        if (cellA === "" || cellB === "" || cellC === "") {
            continue;
        }
        if (cellA === cellB && cellB === cellC) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
        statusText.style.color = "#00ecbc";
        isGameActive = false;
        return;
    }

    // Agar saari cells bhar gayi hain aur koi nahi jeeta, toh Draw
    if (!options.includes("")) {
        statusText.textContent = "😲 Game Draw!";
        statusText.style.color = "#ffbc00";
        isGameActive = false;
        return;
    }

    // Agar koi nahi jeeta aur jagah bachi hai, toh agle player ki baari
    changePlayer();
}

// Game dobara shuru karne ke liye
function restartGame() {
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    statusText.style.color = "#fff";
    isGameActive = true;
    
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('X', 'O');
    });
}

// Event Listeners jodna
cells.forEach(cell => cell.addEventListener('click', cellClicked));
resetBtn.addEventListener('click', restartGame);