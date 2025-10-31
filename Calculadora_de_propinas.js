const prompt = require("prompt-sync")();

function calcular_propinas_En_Restaurantes(total, porcentaje) {
  let propina = (total * porcentaje) / 100;
  let totalFinal = total + propina;
  return { propina, totalFinal };
}

let totalCuenta = parseFloat(prompt("Ingrese el valor total de la cuenta: "));
let porcentajePropina = 10; 

let resultado = calcular_propinas_En_Restaurantes(totalCuenta, porcentajePropina);

console.log("\n RESUMEN DE LA CUENTA ");
console.log("Monto de la cuenta: $" + totalCuenta.toLocaleString("es-ES"));
console.log("Propina (" + porcentajePropina + "%): $" + resultado.propina.toLocaleString("es-ES"));
console.log("Total a pagar: $" + resultado.totalFinal.toLocaleString("es-ES"));
