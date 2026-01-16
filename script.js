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
function randomNumber(min = 0, max) {
  if (max < min) throw new Error("`max` deve essere maggiore di `min`");
  return Math.floor(Math.random() * (max - min) + min);
}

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
  const name = names[randomNumber(name.length)];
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
