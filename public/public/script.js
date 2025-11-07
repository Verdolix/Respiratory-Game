const socket = io();
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let players = {};
let myPlayer = null;

const joinMenu = document.getElementById("joinMenu");
const joinBtn = document.getElementById("joinBtn");

joinBtn.onclick = () => {
  const name = document.getElementById("name").value.trim() || "Player";
  const color = document.getElementById("color").value;
  socket.emit("joinGame", { name, color });
  joinMenu.style.display = "none";
};

socket.on("updatePlayers", (serverPlayers) => {
  players = serverPlayers;
});

socket.on("setMyPlayer", (playerData) => {
  myPlayer = playerData;
});

document.addEventListener("keydown", (e) => {
  if (!myPlayer) return;
  if (e.key === "ArrowUp") myPlayer.y -= 10;
  if (e.key === "ArrowDown") myPlayer.y += 10;
  if (e.key === "ArrowLeft") myPlayer.x -= 10;
  if (e.key === "ArrowRight") myPlayer.x += 10;
  socket.emit("move", { x: myPlayer.x, y: myPlayer.y });
});

function drawMap() {
  // Example simple terrain: grass + water zone
  ctx.fillStyle = "#a3d977"; // grass
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.fillStyle = "#4da6ff"; // water area
  ctx.fillRect(0, 500, canvas.width, 100);
}

function drawPlayers() {
  for (let id in players) {
    const p = players[id];
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(p.name, p.x, p.y - 30);
  }
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawMap();
  drawPlayers();
  requestAnimationFrame(gameLoop);
}
gameLoop();

