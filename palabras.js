const prompt = require("prompt-sync")();
let cantidad = parseInt(prompt("¿Cuántas palabras desea ingresar? "));
let palabras = [];
for (let i = 0; i < cantidad; i++) {
  let palabra = prompt(`Escribe la palabra ${i + 1}: `);
  palabras.push(palabra);
}
let textoFinal = palabras.join(" ");
console.log("\n Palabras ingresadas:");
console.log(textoFinal);

console.log("\n Cantidad de palabras ingresadas:", palabras.length);