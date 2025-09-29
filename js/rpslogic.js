function getComputerChoice() {
  let choice = "";
  let somenumber = Math.random();
  if (somenumber <= 0.33) choice = "rock";
  else if (somenumber > 0.33 && somenumber < 0.66) choice = "paper";
  else if (somenumber >= 0.66) choice = "scissors";
  return choice;
}

function getHumanChoice() {
  let choice = prompt("Rock, paper or scissors?", "rock");
  choice = choice.toLowerCase();
  return choice;
}

function playGame(roundsAmount) {
  //Score counters
  let humanScore = 0;
  let computerScore = 0;

  //Play given amount of rounds
  for (let index = 0; index < roundsAmount; index++) {
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(computerSelection, humanSelection);
    showScore();
  }

  function playRound(computerChoice, humanChoice) {
    /* Check all draw conditions first */
    if (computerChoice === humanChoice) {
      console.log(`A draw! You both picked ${humanChoice}! Try again.`);
      computerSelection = getComputerChoice();
      humanSelection = getHumanChoice();
      playRound(computerSelection, humanSelection);
    }
    // Then if computer choosed rock, check human lose condition (scissors)
    else if (computerChoice === "rock") {
      if (humanChoice === "scissors") {
        console.log("You lost! Rock beats scissors!");
        computerScore++;
        // Only possible option remains when human wins round (paper)
      } else {
        console.log("You win! Paper beats rock!");
        humanScore++;
      }
      // Same if computer choosed paper, check human lose condition (rock)
    } else if (computerChoice === "paper") {
      if (humanChoice === "rock") {
        console.log("You lost! Paper beats rock!");
        computerScore++;
        // Only possible option remains when human wins round (scissors)
      } else {
        console.log("You win! Scissors beats paper!");
        humanScore++;
      }
      // Then last remaining option for computer is scissors, again first check human lose condition (paper)
    } else if (humanChoice === "paper") {
      console.log("You lost! Scissors beats paper!");
      computerScore++;
      // Only possible option remains when human wins round (rock)
    } else {
      console.log("You win! Rock beats scissors!");
      humanScore++;
    }
  }
  function showScore() {
    console.log(
      `Current score\nComputer: ${computerScore}\nYou: ${humanScore}`
    );
  }
}

playGame(5);