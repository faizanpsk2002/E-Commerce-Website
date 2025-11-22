import React from 'react';
import { Link } from 'react-router-dom';
import "./Header.css";  // <-- Import CSS

function Header() {
  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/">MyStore</Link>
      </h1>

      <nav className="nav">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/cart">Cart</Link>
      </nav>
    </header>
  );
}

export default Header;
