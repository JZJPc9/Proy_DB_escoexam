import React, { useState } from 'react';
import Button from '../UI/Button';
import Input from '../UI/Input';

const SubjectModal = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(name);
    setName('');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div className="welcome-card" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 className="welcome-title" style={{ fontSize: '1.5rem' }}>Nueva Materia</h2>
        <p className="welcome-subtitle">Asigna el nombre de la materia que deseas gestionar.</p>

        <form onSubmit={handleSubmit}>
          <Input
            label="Nombre de la Materia"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Programación Orientada a Objetos"
            required
          />

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">
              Guardar Materia
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubjectModal;
