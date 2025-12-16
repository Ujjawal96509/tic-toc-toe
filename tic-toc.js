let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-game");
let msgContainer = document.querySelector(".msgcontainner");
let msg = document.querySelector("#msg");

let turn = true; // true for O, false for X

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6],
];

const resetGame = () => {
    turn = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turn) {
            box.innerText = "O";
             box.style.color = "white";           // O player text color
            box.style.backgroundColor ="red"; 
        
        // else {
        //     box.innerText = "X";
        //      box.style.color = "white";           // Xplayer text color
        //     box.style.backgroundColor = "blue"; 
         
        // }


        turn = !turn;
        box.disabled = true;
        checkWin();
        if (!msgContainer.classList.contains("hide")) return;

            setTimeout(computerMove, 300); 
       } 
    });
});


function computerMove() {
    let available = [...boxes].filter(b => b.innerText === "");

    if (available.length === 0) return;

    let randomBox = available[Math.floor(Math.random() * available.length)];

    // Computer = X
    randomBox.innerText = "X";
    randomBox.style.color = "white";
    randomBox.style.backgroundColor = "blue";
    randomBox.disabled = true;

    turn = true;
    checkWin();
}



const disableBoxes = () => {
    boxes.forEach((box) => box.disabled = true);
};

const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "";  // reset color
        box.style.color = "";
    });
};

const showWin = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWin = () => {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        let pos1 = boxes[a].innerText;
        let pos2 = boxes[b].innerText;
        let pos3 = boxes[c].innerText;

        if (pos1 && pos1 === pos2 && pos2 === pos3) {
            showWin(pos1);
            return;
        }
    }

    // Check for draw
    let allFilled = [...boxes].every(box => box.innerText !== "");
    if (allFilled) {
        msg.innerText = "It's a Draw!";
        msgContainer.classList.remove("hide");
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);


   