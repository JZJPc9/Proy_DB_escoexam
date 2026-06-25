import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../services/supabaseClient';
import Button from '../../components/UI/Button';

const ExamResults = () => {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const { data: attemptData, error: attError } = await supabase
        .from('attempts')
        .select('score, guest_name')
        .eq('id', attemptId)
        .single();

      const { data: answersData, error: ansError } = await supabase
        .from('answers')
        .select('student_answer, is_correct, questions(question_text, options, correct_option)')
        .eq('attempt_id', attemptId);

      if (attError || ansError) throw new Error('Error al cargar resultados');

      setData({ attempt: attemptData, answers: answersData });
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Cargando resultados...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <div className="welcome-card">
        <h1 className="welcome-title">Resultado Final</h1>
        <div style={{
          fontSize: '4rem',
          fontWeight: 'bold',
          color: data.attempt.score >= 60 ? 'green' : 'red',
          margin: '1rem 0'
        }}>
          {data.attempt.score ? `${data.attempt.score.toFixed(1)}%` : '0%'}
        </div>
        <p className="welcome-subtitle">
          {data.attempt.score >= 60 ? '¡Felicidades! Has aprobado el examen.' : 'No has alcanzado la nota mínima.'}
        </p>
        <Button onClick={() => navigate('/')} fullWidth>
          Volver al Inicio
        </Button>
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'left' }}>
        <h3 style={{ color: 'var(--escom-blue-dark)', marginBottom: '1rem' }}>Revisión de Respuestas:</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {data.answers.map((ans, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '1rem',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              borderLeft: `5px solid ${ans.is_correct ? 'green' : 'red'}`
            }}>
              <p style={{ fontWeight: '600', marginBottom: '5px' }}>
                {index + 1}. {ans.questions?.question_text}
              </p>
              <p style={{ fontSize: '0.9rem', color: 'gray' }}>
                Tu respuesta: <span style={{ color: ans.is_correct ? 'green' : 'red', fontWeight: 'bold' }}>
                  {ans.student_answer || 'Ninguna'}
                </span
                > {ans.is_correct ? ' ✓' : ` ✗ (Correcta: ${ans.questions?.correct_option?.toUpperCase()})`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExamResults;
