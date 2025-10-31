const inventario = [
  { nombre: "Camisa", precio: 100 },
  { nombre: "Zapatos", precio: 110 },
  { nombre: "Pantalón", precio: 200 },
  { nombre: "Gorra", precio: 24 }
];

function buscarProducto(nombre, inventario) {
  const producto = inventario.find(item => item.nombre.toLowerCase() === nombre.toLowerCase());
  return producto || null; 
}
console.log(buscarProducto("Camisa", inventario));   
console.log(buscarProducto("Zapatos", inventario));  
console.log(buscarProducto("Bolso", inventario));  


