const app = document.getElementById("app");

let playerName = "";
let avatar = "😎";
let difficulty = "easy";
let playerScore = 0;
let aiScore = 0;

const winSound = new Audio("https://www.soundjay.com/button/sounds/button-4.mp3");
const loseSound = new Audio("https://www.soundjay.com/button/sounds/button-10.mp3");
const bgMusic = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");

function showStartScreen() {
  app.innerHTML = `
    <div class="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl text-center">
      <h1 class="text-3xl font-bold mb-6 text-cyan-400">
        Rock Paper Scissors ⚡
      </h1>

      <input id="nameInput" type="text" placeholder="Enter your name"
        class="mb-4 w-full px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-cyan-500">

      <select id="avatarSelect"
        class="mb-4 w-full px-4 py-2 rounded-lg text-black focus:ring-2 focus:ring-cyan-500">
        <option value="😎">😎 Cool</option>
        <option value="🔥">🔥 Fire</option>
        <option value="👑">👑 King</option>
        <option value="🤖">🤖 Robot</option>
      </select>

      <select id="difficultySelect"
        class="mb-6 w-full px-4 py-2 rounded-lg text-black focus:ring-2 focus:ring-cyan-500">
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <button onclick="startGame()"
        class="w-full bg-cyan-500 hover:bg-cyan-600 transition px-4 py-2 rounded-lg font-semibold">
        Start Game 🚀
      </button>
    </div>
  `;
}

function startGame() {
  playerName = document.getElementById("nameInput").value || "Player";
  avatar = document.getElementById("avatarSelect").value;
  difficulty = document.getElementById("difficultySelect").value;
  playerScore = 0;
  aiScore = 0;
  showGameScreen();
}

function showGameScreen() {
  app.innerHTML = `
    <div class="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl text-center">
      <h2 class="text-xl mb-2 font-semibold">
        ${avatar} ${playerName} vs 🤖 AI
      </h2>

      <p id="score" class="mb-4 text-lg">
        Score → ${playerScore} : ${aiScore}
      </p>

      <p id="result" class="mb-6 text-gray-300"></p>

      <div class="flex justify-center gap-6">
        <button onclick="play('rock')"
          class="text-4xl bg-white/10 hover:bg-cyan-500 hover:scale-110 transition px-6 py-4 rounded-xl shadow-lg">
          ✊
        </button>

        <button onclick="play('paper')"
          class="text-4xl bg-white/10 hover:bg-cyan-500 hover:scale-110 transition px-6 py-4 rounded-xl shadow-lg">
          ✋
        </button>

        <button onclick="play('scissors')"
          class="text-4xl bg-white/10 hover:bg-cyan-500 hover:scale-110 transition px-6 py-4 rounded-xl shadow-lg">
          ✌️
        </button>
      </div>
    </div>
  `;
}

function randomChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

function counterMove(move) {
  if (move === "rock") return "paper";
  if (move === "paper") return "scissors";
  if (move === "scissors") return "rock";
  return randomChoice();
}

function smartAI(playerMove) {
  if (difficulty === "easy") return randomChoice();
  if (difficulty === "medium")
    return Math.random() < 0.5 ? counterMove(playerMove) : randomChoice();
  if (difficulty === "hard")
    return counterMove(playerMove);
}

function play(playerMove) {
  const aiMove = smartAI(playerMove);

  if (playerMove === aiMove) {
    document.getElementById("result").innerText = "It's a Draw 😐";
    return;
  }

  const playerWins =
    (playerMove === "rock" && aiMove === "scissors") ||
    (playerMove === "paper" && aiMove === "rock") ||
    (playerMove === "scissors" && aiMove === "paper");

  if (playerWins) {
    winSound.play();
    playerScore++;
    document.getElementById("result").innerText = `${playerName} wins this round 🎉`;
  } else {
    loseSound.play();
    aiScore++;
    document.getElementById("result").innerText = "AI wins this round 😢";
  }

  document.getElementById("score").innerText =
    `Score → ${playerScore} : ${aiScore}`;

  if (playerScore === 5) {
    confetti({ particleCount: 250, spread: 120 });
    bgMusic.play();
    showWinScreen();
  }

  if (aiScore === 5) {
    showLoseScreen();
  }
}

function showWinScreen() {
  app.innerHTML = `
    <div class="h-screen flex flex-col items-center justify-center text-center">
      <h1 class="text-6xl font-extrabold text-green-400 animate-bounce mb-6">
        YOU WIN 🎉
      </h1>
      <button onclick="restart()"
        class="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold">
        Play Again
      </button>
    </div>
  `;
}

function showLoseScreen() {
  app.innerHTML = `
    <div class="h-screen flex flex-col items-center justify-center text-center">
      <h1 class="text-6xl font-extrabold text-red-500 mb-6">
        AI WINS 💀
      </h1>
      <button onclick="restart()"
        class="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold text-white">
        Try Again
      </button>
    </div>
  `;
}

function restart() {
  bgMusic.pause();
  bgMusic.currentTime = 0;
  showStartScreen();
}

showStartScreen();
