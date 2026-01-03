function play(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    if (!choices.includes(playerChoice)) {
      document.getElementById("result").textContent = "Invalid choice!";
      return;
    }
  
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let resultText = `You chose ${playerChoice}. Computer chose ${computerChoice}. `;
  
    if (playerChoice === computerChoice) {
      resultText += "It's a draw!";
    } else if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      resultText += "You win! 🎉";
    } else {
      resultText += "You lose! 😢";
    }
  
    const resultEl = document.getElementById("result");
    resultEl.textContent = resultText;
  
    // Add animation to result
    const game = document.getElementById("game");
    game.classList.remove("shake"); // reset
    void game.offsetWidth; // trigger reflow
    game.classList.add("shake");
  }
  