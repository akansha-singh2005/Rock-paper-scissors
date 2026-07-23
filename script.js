let userscore=0;
let compscore=0;
const msg=document.querySelector("#msg");
const choices=document.querySelectorAll(".choice");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIndx=Math.floor(Math.random()*3);
    return options[randIndx];
}
const drawGame=()=>{
    console.log("Game was Draw");
    msg.innerText="Game Was Draw. Play Again!";
    msg.style.backgroundColor="#2780e6";
}
const showWinner=(userWin , userchoice,compChoice)=>{
    if(userWin){
        userscore++;
        userScorePara.innerText=userscore;
        msg.innerText=`You Win! Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor="#0ec44e";
    }else{
        compscore++;
        compScorePara.innerText=compscore;
        msg.innerText=`You Lose! ${compChoice} beats Your ${userchoice}`;
        msg.style.backgroundColor="#b71c26";
    }
}

const playGame=(userchoice)=>{
    console.log("User Choice=",userchoice)
    const compChoice=genCompChoice();
    console.log("Computer Choice=",compChoice);

    if (userchoice===compChoice){
        drawGame();

    }else{
        let userWin=true;
        if (userchoice==="rock"){
            userWin=compChoice==="paper"?false:true;
        }else if(userchoice==="paper"){
            userWin=compChoice==="scissors"?false:true;
        }else{
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userchoice,compChoice);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click", () =>{
        const userchoice=choice.getAttribute("id");
        
        playGame(userchoice);
    })
})