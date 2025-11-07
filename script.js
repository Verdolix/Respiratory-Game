// Select all player slots
const playerSlots = document.querySelectorAll('.player-slot');

// When a player slot is clicked
playerSlots.forEach(slot => {
  slot.addEventListener('click', () => {
    const playerName = prompt("Enter your name:");
    if(playerName) {
      slot.textContent = playerName;           // Show the name inside the circle
      slot.style.backgroundColor = "#4CAF50";  // Change color to show the slot is taken
      slot.style.color = "white";
    }
  });
});

// Start game button logic
document.getElementById('start-game').addEventListener('click', () => {
  const playerNames = Array.from(playerSlots)
                           .map(slot => slot.textContent)
                           .filter(name => name !== '+'); // Ignore empty slots
  if(playerNames.length === 0) {
    alert("No players have joined!");
    return;
  }
  console.log("Starting game with players:", playerNames);
  alert("Game starting with: " + playerNames.join(", "));
  // TODO: Replace alert with your game start logic (server call / scene load)
});
