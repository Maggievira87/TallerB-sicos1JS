const prompt = require("prompt-sync")();

function retirarDinero(saldo, monto) {
  if (monto <= saldo) {
    let nuevoSaldo = saldo - monto;
    console.log(`Operación exitosa. Su saldo actual es: $${nuevoSaldo.toFixed(2)}`);
  } else {
    console.log("Saldo insuficiente para realizar esta transacción.");
  }
}
let saldo = parseFloat(prompt("Escribe su saldo actual: $"));
let monto = parseFloat(prompt("Escribe el monto a retirar: $"));
retirarDinero(saldo, monto);