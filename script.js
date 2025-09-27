let userScore = 0
let computerScore = 0

const choices = document.querySelectorAll(".choice")
const msg = document.getElementById("msg")
const userScorePara = document.getElementById("user-score")
const computerScorePara = document.getElementById("computer-score")
const resetBtn = document.getElementById("reset-btn")

for (let choice of choices) {
    choice.addEventListener("click", function () {
        const userChoice = choice.getAttribute("id")
        playGame(userChoice)
    })
}

function generateComputerChoice() {
    const options = ["rock", "paper", "scissors"]
    const randomIndex = Math.floor(Math.random() * 3)
    return options[randomIndex]
}

function drawGame() {
    msg.innerText = "Draw, Play Again"
    msg.style.backgroundColor = "gray"
}

function showWinner(userWin, computerChoice, userChoice) {
    if (userWin) {
        msg.innerText = `you win, your choice ${userChoice}, computer choice ${computerChoice}`
        msg.style.backgroundColor = "green"
        userScore++
        userScorePara.innerText = userScore
    } else {
        msg.innerText = `you loose, your choice ${userChoice}, computer choice ${computerChoice}`
        msg.style.backgroundColor = "red"
        computerScore++
        computerScorePara.innerText = computerScore
    }
}

function playGame(userChoice) {
    const computerChoice = generateComputerChoice()


    if (userChoice === computerChoice) {
        drawGame()
    } else {
        let userWin = true
        if (userChoice === "rock") {
            //  userWin = computerChoice === "scissors" ? true : false
            if (computerChoice === "scissors") {
                userWin = true
            } else {
                userWin = false
            }
        } else if (userChoice === "paper") {
            if (computerChoice === "rock") {
                userWin = true
            } else {
                userWin = false
            }
        } else {
            if (computerChoice === "paper") {
                userWin = true
            } else {
                userWin = false
            }
        }
        showWinner(userWin, computerChoice, userChoice)
    }
}