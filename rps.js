// Create variable to hold computer choice named "computer", the value will be a string
let computer = "";

//Create varible to hold player choice named "human", the value is stored as a string
let human = "";

// Create function named getComputerChoice to generate and return a random interger between 0 and 2.
// The function the returns a value using the random integer as a index for "choice" array.
function getComputerChoice() {
    const randomint = Math.floor(Math.random()*3) + 0
    const choice = ["rock", "paper", "scissors"]
    return choice[randomint]
};

// The value generated from getComputerChoice gets stored in computer for usage later
computer = getComputerChoice();

// console.log(computer) // Test step "getComputerChoice" function (Status: Working as intended)

// Create a function named "getHumanChoice" that prompts the player for a string of "rock", "paper", or "scissors"
//the string converts string to lower case to make choice case-insensetive

function getHumanChoice() {
    let choice = window.prompt("rockk, paper, or scissors?")
    choice = choice.toLowerCase()
    return choice
};

human = getHumanChoice()
console.log(human)