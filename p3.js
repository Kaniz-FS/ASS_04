// Problem-03 : FIFA Best Team Award
function bestTeam(player1, player2) {
  // You have to write your code here
  if (typeof player1 === "object" && typeof player2 === "object") {
    let total1 = player1.foul + player1.cardY + player1.cardR;
    let total2 = player2.foul + player2.cardY + player2.cardR;

    if (total1 > total2) {
      return player2.name;
    } else if (total1 < total2) {
      return player1.name;
    } else if (total1 === total2) {
      return "Tie";
    }
  } else return "Invalid";
}

bestTeam(
  { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
  { name: "France", foul: 10, cardY: 2, cardR: 1 }
);
const output = bestTeam(
  { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
  { name: "France", foul: 10, cardY: 2, cardR: 1 }
);
console.log(output);
