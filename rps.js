// Create variable to hold computer choice named "computer", the value will be a string
let computer = "";

//Create varible to hold player choice named "human", the value is stored as a string
let human = "";

//Create two varibles for scores named "humanscore" and "computerscore" to hold points and intergers.
let humanscore = 0;
let computerscore = 0;

// Create function named getComputerChoice to generate and return a random interger between 0 and 2.
// The function the returns a value using the random integer as a index for "choice" array.
function getComputerChoice() {
    const randomint = Math.floor(Math.random()*3) + 0
    const choice = ["rock", "paper", "scissors"]
    return choice[randomint]
};

// The value generated from getComputerChoice gets stored in computer for usage later
//computer = getComputerChoice();

// console.log(computer) // Test step "getComputerChoice" function (Status: Working as intended)

// Create a function named "getHumanChoice" that prompts the player for a string of "rock", "paper", or "scissors"
//the string converts string to lower case to make choice case-insensetive

function getHumanChoice() {
    let choice = window.prompt("rock, paper, or scissors?")
    choice = choice.toLowerCase()
    return choice
};

//human = getHumanChoice()
//console.log(human)// test status: Working as intended

//Create function named "playRound" as the main game the function.
//it should take both "computer" and "human" as paramaters.
//Function Logic: will the computer choice as a case and weigh player choice against it using if/else withn case tree.
//the outcome of the rock paper scissors match is scored
function playRound(computerChoice, humanChoice) {
    switch (computerChoice) {
        case "rock":
            if (humanChoice == "paper") {
                console.log(`You win! ${humanChoice} beats ${computerChoice}!`);
                humanscore++;
            } else if (humanChoice == "scissors") {
                console.log(`You lose... ${computerChoice} beats ${humanChoice}!`);
                computerscore++;
            } else {
                console.log(`It was a tie ${computerChoice} vs. ${humanChoice}`);
            }
            break;
        
        case "paper":
            if (humanChoice == "scissors") {
                console.log(`You win! ${humanChoice} beats ${computerChoice}!`);
                humanscore++;
            } else if (humanChoice == "rock") {
                console.log(`You lose... ${computerChoice} beats ${humanChoice}!`);
                computerscore++;
            } else {
                console.log(`It was a tie ${computerChoice} vs. ${humanChoice}`);
            }
            break;

        case "scissors":
            if (humanChoice == "rock") {
                console.log(`You win! ${humanChoice} beats ${computerChoice}!`);
                humanscore++;
            } else if (humanChoice == "paper") {
                console.log(`You lose... ${computerChoice} beats ${humanChoice}!`);
                computerscore++;
            } else {
                console.log(`It was a tie ${computerChoice} vs. ${humanChoice}`);
            }
            break;
    
        default:
            break;
    }
    
}

computer = getComputerChoice();
human = getHumanChoice();
playRound(computer,human)