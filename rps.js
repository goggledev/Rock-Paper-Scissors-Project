// Create variable to hold computer choice named "computer", The value is stored as a Integer from 0 to 2
let computer = 0
// Create array variable named "choice" varible with "rock", "paper", "scissors". in the that order as items
const choice = ["rock", "paper", "scissors"]
// Create function named getComputerChoice to generate and return a random interger between 0 and 2 "computer"
function getComputerChoice() {
    const randomint = Math.floor(Math.random()*3) + 0
    return randomint
}
// The value generated from getComputerChoice gets stored in computer and used as an index number for "choice"
computer = getComputerChoice()
// Test step "getComputerChoice" function
// console.log(computer)