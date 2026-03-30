let humanScoreText = document.querySelector("#PScore");
let npcScoreText = document.querySelector("#NPCScore");
let npc_Choice
let round = 1;
const rockbtn = document.querySelector("#rock");
const paperbtn = document.querySelector("#paper");
const scissorsbtn = document.querySelector("#scissors");
const playBtn = document.querySelector("#play");
let humanScore = 0;
let npcScore = 0;

// humanScoreText.textContent = humanScore;
// npcScoreText.textContent = npcScore;
        
function getComputerChoice() {
    let randomNum

    function getRandomArbitrary(min, max) {
    randomNum = Math.floor(Math.random() * (max - min) + min);
        return randomNum;
    }

    getRandomArbitrary(1, 4)
    let rock;
    let paper;
    let scissors;
    if (randomNum == 1 ) {
        rock = "rock";
        npc_Choice = rock;
        console.log(npc_Choice)

    } else if (randomNum == 2) {
        paper = "paper";
        npc_Choice = paper;
        console.log(npc_Choice)


    }else if (randomNum == 3) {
        scissors = "scissors";
        npc_Choice = scissors
        console.log(npc_Choice)
    }
    return npc_Choice;
}

function setRock() {
    hu_Choice = "rock";
    console.log(hu_Choice);
}

function setPaper() {
    hu_Choice = "paper";
    console.log(hu_Choice);
}

function setScissors() {
    hu_Choice = "scissors";
    console.log(hu_Choice);
}

rockbtn.addEventListener("click", setRock);
paperbtn.addEventListener("click", setPaper);
scissorsbtn.addEventListener("click", setScissors);
playBtn.addEventListener("click", playRound);


function playRound () {

    if (hu_Choice != null) {
        getComputerChoice();
    }

    if (hu_Choice === "rock" && npc_Choice === "rock") {
        console.log("tie!");

        console.log(humanScore)
        console.log(npcScore)
    } else if (hu_Choice === "paper" && npc_Choice === "paper") {
        console.log("tie!");

        console.log(humanScore)
        console.log(npcScore)
    } else if (hu_Choice === "scissors" && npc_Choice === "scissors") {
        console.log("tie!");

        console.log(humanScore)
        console.log(npcScore)
    } else  if (hu_Choice === "rock" && npc_Choice === "paper") {
        humanScore +=0;
        npcScore +=1;
        console.log("Hooman lost point, NPC wins point!");

        console.log(humanScore)
        console.log(npcScore)

        humanScoreText.textContent = humanScore;
        npcScoreText.textContent = npcScore;
    } else  if (hu_Choice === "rock" && npc_Choice === "scissors") {
        humanScore +=1;
        npcScore +=0;
        console.log("NPC lost point, Hooman wins point!");

        console.log(humanScore)
        console.log(npcScore)

        humanScoreText.textContent = humanScore;
        npcScoreText.textContent = npcScore;
    }else  if (hu_Choice === "paper" && npc_Choice === "rock") {
        humanScore +=1;
        npcScore +=0;
        console.log("NPC lost point, Hooman wins point!");

        console.log(humanScore)
        console.log(npcScore)

        humanScoreText.textContent = humanScore;
        npcScoreText.textContent = npcScore;
    } else  if (hu_Choice === "paper" && npc_Choice === "scissors") {
        humanScore +=0;
        npcScore +=1;
        console.log("Hooman lost point, NPC wins point!");

        console.log(humanScore)
        console.log(npcScore)

        humanScoreText.textContent = humanScore;
        npcScoreText.textContent = npcScore;
    }else  if (hu_Choice === "scissors" && npc_Choice === "rock") {
        humanScore +=0;
        npcScore +=1;
        console.log("Hooman lost point, NPC wins point!");

        console.log(humanScore)
        console.log(npcScore)

        humanScoreText.textContent = humanScore;
        npcScoreText.textContent = npcScore;
    } else  if (hu_Choice === "scissors" && npc_Choice === "paper") {
        humanScore +=1;
        npcScore +=0;
        console.log("NPC lost point, Hooman wins point!");

        console.log(humanScore)
        console.log(npcScore)

        humanScoreText.textContent = humanScore;
        npcScoreText.textContent = npcScore;
    }
    checkScoreReal();
}

function checkScore() {
    if (round == 1) {
        round += 1;
    }
    if (round == 2 ) {
        round += 1;
    }
        if (round == 3 ) {
        round += 1;
    }
        if (round == 4 ) {
        round += 1;
    }
        if (round == 5 ) {
        playRound();
        if (humanScore > npcScore) {
            console.log("Human is the winner")
            alert("Human is the winner!")
        }else if (npcScore > humanScore) {
            console.log("NPC is the winner")
            alert("NPC is the winner!")
        }else {
            console.log("Its a tie, No one Wins today!")
            alert("Its a tie!!!")
        }
    }
}

function checkScoreReal() {
    if (humanScore == 5) {
        alert("Human Wins!");
    }   else if (npcScore == 5) {
        alert("NPC Wins!");
    }
}
