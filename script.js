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

// funzione che sceglie casualmente un elemento da una lista.
function randomChoice(collection) {
  return collection[randomNumber(collection.length)];
}

// funzione che genera un oggetto "bici"
function bikeGenerator(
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
  ],
  minWeight = 8,
  maxWeight = 30
) {
  const name = randomChoice(names);
  const weight = randomNumber(minWeight, maxWeight);

  const bike = {
    name: names,
    weight: weight,
    size: size,
  };

  return bike;
}

lightestBike = NaN;
for (const b of bikes) {
  if (condition) {
  }
}

console.log();
