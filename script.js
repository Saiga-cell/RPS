let humanScore = 0;
let npcScore = 0;
let hu_Choice
let npc_Choice
let round = 1;

function getComputerChoice() {
    let randomNum

    function getRandomArbitrary(min, max) {
    randomNum = Math.floor(Math.random() * (max - min) + min);
        return randomNum;
    }

    getRandomArbitrary(1, 4)
    console.log(randomNum)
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

function getHumanChoice() {
    hu_Choice = prompt("Whats ur move?", "rock").toLowerCase();
    if (hu_Choice === "rock") {
        console.log(hu_Choice);
    } else if (hu_Choice == "paper") {
        console.log(hu_Choice);
    }else if (hu_Choice == "scissors") {
        console.log(hu_Choice);
    }

    return hu_Choice;
}


function playRound (humanChoice, npcChoice) {
    const humanSelection = getHumanChoice().toLowerCase();
    const npcSelection = getComputerChoice();
    
    humanChoice = humanSelection;
    npcChoice = npcSelection;

    if (humanSelection === "rock" && npcSelection === "rock") {
        console.log("tie!");

        console.log(humanScore)
        console.log(npcScore)
    } else if (humanSelection === "paper" && npcSelection === "paper") {
        console.log("tie!");

        console.log(humanScore)
        console.log(npcScore)
    } else if (humanSelection === "scissors" && npcSelection === "scissors") {
        console.log("tie!");

        console.log(humanScore)
        console.log(npcScore)
    } else  if (humanSelection === "rock" && npcSelection === "paper") {
        humanScore +=0;
        npcScore +=1;
        console.log("Hooman lost point, NPC wins point!");


        console.log(humanScore)
        console.log(npcScore)
    } else  if (humanSelection === "rock" && npcSelection === "scissors") {
        humanScore +=1;
        npcScore +=0;
        console.log("NPC lost point, Hooman wins point!");

        console.log(humanScore)
        console.log(npcScore)
    }else  if (humanSelection === "paper" && npcSelection === "rock") {
        humanScore +=1;
        npcScore +=0;
        console.log("NPC lost point, Hooman wins point!");

        console.log(humanScore)
        console.log(npcScore)
    } else  if (humanSelection === "paper" && npcSelection === "scissors") {
        humanScore +=0;
        npcScore +=1;
        console.log("Hooman lost point, NPC wins point!");
        
        console.log(humanScore)
        console.log(npcScore)
    }else  if (humanSelection === "scissors" && npcSelection === "rock") {
        humanScore +=0;
        npcScore +=1;
        console.log("Hooman lost point, NPC wins point!");

        console.log(humanScore)
        console.log(npcScore)
    } else  if (humanSelection === "scissors" && npcSelection === "paper") {
        humanScore +=1;
        npcScore +=0;
        console.log("NPC lost point, Hooman wins point!");
        
        console.log(humanScore)
        console.log(npcScore)
    }
}

function playGame() {
    if (round == 1) {
        playRound();
        round += 1;
    }
    if (round == 2 ) {
        playRound();
        round += 1;
    }
        if (round == 3 ) {
        playRound();
        round += 1;
    }
        if (round == 4 ) {
        playRound();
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

playGame();
