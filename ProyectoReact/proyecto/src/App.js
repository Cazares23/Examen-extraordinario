import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import About from './Components/About';
import Contact from './Components/Contact';
import Cart from './Components/Cart';
import Inventory from './Components/Inventory';
import aguila from './Imagenes/Aguila.jpeg';
import tiburon from './Imagenes/Tiburon.jpeg';
import joker from './Imagenes/Joker.jpeg';
import ballena from './Imagenes/Ballena.jpeg';
import abejas from './Imagenes/Abejas.jpeg';
import bellota from './Imagenes/Bellota.jpeg';
import cerezas from './Imagenes/Cerezas.jpeg';
import capibara from './Imagenes/Capibara.jpeg';
import fresa from './Imagenes/Fresa.jpeg';
import spiderman from './Imagenes/Spiderman.jpeg';
import fondo from './Imagenes/Fondo.jpg';

const products = [
  { id: 1, title: "Aguila", price: 120, image: aguila },
  { id: 2, title: "Tiburon", price: 100, image: tiburon },
  { id: 3, title: "El Joker", price: 300, image: joker },
  { id: 4, title: "Ballena", price: 75, image: ballena },
  { id: 5, title: "Abejita", price: 95, image: abejas },
  { id: 6, title: "Bellota", price: 300, image: bellota },
  { id: 7, title: "Cerezas", price: 100, image: cerezas },
  { id: 8, title: "Capibara", price: 100, image: capibara },
  { id: 9, title: "Fresa", price: 95, image: fresa },
  { id: 10, title: "Spider-man", price: 150, image: spiderman }
];

const Home = ({ addToCart }) => (
  <div className="content">
    <a href="/" className="back-link">&lt;&lt;&lt; Volver a la página principal</a>
    <div className="game-container">
      {products.map((product) => (
        <div className="game-card" key={product.id}>
          <img src={product.image} alt={product.title} className="game-image" />
          <h2>{product.title}</h2>
          <p className="game-price">${product.price} MXN</p>
          <button
            onClick={() =>
              addToCart({ id: product.id, nombre: product.title, cantidad: 1 })
            }
            className="add-to-cart"
          >
            Agregar al carrito
          </button>
        </div>
      ))}
    </div>
  </div>
);

const validUsers = {
  admin: '1234',
  cliente: 'contraseña',
  usuario: 'abc123'
};

const Login = ({ onLogin }) => {
  const [inputName, setInputName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validUsers[inputName] && validUsers[inputName] === password) {
      onLogin(inputName);
      navigate('/');
    } else {
      setError('Nombre de usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Iniciar sesión</h2>
      <div className="login-box">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre de usuario"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Entrar</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
};

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [username, setUsername] = useState('');

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prevItems, { ...product, cantidad: 1 }];
    });
  };

  const removeFromCart = (index) => {
    const newCart = cartItems.filter((_, i) => i !== index);
    setCartItems(newCart);
  };

  return (
    <div
      className="app-container"
      style={{
        backgroundImage: `url(${fondo})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        backgroundAttachment: 'fixed'
      }}
    >
      <Router>
        {username ? (
          <>
            <Header cartCount={cartItems.length} username={username} onLogout={() => setUsername('')} />
            <Routes>
              <Route path="/" element={<Home addToCart={addToCart} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems} />} />
              {username === 'admin' && <Route path="/inventory" element={<Inventory />} />}
            </Routes>
            <Footer />
          </>
        ) : (
          <Routes>
            <Route path="*" element={<Login onLogin={setUsername} />} />
          </Routes>
        )}
      </Router>
    </div>
  );
};

export default App;








