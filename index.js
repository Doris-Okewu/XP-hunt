
let score = 0;
let timeLeft = 30;
let lives = 3;
let count = 3;
let bestScore = 0;
let orbSpeed = 2000;     // how long orb stays visible (ms) — decreases as score grows
let gameActive = false;
let orbTimeout = null;   // controls how long orb stays before disappearing
let gameEndInterval = null;

let countdown      = document.getElementById("countdown");
let orb            = document.getElementById("orb");
let plusOne        = document.getElementById("plus-one");
let orbContainer   = document.querySelector(".orb-container");
let timerDisplay   = document.getElementById("timer-no");
let scoreDisplay   = document.getElementById("score-display");
let livesDisplay   = document.getElementById("lives-display");

//move orb to radom positions
function moveOrb() {
  let containerWidth  = orbContainer.offsetWidth;
  let containerHeight = orbContainer.offsetHeight;
  orb.style.left = Math.random() * (containerWidth  - 100) + "px";
  orb.style.top  = Math.random() * (containerHeight - 120) + "px";
}

// show orb then auto hide if not clicked and also lose a life
function showOrb() {
  if (!gameActive) return;

  
  moveOrb();
  orb.classList.add("visible");


  orbTimeout = setTimeout(function() {
    orb.classList.remove("visible");
    loseLife();

    
    setTimeout(showOrb, 400);
  }, orbSpeed);
}

// when orb is clicked
orb.addEventListener("click", function() {
  if (!gameActive) return;

  clearTimeout(orbTimeout);
  orb.classList.remove("visible");

  score++;
  scoreDisplay.innerHTML = score;

  plusOne.style.left = orb.style.left;
  plusOne.style.top  = orb.style.top;
  plusOne.classList.remove("show");
  void plusOne.offsetWidth; 
  plusOne.classList.add("show");

  // speed up orb every 5 points (minimum 600ms)
  if (score % 5 === 0 && orbSpeed > 600) {
    orbSpeed -= 200;
  }

  // show next orb after short gap
  setTimeout(showOrb, 300);
});

// when outside orb is clicked
document.querySelector(".orb-container").addEventListener("click", function(e) {
  if (!gameActive) return;
  if (e.target === orb || orb.contains(e.target)) return; // ignore orb clicks
  loseLife();
});


function loseLife() {
  lives--;
  livesDisplay.innerHTML = lives;

  if (lives <= 0) {
    endGame();
  }
}


function startGameTimer() {
  gameEndInterval = setInterval(function() {
    timeLeft--;
    timerDisplay.innerHTML = timeLeft;

    // warning when time is low
    if (timeLeft <= 5) {
      timerDisplay.classList.add("warning");
    }

    if (timeLeft <= 0) {
      clearInterval(gameEndInterval);
      endGame();
    }
  }, 1000);
}


function endGame() {
  gameActive = false;
  clearTimeout(orbTimeout);
  clearInterval(gameEndInterval);
  orb.classList.remove("visible");

  // update best score
  if (score > bestScore) {
    bestScore = score;
  }

  document.getElementById("final-score").innerHTML   = score;
  document.getElementById("best-score-end").innerHTML = bestScore;
  document.getElementById("best-score-start").innerHTML = bestScore;

  document.getElementById("game-screen").classList.remove("active");
  document.getElementById("game-over-screen").classList.add("active");
}

// get ready countdown
function countDown() {
  let timer = setInterval(function() {
    count--;
    countdown.innerHTML = count;

    if (count === 0) {
      clearInterval(timer);
      document.querySelector(".ready").style.display   = "none";
      document.querySelector(".ready-p").style.display = "none";

      gameActive = true;
      startGameTimer();
      showOrb();
    }
  }, 1000);
}


function resetGame() {
  score     = 0;
  timeLeft  = 30;
  lives     = 3;
  count     = 3;
  orbSpeed  = 2000;
  gameActive = false;

  scoreDisplay.innerHTML  = 0;
  timerDisplay.innerHTML  = 30;
  livesDisplay.innerHTML  = 3;
  countdown.innerHTML     = 3;
  timerDisplay.classList.remove("warning");

  orb.classList.remove("visible");
  document.querySelector(".ready").style.display   = "";
  document.querySelector(".ready-p").style.display = "";
}


function startGame() {
  resetGame();
  document.getElementById("start-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  countDown();
}


function restartGame() {
  document.getElementById("game-over-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  resetGame();
  countDown();
}


function goToMenu() {
  document.getElementById("game-over-screen").classList.remove("active");
  document.getElementById("start-screen").classList.add("active");
  resetGame();
}

document.getElementById("start-button").addEventListener("click", startGame);
document.getElementById("restart-button").addEventListener("click", restartGame);
document.getElementById("menu-button").addEventListener("click", goToMenu);



















