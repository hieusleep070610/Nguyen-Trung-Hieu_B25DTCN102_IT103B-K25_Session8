const players = [
    `Messi - Forward`,
    `Ronaldo - Forward`,
    `Neymar - Forward`,
    `De Bruyue - Midfielder`,
    `Kante - Midfielder`,
    `Van Dijk - Defender`,
    `Alisson - Goalkeeper`,
];

// let displayPlayers = players.forEach((element) => {
//     console.log(element);
// });

function displayPlayers(players) {
    players.forEach(function(player) {
        console.log(player);
    });
}
displayPlayers(players);