import React from 'react';
import { subjectService } from '../../services/subjectService';

const SubjectCard = ({ subject, onManage }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      padding: '1.5rem',
      borderRadius: '12px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      borderLeft: '5px solid var(--escom-blue-dark)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      <div>
        <h3 style={{ margin: '0 0 1rem 0', color: 'var(--escom-blue-dark)' }}>{subject.name}</h3>
        <p style={{ color: 'gray', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
          ID: {subject.id.substring(0, 8)}...
        </p>
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button
          onClick={() => onManage(subject.id)}
          style={{
            backgroundColor: 'var(--escom-blue-main)',
            color: 'white',
            border: 'none',
            padding: '0.4rem 0.8rem',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: '600'
          }}
        >
          Gestionar Parciales
        </button>
      </div>
    </div>
  );
};

export default SubjectCard;
