import React, { useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import '../styles/DoctorsList.css';

const DoctorsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sophie Martin',
      specialty: 'Cardiologue',
      location: 'Paris'
    },
    {
      id: 2,
      name: 'Dr. Thomas Bernard',
      specialty: 'Dermatologue',
      location: 'Lyon'
    },
    {
      id: 3,
      name: 'Dr. Marie Dubois',
      specialty: 'Pédiatre',
      location: 'Marseille'
    },
    {
      id: 4,
      name: 'Dr. Philippe Petit',
      specialty: 'Généraliste',
      location: 'Toulouse'
    }
  ];

  const specialties = ['Cardiologue', 'Dermatologue', 'Pédiatre', 'Généraliste'];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = !selectedSpecialty || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="doctors-list-container">
      <h1>Liste des médecins</h1>
      
      <div className="filters-section">
        <input
          type="text"
          placeholder="Rechercher un médecin..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <select
          value={selectedSpecialty}
          onChange={(e) => setSelectedSpecialty(e.target.value)}
          className="specialty-select"
        >
          <option value="">Toutes les spécialités</option>
          {specialties.map(specialty => (
            <option key={specialty} value={specialty}>{specialty}</option>
          ))}
        </select>
      </div>

      <div className="doctors-grid">
        {filteredDoctors.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <p className="no-results">Aucun médecin trouvé</p>
      )}
    </div>
  );
};

export default DoctorsList;