const prompt = require("prompt-sync")();

function calcularPromedio(notas) {
  const suma = notas.reduce((acumulador, nota) => acumulador + nota, 0);
  const promedio = suma / notas.length;
  return promedio.toFixed(2); 
}
let entradaUsuario = prompt("Ingrese las notas separadas por comas (ej: 2,5,10,4): ");
let notas = entradaUsuario.split(",").map(Number);
let promedioFinal = calcularPromedio(notas);
console.log("\nNotas ingresadas:", notas);
console.log("El promedio es:", promedioFinal);
