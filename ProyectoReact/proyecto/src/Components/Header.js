import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount, username, onLogout }) => {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">Eye Love Crochet</Link>
      </div>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/about">Sobre nosotros</Link>
        <Link to="/contact">Contacto</Link>
        <Link to="/cart" className="cart-link">
          Carrito ({cartCount})
        </Link>

        {/* Mostrar Inventario solo si es admin */}
        {username === 'admin' && (
          <Link to="/inventory">Inventario</Link>
        )}

        <span className="user-info">Hola, {username}</span>
        <button className="logout-button" onClick={onLogout}>Cerrar sesión</button>
      </nav>
    </header>
  );
};

export default Header;









