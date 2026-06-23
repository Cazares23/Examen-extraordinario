
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { imagenesPorNombre } from '../utils/ImagenesProductos';

function Inventario() {
  const [productos, setProductos] = useState([]);

  const cargarProductos = () => {
    axios.get('http://localhost:3001/productos')
      .then(res => setProductos(res.data))
      .catch(err => console.error('Error al cargar productos:', err));
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const incrementarStock = (id) => {
    const cantidad = prompt('¿Cuánto deseas incrementar?');
    const cantidadInt = parseInt(cantidad, 10);
    if (isNaN(cantidadInt) || cantidadInt <= 0) {
      alert('Cantidad inválida');
      return;
    }

    axios.post(`http://localhost:3001/productos/${id}/incrementar`, { cantidad: cantidadInt })
      .then(() => {
        alert('Stock incrementado');
        cargarProductos();
      })
      .catch(err => {
        console.error(err);
        alert('Error al incrementar stock');
      });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Inventario</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {productos.map((prod) => (
          <div key={prod.id} style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '10px', width: '200px' }}>
            <img
              src={imagenesPorNombre[prod.nombre]}
              alt={prod.nombre}
              style={{ width: '100%', borderRadius: '10px' }}
            />
            <h4>{prod.nombre}</h4>
            <p>Precio: ${prod.precio}</p>
            <p>Stock: {prod.stock}</p>
            <button onClick={() => incrementarStock(prod.id)}>+ Stock</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Inventario;
