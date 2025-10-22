let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let startContainer = document.querySelector(".start-container");
let gameContainer = document.querySelector(".game-container");
let startBtn = document.querySelector("#start-btn");
let player1Input = document.querySelector("#player1");
let player2Input = document.querySelector("#player2");

let player1 = "";
let player2 = "";
let turnO = true;

const winPattern = [
  [0,1,2], [0,3,6], [0,4,8],
  [1,4,7], [2,5,8], [2,4,6],
  [3,4,5], [6,7,8]
];

// Start Game
startBtn.addEventListener("click", () => {
  const p1 = player1Input.value.trim();
  const p2 = player2Input.value.trim();

  if (p1 === "" || p2 === "") {
    alert("Please enter both player names to start the game!");
    return;
  }

  player1 = p1;
  player2 = p2;
  startContainer.classList.add("hide");
  gameContainer.classList.remove("hide");
  resetGame();
});

// Reset Game
const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

// Box Click
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.style.color = "#1E90FF";
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.color = "#FF4500";
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const disableBoxes = () => {
  boxes.forEach(box => box.disabled = true);
};

const enableBoxes = () => {
  boxes.forEach(box => {
    box.disabled = false;
    box.innerText = "";
  });
};

const showWinner = (winnerSymbol) => {
  let winnerName = winnerSymbol === "O" ? player1 : player2;
  msg.innerText = `🏆 Congratulations, ${winnerName} wins!`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPattern) {
    let [a, b, c] = pattern;
    let pos1 = boxes[a].innerText;
    let pos2 = boxes[b].innerText;
    let pos3 = boxes[c].innerText;

    if (pos1 && pos1 === pos2 && pos2 === pos3) {
      showWinner(pos1);
      return;
    }
  }

  // Check Draw
  const isDraw = [...boxes].every(box => box.innerText !== "");
  if (isDraw) {
    msg.innerText = "🤝 It's a Draw!";
    msgContainer.classList.remove("hide");
  }
};

newGameBtn.addEventListener("click", () => {
  resetGame();
  startContainer.classList.remove("hide");
  gameContainer.classList.add("hide");
  msgContainer.classList.add("hide");
  player1Input.value = "";
  player2Input.value = "";
});

resetBtn.addEventListener("click", resetGame);
