import React from 'react';
import './DoctorCard.css';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="doctor-card">
      <div className="doctor-avatar">
        <i className="fas fa-user-md"></i>
      </div>
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p className="specialty">{doctor.specialty}</p>
        <p className="location"><i className="fas fa-map-marker-alt"></i> {doctor.location}</p>
        <button className="btn-view">Voir disponibilités</button>
      </div>
    </div>
  );
};

export default DoctorCard;