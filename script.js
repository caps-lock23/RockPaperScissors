// Create a function named getComputerChoice
// Create a variable named choice
// Choose a random number between 0 1 and 2
// if choice is 0 then return "rock"
// else if choice is 1 then return "paper"
// else if choice is 2 then return "scissors"

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    switch (choice) {
        case 0:
            return "rock"
        case 1:
            return "paper"
        case 2:
            return "scissors"
    }
}


// Create a function named getHumanChoice
// Create a variable named choice
// Prompt user for input
// return the choice

function getHumanChoice () {
    let choice = prompt('Choose rock, paper, or scissors: ');
    return choice;
}

// Create a function name playGame
// Move playRound function and score variables inside playGame
// Play 5 rounds

function playGame() {
// Create a function named playRound
// Define two parameter for playRound: humanChoice and computerChoice
// Make the parameter case-insensitive
// Show who win in the round at console
// Increment the winner score

    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase(); 
        if(humanChoice == computerChoice) {
            console.log("Its a tie");
        } else if ((humanChoice == 'rock' && computerChoice == 'scissors') || (humanChoice == 'paper' && computerChoice == 'rock') || (humanChoice == 'scissors' && computerChoice == 'paper')){
            console.log(`${humanChoice} beats ${computerChoice}, you win!`);
            humanScore++;
        } else {
            console.log(`${computerChoice} beats ${humanChoice}, you lose!`);
            computerScore++
        }
    }


    for (let i = 0; i < 5; i++){
            let humanSelection = getHumanChoice();
            let computerSelection = getComputerChoice();

            playRound(humanSelection, computerSelection);

            console.log(`Player : ${humanScore}\nComputer : ${computerScore}`);
    }
}

playGame();