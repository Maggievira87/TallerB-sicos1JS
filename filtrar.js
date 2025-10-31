const prompt = require("prompt-sync")();

function filtrarUsuariosPorEdad(usuarios, edadMinima) {
  return usuarios.filter(usuario => usuario.edad >= edadMinima);
}

let usuarios = [];
let cantidad = parseInt(prompt("¿Cuántos usuarios quieres ingresar? "));

for (let i = 0; i < cantidad; i++) {
  console.log(`\nUsuario ${i + 1}:`);
  let nombre = prompt("Escribe el nombre: ");
  let edad = parseInt(prompt("Escribe la edad: "));
  
  usuarios.push({ nombre, edad });
}

console.log("\nUsuarios ingresados:");
console.log(usuarios);

let edadMinima = parseInt(prompt("\nIngrese la edad mínima para filtrar: "));
let usuariosFiltrados = filtrarUsuariosPorEdad(usuarios, edadMinima);

console.log(`\nUsuarios con edad mayor o igual a ${edadMinima}:`);
if (usuariosFiltrados.length > 0) {
  usuariosFiltrados.forEach(u => console.log(`- ${u.nombre} (${u.edad} años)`));
} else {
  console.log("No hay usuarios que alcancen la edad mínima requerida.");
}
