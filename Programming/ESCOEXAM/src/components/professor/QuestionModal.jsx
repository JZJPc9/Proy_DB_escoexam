import React, { useState } from 'react';
import Button from '../UI/Button';
import Input from '../UI/Input';

const QuestionModal = ({ isOpen, onClose, onSave }) => {
  const [text, setText] = useState('');
  const [options, setOptions] = useState({ a: '', b: '', c: '', d: '' });
  const [correct, setCorrect] = useState('a');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ question_text: text, options, correct_option: correct });
    setText('');
    setOptions({ a: '', b: '', c: '', d: '' });
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center',
      alignItems: 'center', zIndex: 1000
    }}>
      <div className="welcome-card" style={{ width: '100%', maxWidth: '500px' }}>
        <h2 className="welcome-title" style={{ fontSize: '1.5rem' }}>Nueva Pregunta</h2>
        <p className="welcome-subtitle">Crea una pregunta para el banco del parcial.</p>

        <form onSubmit={handleSubmit}>
          <Input
            label="Enunciado de la Pregunta"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ej: ¿Cuál es la complejidad de un Bubble Sort?"
            required
          />

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--escom-blue-dark)', fontWeight: '600', fontSize: '0.9rem' }}>
              Opciones de Respuesta
            </label>
            <div style={{ display: 'grid', gap: '10px' }}>
              {Object.keys(options).map((key) => (
                <div key={key} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', width: '20px' }}>{key.toUpperCase()}:</span>
                  <input
                    value={options[key]}
                    onChange={(e) => setOptions({...options, [key]: e.target.value})}
                    placeholder={`Opción ${key}`}
                    required
                    style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--escom-blue-dark)', fontWeight: '600', fontSize: '0.9rem' }}>
              Opción Correcta
            </label>
            <select
              value={correct}
              onChange={(e) => setCorrect(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }}
            >
              <option value="a">Opción A</option>
              <option value="b">Opción B</option>
              <option value="c">Opción C</option>
              <option value="d">Opción D</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <Button variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">Guardar Pregunta</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuestionModal;
