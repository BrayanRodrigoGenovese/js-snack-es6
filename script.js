/**
 * To Do:
 *
 * Snack1
 * - crea array di bici da corsa:
 *      - nome
 *      - peso
 * - stampa a Schermo la bici con peso minore
 *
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

// funzione che genera un numero casuale
function randomNumber(max, min = 0) {
  if (max < min) throw new Error(`inserisci in ordine massimo e minimo`);
  return Math.floor(Math.random() * (max - min) + min);
}

// funzione che genera un array di oggetti "bici"
function bikesGenerator(
  quantity,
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
  if (quantity > names.length) {
    throw new Error(`quantity needs to be lower than ${names.length}`);
  }

  const bikes = [];

  // actual function logic
  for (let i = 0; i < quantity; i++) {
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
