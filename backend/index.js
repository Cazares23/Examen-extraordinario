// backend/index.js

const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Conexión a SQLite
const db = new sqlite3.Database(path.join(__dirname, 'BaseDeDatos.db'), (err) => {
  if (err) {
    console.error('Error al conectar a SQLite:', err.message);
  } else {
    console.log('Conectado a la base de datos SQLite');
  }
});

// Crear tabla si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL,
    stock INTEGER NOT NULL
  )
`);

// Login simple
const ADMIN_USER = 'admin';
const ADMIN_PASS = '1234';

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    res.json({ success: true, message: 'Inicio de sesión exitoso' });
  } else {
    res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
  }
});

// Listar productos
app.get('/productos', (req, res) => {
  db.all('SELECT * FROM productos', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Agregar producto
app.post('/productos', (req, res) => {
  const { nombre, precio, stock } = req.body;
  const sql = 'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)';
  db.run(sql, [nombre, precio, stock], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: this.lastID });
  });
});

// Reducir stock al agregar al carrito
app.post('/carrito', (req, res) => {
  const { productoId, cantidad } = req.body;
  const sql = `
    UPDATE productos
    SET stock = stock - ?
    WHERE id = ? AND stock >= ?;
  `;
  db.run(sql, [cantidad, productoId, cantidad], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) {
      return res.status(400).json({ success: false, message: 'Stock insuficiente' });
    }
    res.json({ success: true });
  });
});

// Incrementar stock de producto
app.post('/productos/:id/incrementar', (req, res) => {
  const { id } = req.params;
  const { cantidad } = req.body;

  const sql = `UPDATE productos SET stock = stock + ? WHERE id = ?`;
  db.run(sql, [cantidad, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// ✅ NUEVA RUTA: Comprar todo lo del carrito
app.post('/comprar-todo', (req, res) => {
  const items = req.body.items;

  const sql = `
    UPDATE productos
    SET stock = stock - ?
    WHERE nombre = ? AND stock >= ?;
  `;

  const stmt = db.prepare(sql);

  db.serialize(() => {
    for (const item of items) {
      stmt.run([item.cantidad, item.nombre, item.cantidad], function (err) {
        if (err) {
          console.error(err.message);
          return res.status(500).json({ message: 'Error en la base de datos' });
        }
        if (this.changes === 0) {
          return res.status(400).json({ message: `Stock insuficiente para ${item.nombre}` });
        }
      });
    }

    stmt.finalize((err) => {
      if (err) {
        console.error(err.message);
        return res.status(500).json({ message: 'Error al finalizar la compra' });
      }

      res.json({ message: 'Compra completada con éxito' });
    });
  });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
