import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Bienvenue sur Smart Medical Appointment</h1>
        <p>Prenez rendez-vous avec vos médecins en toute simplicité</p>
        <div className="cta-buttons">
          <Link to="/doctors" className="btn-primary">Trouver un médecin</Link>
          <Link to="/register" className="btn-secondary">S'inscrire</Link>
        </div>
      </div>

      <div className="features-section">
        <h2>Nos fonctionnalités</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fas fa-calendar-check"></i>
            <h3>Prise de rendez-vous en ligne</h3>
            <p>Réservez vos consultations 24h/24, 7j/7</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-bell"></i>
            <h3>Rappels automatiques</h3>
            <p>Recevez des notifications par SMS et email</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-search"></i>
            <h3>Recherche avancée</h3>
            <p>Trouvez des médecins par spécialité et localisation</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;