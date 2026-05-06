const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gameRunning = false;
let score = 0;
let time = 30;
let player;
let items = [];
let keys = {};

const playerWidth = 60;
const playerHeight = 20;

// Player setup
function initPlayer() {
    player = {
        x: canvas.width / 2 - playerWidth / 2,
        y: canvas.height - 30,
        speed: 6
    };
}

// Start game
function startGame() {
    if (gameRunning) return;

    gameRunning = true;
    score = 0;
    time = 30;
    items = [];
    initPlayer();

    document.getElementById("score").innerText = score;
    document.getElementById("time").innerText = time;

    spawnItems();
    gameLoop();
    countdown();
}

// Reset game
function resetGame() {
    gameRunning = false;
    score = 0;
    time = 30;
    items = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    document.getElementById("score").innerText = score;
    document.getElementById("time").innerText = time;
}

// Countdown timer
function countdown() {
    const timer = setInterval(() => {
        if (!gameRunning) {
            clearInterval(timer);
            return;
        }

        time--;
        document.getElementById("time").innerText = time;

        if (time <= 0) {
            gameRunning = false;
            clearInterval(timer);
            gameOver();
        }
    }, 1000);
}

// Spawn falling items
function spawnItems() {
    const spawn = setInterval(() => {
        if (!gameRunning) {
            clearInterval(spawn);
            return;
        }

        items.push({
            x: Math.random() * (canvas.width - 20),
            y: -20,
            size: 20,
            speed: 2 + Math.random() * 2,
            type: Math.random() < 0.7 ? "good" : "bad"
        });

    }, 800);
}

// Draw player
function drawPlayer() {
    ctx.fillStyle = "#f97316";
    ctx.fillRect(player.x, player.y, playerWidth, playerHeight);
}

// Draw items
function drawItems() {
    items.forEach((item, index) => {
        ctx.font = "20px Arial";
        ctx.fillText(item.type === "good" ? "🍖" : "🔥", item.x, item.y);

        item.y += item.speed;

        // Collision
        if (
            item.y + item.size >= player.y &&
            item.x > player.x &&
            item.x < player.x + playerWidth
        ) {
            if (item.type === "good") {
                score += 10;
            } else {
                score -= 5;
            }

            document.getElementById("score").innerText = score;
            items.splice(index, 1);
        }

        // Remove off screen
        if (item.y > canvas.height) {
            items.splice(index, 1);
        }
    });
}

// Movement
document.addEventListener("keydown", (e) => {
    keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});

function movePlayer() {
    if (keys["ArrowLeft"] && player.x > 0) {
        player.x -= player.speed;
    }
    if (keys["ArrowRight"] && player.x < canvas.width - playerWidth) {
        player.x += player.speed;
    }
}

// Game loop
function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    movePlayer();
    drawPlayer();
    drawItems();

    requestAnimationFrame(gameLoop);
}

// Game Over screen
function gameOver() {
    ctx.fillStyle = "white";
    ctx.font = "30px Orbitron";
    ctx.fillText("GAME OVER", canvas.width / 2 - 100, canvas.height / 2);

    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, canvas.width / 2 - 40, canvas.height / 2 + 30);
}