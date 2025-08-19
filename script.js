

let checkGame = (userChoice) =>{
    

    let choices = ['rock' , 'paper' , 'scissor'];
    let computerChoice = choices[Math.floor(Math.random() * 3)];



    let user = document.getElementById('user').innerText = userChoice;
    let computer = document.getElementById('computer').innerText = computerChoice;



    let result = '' ;
    
    
    if(userChoice === computerChoice){ 
        result = "Game Draw";
    } 
    else if(((userChoice === "rock") && (computerChoice === "scissor")) ||
    ((userChoice === "paper") && (computerChoice === "rock")) ||
    ((userChoice === "scissor") && (computerChoice === "paper"))){
        result = "You Win";
    }
    else{
        result = "You Lose";
    }

    
    document.getElementById("result").innerText = result ; 
    
    
    user = '';
    computer = '';


}

