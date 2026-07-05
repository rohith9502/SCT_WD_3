const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["","","","","","","","",""];
let gameActive = true;

const player = "X";
const computer = "O";

const winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",playerMove);
});

restartBtn.addEventListener("click",restartGame);

function playerMove(e){

    const index=e.target.dataset.index;

    if(board[index]!=="" || !gameActive) return;

    board[index]=player;
    e.target.textContent=player;

    if(checkWinner(player)){
        statusText.textContent="You Win!";
        gameActive=false;
        return;
    }

    if(board.every(cell=>cell!=="")){
        statusText.textContent="It's a Draw!";
        gameActive=false;
        return;
    }

    statusText.textContent="Computer Turn...";
    setTimeout(computerMove,500);

}

function computerMove(){

    let empty=board
    .map((v,i)=>v===""?i:null)
    .filter(v=>v!==null);

    if(empty.length===0) return;

    let move=empty[Math.floor(Math.random()*empty.length)];

    board[move]=computer;
    cells[move].textContent=computer;

    if(checkWinner(computer)){
        statusText.textContent="Computer Wins!";
        gameActive=false;
        return;
    }

    if(board.every(cell=>cell!=="")){
        statusText.textContent="It's a Draw!";
        gameActive=false;
        return;
    }

    statusText.textContent="Your Turn (X)";
}

function checkWinner(symbol){

    return winPatterns.some(pattern=>{
        return pattern.every(index=>board[index]===symbol);
    });

}

function restartGame(){

    board=["","","","","","","","",""];
    gameActive=true;

    cells.forEach(cell=>cell.textContent="");

    statusText.textContent="Your Turn (X)";
}