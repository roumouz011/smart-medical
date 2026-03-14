import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <i className="fas fa-hospital-alt"></i> Smart Medical
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Accueil</Link>
          </li>
          <li className="nav-item">
            <Link to="/doctors" className="nav-link">Médecins</Link>
          </li>
          <li className="nav-item">
            <Link to="/login" className="nav-link">Connexion</Link>
          </li>
          <li className="nav-item">
            <Link to="/register" className="nav-link btn-register">Inscription</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;