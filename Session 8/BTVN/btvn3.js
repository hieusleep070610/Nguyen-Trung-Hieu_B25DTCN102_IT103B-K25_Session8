const players = [
    `Messi - Forward`,
    `Ronaldo - Forward`,
    `Neymar - Forward`,
    `De Bruyue - Midfielder`,
    `Kante - Midfielder`,
    `Van Dijk - Defender`,
    `Alisson - Goalkeeper`,
];

// let filterPlayersByPosition = players.filter((position,element) => {
    
// });

function filterPlayersByPosition(position, players) {
    return players.filter(function(player) {
        let parts = player.split(" - ");
        let playerPosition = parts[1]; // phần sau - sau khi tách
        return playerPosition == position;
    });
}
console.log(filterPlayersByPosition("Midfielder", players));
console.log(filterPlayersByPosition("Forward", players));