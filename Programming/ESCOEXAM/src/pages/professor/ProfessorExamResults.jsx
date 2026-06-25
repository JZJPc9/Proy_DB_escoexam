import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { examService } from '../../services/examService';
import Button from '../../components/UI/Button';

const ProfessorExamResults = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      setLoading(true);
      const data = await examService.getExamAttempts(examId);
      setAttempts(data);
    } catch (error) {
      alert('Error al cargar los resultados');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
        <button onClick={() => navigate(-1)} style={{
          backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--escom-blue-dark)', fontWeight: '600'
        }}>
          ← Volver al Banco de Preguntas
        </button>
        <h2 style={{ color: 'var(--escom-blue-dark)', fontSize: '2rem', margin: 0 }}>Resultados del Examen</h2>
      </div>

      {loading ? (
        <p>Cargando calificaciones...</p>
      ) : (
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          overflow: 'hidden'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--escom-blue-dark)', color: 'white' }}>
              <tr style={{ color: 'white' }}>
                <th style={{ padding: '1rem' }}>Alumno / Invitado</th>
                <th style={{ padding: '1rem' }}>Calificación</th>
                <th style={{ padding: '1rem' }}>Fecha de Entrega</th>
                <th style={{ padding: '1rem' }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {attempts.length === 0 ? (
                <tr style={{ color: 'gray' }}>
                  <td colSpan="4" style={{ padding: '2rem', textAlign: 'center' }}>
                    Aún no hay intentos registrados para este examen.
                  </td>
                </tr>
              ) : (
                attempts.map((att) => (
                  <tr key={att.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '1rem', fontWeight: '500' }}>
                      {att.profiles?.full_name || att.guest_name || 'Desconocido'}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontWeight: 'bold',
                        backgroundColor: att.score >= 60 ? '#d4edda' : '#f8d7da',
                        color: att.score >= 60 ? '#155724' : '#721c24'
                      }}>
                        {att.score ? `${att.score.toFixed(1)}%` : 'Pendiente'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'gray' }}>
                      {att.finished_at ? new Date(att.finished_at).toLocaleString() : 'En curso'}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {att.finished_at ? '✅ Entregado' : '⏳ En proceso'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProfessorExamResults;
