
document.addEventListener("DOMContentLoaded", () => {
    if (typeof Chess === "undefined") {
        console.error("Chess.js failed to load!");
        return;
    }

    const game = new Chess();

    const board = document.getElementById("chessBoard");
    const status = document.getElementById("gameStatus");
    const turnInfo = document.getElementById("turnInfo");
    const history = document.getElementById("moveHistory");
    const undoButton = document.getElementById("undoMove");
    const restartButton = document.getElementById("restartGame");

    if (!board) {
        console.error("Chessboard HTML not found!");
        return;
    }

    const pieces = {
        wk: "♔", wq: "♕", wr: "♖",
        wb: "♗", wn: "♘", wp: "♙",
        bk: "♚", bq: "♛", br: "♜",
        bb: "♝", bn: "♞", bp: "♟"
    };

  let selectedSquare = null;
let legalMoves = [];

let whiteTime = 600;
let blackTime = 600;
let clockInterval = null;
let clockStarted = false;
let timeout = false;
  
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return String(minutes).padStart(2, "0") + ":" +
           String(remaining).padStart(2, "0");
}

function updateClocks() {
    document.getElementById("whiteClock").textContent =
        formatTime(whiteTime);

    document.getElementById("blackClock").textContent =
        formatTime(blackTime);

    document.getElementById("whiteClock").classList.toggle(
        "active-clock",
        game.turn() === "w" && !timeout
    );

    document.getElementById("blackClock").classList.toggle(
        "active-clock",
        game.turn() === "b" && !timeout
    );
}

function stopClock() {
    clearInterval(clockInterval);
    clockInterval = null;
}

function startClock() {
    if (clockStarted || timeout) return;

    clockStarted = true;

    clockInterval = setInterval(() => {
      if (game.game_over()) {
            stopClock();
            return;
        }

        if (game.turn() === "w") {
            whiteTime--;
        } else {
            blackTime--;
        }

        updateClocks();

        if (whiteTime <= 0 || blackTime <= 0) {
            timeout = true;
            stopClock();

            const winner = whiteTime <= 0 ? "Black" : "White";

            status.textContent = winner + " wins on time!";
            turnInfo.textContent = "Time expired.";

            board.style.pointerEvents = "none";
        }
    }, 1000);
}

function renderBoard() {
    board.innerHTML = "";

        const position = game.board();

        position.forEach((row, rowIndex) => {
            row.forEach((piece, colIndex) => {
                const square = document.createElement("div");
                const squareName =
                    "abcdefgh"[colIndex] + (8 - rowIndex);

                square.className = "chess-square " +
                    ((rowIndex + colIndex) % 2 === 0
                        ? "light" : "dark");

                if (selectedSquare === squareName) {
                    square.classList.add("selected");
                }

                const target = legalMoves.find(
                    move => move.to === squareName
                );

                if (target) {
                    square.classList.add(
                        piece ? "capture" : "legal"
                    );
                }

               if (piece) {
    const color = piece.color === "w" ? "w" : "b";

    square.textContent = pieces[color + piece.type];

    square.classList.add(
        piece.color === "w" ? "white-piece" : "black-piece"
    );
}
                square.addEventListener("click", () => {
                    handleSquareClick(squareName);
                });

                board.appendChild(square);
            });
        });

        updateGameInfo();
    }

    function handleSquareClick(square) {
        if (game.game_over()) return;

        const piece = game.get(square);

        if (selectedSquare) {
            const move = legalMoves.find(
                item => item.to === square
            );

            if (move) {
                try {
                    const result = game.move({
                        from: selectedSquare,
                        to: square,
                        promotion: "q"
                    });

                    if (result) {
    if (!clockStarted) {
        startClock();
    }

    selectedSquare = null;
    legalMoves = [];
    renderBoard();
    return;
}
                } catch (error) {
                    console.error(error);
                }
            }
        }

        if (piece && piece.color === game.turn()) {
    selectedSquare = square;
            legalMoves = game.moves({
                square,
                verbose: true
            });
        } else {
            selectedSquare = null;
            legalMoves = [];
        }

        renderBoard();
    }

    function updateGameInfo() {
        updateClocks();
        const turn = game.turn() === "w" ? "White" : "Black";

        if (game.in_checkmate()) {
            status.textContent = "Checkmate!";
            turnInfo.textContent =
                (game.turn() === "w" ? "Black" : "White") + " wins!";
        } else if (game.in_draw()) {
            status.textContent = "Draw!";
            turnInfo.textContent = "Game ended in a draw.";
        } else {
            status.textContent = turn + " to move";
            turnInfo.textContent =
                turn + "'s turn" +
                (game.in_check() ? " — Check!" : "");
        }

        const moves = game.history();

        history.innerHTML = moves.length
            ? moves.map((move, index) => {
                return index % 2 === 0
                    ? `<div>${Math.floor(index / 2) + 1}. ${move}`
                    : ` ${move}</div>`;
            }).join("")
            : "No moves yet.";
    }

    undoButton.addEventListener("click", () => {
        game.undo();
        selectedSquare = null;
        legalMoves = [];
        renderBoard();
    });

    restartButton.addEventListener("click", () => {
        game.reset();
        stopClock();

whiteTime = 600;
blackTime = 600;
clockStarted = false;
timeout = false;

board.style.pointerEvents = "auto";
        selectedSquare = null;
        legalMoves = [];
        renderBoard();
    });

    renderBoard();

    console.log("VELCHESS interactive board initialized!");
});
