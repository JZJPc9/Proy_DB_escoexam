import React, { useState } from 'react';
import Button from '../UI/Button';
import Input from '../UI/Input';

const ExamModal = ({ isOpen, onClose, onSave, totalQuestions }) => {
  const [title, setTitle] = useState('');
  const [numQuestions, setNumQuestions] = useState(5);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (numQuestions > totalQuestions) {
      alert(`No puedes pedir ${numQuestions} preguntas porque el banco solo tiene ${totalQuestions}.`);
      return;
    }
    onSave({ title, num_questions: numQuestions, is_active: true });
    setTitle('');
    setNumQuestions(5);
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center',
      alignItems: 'center', zIndex: 1000
    }}>
      <div className="welcome-card" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 className="welcome-title" style={{ fontSize: '1.5rem' }}>Configurar Examen</h2>
        <p className="welcome-subtitle">Define el título y la cantidad de preguntas que se sortearán.</p>

        <form onSubmit={handleSubmit}>
          <Input
            label="Título del Examen"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej: Examen Final de Programación"
            required
          />
          <Input
            label="Número de Preguntas"
            type="number"
            value={numQuestions}
            onChange={(e) => setNumQuestions(parseInt(e.target.value) || 0)}
            placeholder="Ej: 10"
            required
          />

          <div style={{ marginBottom: '1rem', fontSize: '0.8rem', color: 'gray', textAlign: 'left' }}>
            * El banco actual tiene {totalQuestions} preguntas disponibles.
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <Button variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">Crear Examen</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExamModal;
