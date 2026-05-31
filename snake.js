
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let loopTimeout = null;

const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;

let snake = [
    { x: 10, y: 10}
];

let velocityX = 0;
let velocityY = 0;

let food = { x: 5, y: 5};

let score = 0;
let gameRunning = false;

document.addEventListener("keydown", function(event) {
    if (!gameRunning) {
        gameRunning = true;
    }

    if (event.key === "w" && velocityY !== 1) {
        velocityX = 0;
        velocityY = -1;
    } else if (event.key === "s" && velocityY !== -1) {
        velocityX = 0;
        velocityY = 1;
    } else if (event.key === "a" && velocityX !== -1) {
        velocityX = -1;
        velocityY = 0;
    } else if (event.key === "d" && velocityX !== -1) {
        velocityX = 1;
        velocityY = 0;
    }
});

function drawGame() {
    ctx.textAlign = "left";
    ctx.fillStyle = "#0f0f0f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88";
    for (let i = 0; i < snake.length; i++){
        ctx.fillRect(
            snake[i].x * GRID_SIZE,
            snake[i].y * GRID_SIZE,
            GRID_SIZE - 2,
            GRID_SIZE - 2
        );
    }

    ctx.fillStyle = "#ff4444";
    ctx.beginPath();
    ctx.arc(
        food.x * GRID_SIZE + GRID_SIZE / 2,
        food.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("Score: " + score, 14, 20);

    if (!gameRunning){
        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText("Press any WASD key to start", 50, canvas.height / 2);
    }
}

function moveSnake(){
    if (!gameRunning) return;

    const head = {
        x: snake[0].x + velocityX,
        y: snake[0].y + velocityY
    };

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        document.getElementById("scoreDisplay").textContent="Score: " + score;
        placeFood();
    } else {
        snake.pop();
    }
}

function placeFood() {
    food.x = Math.floor(Math.random() * TILE_COUNT);
    food.y = Math.floor(Math.random() * TILE_COUNT);
}

function checkCollision() {
    const head = snake[0];

    if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
        return true;
    }

    for (let i = 1; i < snake.length; i++){
        if (head.x === snake[i].x && head.y === snake[i].y){
            return true;
        }
    }

    return false;
}

//BRO REWRITE EVERYTHING AFTER THIS ---------
function showGameOver() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff4444";
  ctx.font = "bold 32px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Game Over!", canvas.width / 2, canvas.height / 2 - 20);

  ctx.fillStyle = "white";
  ctx.font = "18px Arial";
  ctx.fillText("Score: " + score, canvas.width / 2, canvas.height / 2 + 15);
  ctx.fillText("Press R to restart", canvas.width / 2, canvas.height / 2 + 45);
  ctx.textAlign = "left";
}

document.addEventListener("keydown", function(event) {
  if (event.key === "r" || event.key === "R") {
    clearTimeout(loopTimeout);
    snake = [{ x: 10, y: 10 }];
    velocityX = 0;
    velocityY = 0;
    score = 0;
    gameRunning = false;
    document.getElementById("scoreDisplay").textContent = "Score: 0";
    placeFood();
    gameLoop();
    return;
  }
});

function gameLoop() {
  moveSnake();

  if (checkCollision()) {
    gameRunning = false;
    drawGame();
    showGameOver();
    return;
  }

  drawGame();
  loopTimeout = setTimeout(gameLoop, 150);
}

placeFood();
gameLoop();
