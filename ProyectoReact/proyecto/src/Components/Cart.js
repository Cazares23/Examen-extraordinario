import React from 'react';

function Cart({ cartItems = [], setCartItems }) {
  const comprarTodo = async () => {
    if (cartItems.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/comprar-todo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cartItems }),
      });

      if (response.ok) {
        alert("Compra realizada con éxito");
        setCartItems([]); // Vacía el carrito
      } else {
        const data = await response.json();
        alert("Error al comprar: " + (data.message || "Error desconocido"));
      }
    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <div>
      <h2>Carrito</h2>
      {cartItems.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id || item.nombre}>
              {item.nombre} - Cantidad: {item.cantidad}
            </li>
          ))}
        </ul>
      )}
      <button onClick={comprarTodo} disabled={cartItems.length === 0}>
        Comprar Todo
      </button>
    </div>
  );
}

export default Cart;
