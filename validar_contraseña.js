const prompt = require("prompt-sync")();

function validar_password(contrasenia) {
  let respuesta = false;
  if (contrasenia.length >= 8) {
    if (/\d/.test(contrasenia)) {
      if (/[a-zA-Z]/.test(contrasenia)) {
        respuesta = true;
      }
    }
  }

  return respuesta;
}
let contraseniaUsuario = prompt("Ingrese su contraseña: ");
if (validar_password(contraseniaUsuario)) {
  console.log("Contraseña válida");
} else {
  console.log("Contraseña no válida. Debe tener al menos 8 caracteres, un número y una letra.");
}
