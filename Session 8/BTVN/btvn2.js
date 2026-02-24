const playerNames = [
    `Messi`,
    `Ronaldo`,
    `Neymar`,
    `De Bruyne`,
    `Kante`,
    `Van Dijk`,
    `Alisson`,
];

// const getUpperNames = playerNames.map((element) => {
//     return element.toUpperCase();
// });
// console.log(getUpperNames);

function getUpperNames(playerNames) {
    return playerNames.map(function(name) {
        return name.toUpperCase();
    });
}
let upperNames = getUpperNames(playerNames);
console.log(upperNames);