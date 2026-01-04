let isGameStarted = false;

let startBtn=document.getElementById("startBtn");

let gameBoard=document.getElementById("gameBoard");
gameBoard.style.display="none";

let img1=document.getElementById("img1");
let img2=document.getElementById("img2");

let resultText=document.getElementById("resultText");
resultText.style.display="none";

const images=["rock.png","paper.png","scissors.png"];

startGame = () => {
    console.log("Game Started");
    isGameStarted = true;
    startBtn.disabled = true;
    gameBoard.style.display="flex";

    let randInd1=Math.floor(Math.random()*3);
    let randInd2=Math.floor(Math.random()*3);

    img1.src=`images/${images[randInd1]}`;
    img2.src=`images/${images[randInd2]}`;

    if(randInd1===0){
        if(randInd2===0){
            resultText.textContent="It's a tie!";
        }else if(randInd2===1){
            resultText.textContent="Paper wins!";
        }else{
            resultText.textContent="Rock wins!";
        }
    }else if(randInd1===1){
        if(randInd2===0){
            resultText.textContent="Paper wins!";
        }else if(randInd2===1){
            resultText.textContent="It's a tie!";
        }else{
            resultText.textContent="Scissors wins!";
        }
    }else{
        if(randInd2===0){
            resultText.textContent="Rock wins!";
        }else if(randInd2===1){
            resultText.textContent="Scissors wins!";
        }else{
            resultText.textContent="It's a tie!";
        }
    }

    resultText.style.display="block";
    startBtn.disabled = false;
    startBtn.textContent = "Play Again";
}