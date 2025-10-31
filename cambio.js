const prompt = require("prompt-sync")(); 
function convertirMoneda(montoCOP, monedaDestino) {
  const tasaUSD = 0.000258; 
  const tasaEUR = 0.000222; 
  monedaDestino = monedaDestino.toUpperCase();
  let resultado;
  if (monedaDestino === "USD") {
    resultado = montoCOP * tasaUSD;
    console.log(`${montoCOP} COP equivalen aproximadamente a ${resultado.toFixed(2)} USD`);
  } else if (monedaDestino === "EUR") {
    resultado = montoCOP * tasaEUR;
    console.log(`${montoCOP} COP equivalen aproximadamente a ${resultado.toFixed(2)} EUR`);
  } else {
    console.log("Moneda no válida. Usa 'USD' o 'EUR'.");
  }
}
let monto = parseFloat(prompt("Ingrese el monto en pesos colombianos (COP): "));
let monedaDestino = prompt("Ingrese la moneda a la que desea convertir (USD o EUR): ");

convertirMoneda(monto, monedaDestino);