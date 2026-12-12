// Create variable to hold computer choice named "computer", the value will be a string
//used for testing
//let computer = "";

//Create varible to hold player choice named "human", the value is stored as a string
//used for testing
//let human = "";

//Create two varibles for scores named "humanscore" and "computerscore" to hold points and intergers.
// moved into "playGame" function.
//let humanscore = 0;
//let computerscore = 0;

// Create function named getComputerChoice to generate and return a random interger between 0 and 2.
// The function the returns a value using the random integer as a index for "choice" array.
function getComputerChoice() {
    const randomint = Math.floor(Math.random()*3) + 0
    const choice = ["rock", "paper", "scissors"]
    return choice[randomint]
};

// The value generated from getComputerChoice gets stored in computer for usage later
//computer = getComputerChoice();

// console.log(computer) // (Status: Working as intended)

// Create a function named "getHumanChoice" that prompts the player for a string of "rock", "paper", or "scissors"
//the string converts string to lower case to make choice case-insensetive

function getHumanChoice() {
    let choice = window.prompt("rock, paper, or scissors?")
    choice = choice.toLowerCase()
    return choice
};

//human = getHumanChoice();
//console.log(human) //  Status: Working as intended

//Create function named "playRound" as the main game the function.
//it should take both "computer" and "human" as paramaters.
//Function Logic: will the computer choice as a case and weigh player choice against it using if/else withn case tree.
//the outcome of the rock paper scissors match is scored
function playRound(computerChoice, humanChoice) {
    switch (computerChoice) {
        case "rock":
            if (humanChoice == "paper") {
                console.log(`Match: Human, ${humanChoice} beats ${computerChoice}!`);
                return true    //humanscore++;
            } else if (humanChoice == "scissors") {
                console.log(`Match: Computer, ${computerChoice} beats ${humanChoice}!`);
                return false    //computerscore++;
            } else {
                console.log(`Match: Tie, ${computerChoice} vs. ${humanChoice}`);
            }
            break;
        
        case "paper":
            if (humanChoice == "scissors") {
                console.log(`Match: Human, ${humanChoice} beats ${computerChoice}!`);
                return true    //humanscore++;
            } else if (humanChoice == "rock") {
                console.log(`Match: Computer, ${computerChoice} beats ${humanChoice}!`);
                return false    //computerscore++;
            } else {
                console.log(`Match: Tie, ${computerChoice} vs. ${humanChoice}`);
            }
            break;

        case "scissors":
            if (humanChoice == "rock") {
                console.log(`Match: Human, ${humanChoice} beats ${computerChoice}!`);
                return true    //humanscore++;
            } else if (humanChoice == "paper") {
                console.log(`Match: Computer, ${computerChoice} beats ${humanChoice}!`);
                return false    //computerscore++;
            } else {
                console.log(`Match: Tie, ${computerChoice} vs. ${humanChoice}`);
            }
            break;
    
        default:
            break;
    }
    
};

//computer = getComputerChoice();
//human = getHumanChoice();
//playRound(computer,human);
//step 5 Status : Working as intended

//Step 6: Create function (playGame) to play a game of 5 rounds.
//create funtion to generate and return choices to keep varibales "unlocked"
//Create loop inside "playGame" to run 5 times for 5 matches while keeping score.
//move scores inside function to eliminate them as Globals
//announce rounds (Round: 1, Round: 2, ...Round:n)
//print out score after every round(?)

function getChoices() {
    const human = getHumanChoice();
    const computer = getComputerChoice();
    return {human, computer};
}

function playGame() {
    let humanscore = 0
    let computerscore = 0
    
    for (i = 1; i < 6; i++){
        console.log(`Round: ${i}`);
        let {human, computer} = getChoices();
        let scoring = playRound(computer,human);

        switch (scoring) {
            case true:
                humanscore++;
                break;
            case false:
                computerscore++;
                break;
            default:
                break;
        };
        alert(`human: ${humanscore} | computer: ${computerscore}`)
    };

    if (humanscore === computerscore) {
        alert("Game tied");
        return;
    }
    else {
        (humanscore > computerscore) ? alert("Congrats!! you win!!") : alert("Computer wins.");
    }
}

playGame()