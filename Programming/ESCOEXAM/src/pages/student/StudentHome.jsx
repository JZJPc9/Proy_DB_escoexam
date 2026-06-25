import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { examService } from '../../services/examService';

const StudentHome = () => {
  const navigate = useNavigate();
  const [activeExams, setActiveExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActiveExams();
  }, []);

  const loadActiveExams = async () => {
    try {
      setLoading(true);
      const data = await examService.getActiveExams();
      setActiveExams(data);
    } catch (error) {
      console.error('Error cargando exámenes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: 'var(--escom-blue-dark)', fontSize: '2rem', marginBottom: '2rem' }}>Mis Evaluaciones</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {/* Sección de Exámenes Disponibles */}
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          borderLeft: '5px solid var(--escom-blue-main)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: 'var(--escom-blue-dark)' }}>Exámenes Pendientes</h3>

          {loading ? (
            <p style={{ color: 'gray', fontSize: '0.9rem' }}>Cargando exámenes disponibles...</p>
          ) : activeExams.length === 0 ? (
            <p style={{ color: 'gray', fontSize: '0.9rem' }}>
              No tienes exámenes activos asignados en este momento.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activeExams.map(exam => (
                <div
                  key={exam.id}
                  style={{
                    padding: '1rem',
                    border: '1px solid #eee',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'background 0.2s',
                    cursor: 'pointer',
                    backgroundColor: '#f9f9f9'
                  }}
                  onClick={() => navigate(`/exam/${exam.id}`)}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f4f8'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f9f9f9'}
                >
                  <div>
                    <div style={{ fontWeight: '600', color: 'var(--escom-blue-dark)' }}>{exam.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'gray' }}>
                      Parcial: {exam.partials?.name || 'No especificado'}
                    </div>
                  </div>
                  <div style={{
                    backgroundColor: 'var(--escom-blue-main)',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    Sorteo $\rightarrow$
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sección de Historial */}
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          borderLeft: '5px solid #ccc'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', color: 'var(--escom-blue-dark)' }}>Mi Historial</h3>
          <p style={{ color: 'gray', fontSize: '0.9rem' }}>
            Aún no has presentado ningún examen.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentHome;
