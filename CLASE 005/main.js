  class Producto {
  constructor(nombre, precio, cantidad, marca) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
    this.marca = marca;
  }

  vender(unidades) {
    if (unidades <= this.cantidad) {
      this.cantidad -= unidades;
      let total = this.precio * unidades;
      // Aplica un 10% de descuento si se llevan más de 3 artículos
      if (unidades > 3) {
        total = total * 0.90;
        console.log("¡Descuento aplicado! Vendiste" + unidades  +"de" + this.nombre + "Total a pagar: $" + total);
      } else {
        console.log("Vendiste " + unidades + "de" + this.nombre + "Total a pagar: $" + total);
      }
    } else {
      console.log("No hay suficiente stock de" + this.nombre + "Stock disponible:"+ this.cantidad);
    }
  }
}

const P1 = new Producto("shampoo", 1000, 3, "Natura");
const P2 = new Producto("crema", 1000, 7, "Natura");
const P3 = new Producto("jabon", 1000, 5, "Avon");

const productos = [P1, P2, P3];

// Invocación de métodos sobre las instancias
P1.vender(2);
P2.vender(4);
P3.vender(5);

// --- Recorrido del array productos con un ciclo ---
console.log("--- Estado actualizado de los productos ---");
for (const prod of productos) {
  console.log("Producto: " + prod.nombre + " Marca: " + prod.marca +  "Stock restante: " + prod.cantidad);
}

const total = productos.reduce((acc, prod) => acc + prod.cantidad, 0);
console.log("Cantidad total de productos en stock es:", total);

const nombreBuscado = prompt("Ingresa el nombre del producto a buscar:");
const buscado = productos.find(p => p.nombre === nombreBuscado);
console.log("El producto buscado es:", buscado);

const disponibles = productos.filter(p => p.cantidad > 0);
console.log("Estos son los productos en existencia", disponibles);

const inversion = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
console.log("Total en stock: $" + inversion);