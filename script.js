let gameBtn = document.querySelectorAll('.game-btn');
let resetBtn = document.querySelector('#reset-btn');
let newGameBtn = document.querySelector('#new-game-btn');
let msgContainer = document.querySelector('.msg-container');
let winMsg = document.querySelector('#win-msg');
let turnO = true;
let count = 0;
const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

const resetGame = () => {
    turnO = true;
    enableBtns();
    msgContainer.classList.add("hide");
    count = 0;
}

const disableBtns = () => {
    for(let btn of gameBtn) {
        btn.disabled = true;
    }
}

const enableBtns = () => {
    for(let btn of gameBtn) {
        btn.disabled = false;
        btn.innerHTML = "";
    }
}

gameBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (turnO) {
            btn.innerText = "O";
            turnO = false;
        } else {
            btn.innerText = 'X';
            turnO = true;
        }
        btn.disabled = true;
        count++;
        checkWinner();
        if(count === 9) {
            gameDraw();
            console.log("draw");
        }
    });
});

const checkWinner = () => {
    for(pattern of winPatterns) {
        let pos1 = gameBtn[pattern[0]].innerText;
        let pos2 = gameBtn[pattern[1]].innerText;
        let pos3 = gameBtn[pattern[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!="") {
            if(pos1===pos2 && pos2===pos3) {
                // console.log("winner", pos1);
                showWinner(pos1);
            }
        }
    }
};

const showWinner = (winner) => {
    winMsg.innerHTML = `Congratulations!<br>Winner is Player ${winner}.`;
    msgContainer.classList.remove("hide");
    disableBtns();
};

const gameDraw = () => {
    winMsg.innerHTML = `The game is a draw. No one wins!`;
    msgContainer.classList.remove("hide");
    disableBtns();
};

resetBtn.addEventListener("click",resetGame);
newGameBtn.addEventListener("click",resetGame);