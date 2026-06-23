// backend/cargarProductos.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'BaseDeDatos.db'));

const productos = [
  { nombre: "Aguila", precio: 120, stock: 10 },
  { nombre: "Tiburon", precio: 100, stock: 8 },
  { nombre: "El Joker", precio: 300, stock: 5 },
  { nombre: "Ballena", precio: 75, stock: 6 },
  { nombre: "Abejita", precio: 95, stock: 4 },
  { nombre: "Bellota", precio: 300, stock: 7 },
  { nombre: "Cerezas", precio: 100, stock: 9 },
  { nombre: "Capibara", precio: 100, stock: 3 },
  { nombre: "Fresa", precio: 95, stock: 2 },
  { nombre: "Spider-man", precio: 150, stock: 6 },
];

productos.forEach(p => {
  db.run(
    'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)',
    [p.nombre, p.precio, p.stock],
    function (err) {
      if (err) {
        console.error('Error:', err.message);
      } else {
        console.log(`Producto agregado: ${p.nombre}`);
      }
    }
  );
});
