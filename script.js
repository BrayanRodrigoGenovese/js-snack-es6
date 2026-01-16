/**
 * Snack1
 * - crea array di bici da corsa:
 *      - nome
 *      - peso
 * - stampa a Schermo la bici con peso minore
 */

// funzione che genera un numero casuale
function randomNumber(max, min = 0) {
  if (max < min) throw new Error(`inserisci in ordine massimo e minimo`);
  return Math.floor(Math.random() * (max - min) + min);
}

// funzione che genera un array di oggetti "bici"
function bikesGenerator(
  count,
  minWeight = 8,
  maxWeight = 30,
  names = [
    "Bianchi",
    "Atala",
    "Colnago",
    "Pinarello",
    "De Rosa",
    "Bottecchia",
    "Wilier",
    "Olmo",
    "Legnano",
  ]
) {
  // error handling
  if (count > names.length) {
    throw new Error(`count needs to be lower than ${names.length}`);
  }

  const bikes = [];
  for (let i = 0; i < count; i++) {
    const name = names.splice(randomNumber(names.length), 1).toString();
    const weight = randomNumber(maxWeight, minWeight);
    bikes.push({
      name: name,
      weight: weight,
    });
  }
  return bikes;
}

// CODICE

let lightestBike = undefined;
const bikes = bikesGenerator(4);
console.table(bikes);

for (const bike of bikes) {
  if (lightestBike === undefined) {
    lightestBike = bike;
  } else if (bike.weight < lightestBike.weight) {
    lightestBike = bike;
  }
}
console.log(lightestBike);

/**
 * Snack2
 * - crea array di squadre da calcio:
 *      - nome -> richiesta
 *      - punti fatti = 0
 *      - falli subiti = 0
 * - genera numeri random per "punti fatti" e "falli subiti"
 * - crea una copia che abbia solo gli attributi "nome" e "falli subiti"
 * - stampa tutto in console
 *
 * Bonus: riscrivi le funzioni usando "map", "filter" e "reduce".
 */

const names = [
  "Inter",
  "Milan",
  "Juventus",
  "Napoli",
  "Roma",
  "Atalanta",
  "Fiorentina",
  "Lazio",
  "Bologna",
  "Torino",
  "Udinese",
  "Genoa",
  "Cagliari",
  "Lecce",
  "Verona",
  "Como",
  "Parma",
  "Sassuolo",
  "Cremonese",
  "Pisa",
];

// crea array di squadre da calcio
console.log(`crea array di squadre da calcio`);
const teams = [];

for (let i = 0; i < 10; i++) {
  teams.push({
    name: names.splice(randomNumber(names.length), 1).toString(),
    pointsEarned: 0,
    foulsWon: 0,
  });
}
console.table(teams);

// genera numeri random per "punti fatti" e "falli subiti"
console.log(`genera numeri random per "punti fatti" e "falli subiti"`);
for (const team of teams) {
  team.pointsEarned = randomNumber(95, 25); // limite teorico
  team.foulsWon = randomNumber(500); // limite teorico
}
console.table(teams);

// crea una copia che abbia solo gli attributi "nome" e "falli subiti"
const teamsNamesAndFouls = [];
for (const team of teams) {
  teamsNamesAndFouls.push({
    name: team.name,
    foulsWon: team.foulsWon,
  });
}
console.table(teamsNamesAndFouls);
