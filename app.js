let user_Score=0;
let computer_Score=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
let user_Score_parah=document.querySelector("#user-score");
let computer_Score_parah=document.querySelector("#computer-score")

const computerChoice=()=>{
   let options=["rock","paper","scissors"];
   const randomIndex=Math.floor(Math.random()*3);
   return options[randomIndex];
};


const drawGame=()=>{
    //console.log("Game Was Draw");
    msg.innerText="Game was Draw";
    msg.style.backgroundColor="gray";
}

const showWinner=(userwin,user_choice_id,compChoice)=>{
    if(userwin){
        //console.log("You Win");
        msg.innerText=`You Win !!!${user_choice_id} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        user_Score++;
        user_Score_parah.innerText=user_Score;
    }else{
        //console.log("You Loss");
        msg.innerText=`You Lose !!!${compChoice} beats ${user_choice_id} `;
        msg.style.backgroundColor="red"
        computer_Score++;
        computer_Score_parah.innerText=computer_Score;
    }

}

const playGame=(user_choice_id)=>{
    //console.log("user-choice=",user_choice_id);
    const compChoice=computerChoice();
    //console.log("Comp-choice=",compChoice);

    if(user_choice_id===compChoice){
       drawGame();
    }else{
        let userwin=true;
        if(user_choice_id==="rock"){
            if(compChoice=="scissors"){
                userwin=true;
            }else if(compChoice=="paper"){
                userwin=false;

            }
        }else if(user_choice_id==="paper"){
            if(compChoice=="rock"){
                userwin=true;
            }else if(compChoice=="scissors"){
                userwin=false;

            }
        }else if(user_choice_id==="scissors"){
            if(compChoice=="paper"){
                userwin=true;
            }else if(compChoice=="rock"){
                userwin=false;

            }
        }
        showWinner(userwin,user_choice_id,compChoice);
    }

  
};

choices.forEach((choices)=>{
 //console.log(choices);
 choices.addEventListener("click",()=>{
  
    const user_choice_id=choices.getAttribute("id");
      //console.log("Choice was Clicked",user_choice_id);
      playGame(user_choice_id);
 });

});