import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { attemptService } from '../../services/attemptService';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const ExamView = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [attempt, setAttempt] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    startExam();
  }, []);

  const startExam = async () => {
    try {
      const studentId = user?.id || null;
      const studentName = user?.user_metadata?.full_name || 'Invitado';

      const { attempt, questions } = await attemptService.startExam(examId, studentId, studentName);
      setAttempt(attempt);
      setQuestions(questions);
    } catch (error) {
      alert('Error al iniciar el examen: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionChange = (questionId, option) => {
    setUserAnswers({ ...userAnswers, [questionId]: option });
  };

  const handleSubmit = async () => {
    if (Object.keys(userAnswers).length < questions.length) {
      if (!window.confirm('Tienes preguntas sin responder. ¿Deseas enviar el examen de todas formas?')) {
        return;
      }
    }

    setSubmitting(true);
    try {
      const answersArray = Object.entries(userAnswers).map(([qId, ans]) => ({
        question_id: qId,
        student_answer: ans
      }));

      await attemptService.submitExam(attempt.id, answersArray);
      navigate(`/results/${attempt.id}`);
    } catch (error) {
      alert('Error al enviar el examen');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Sorteando preguntas...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{
        backgroundColor: 'var(--escom-blue-dark)',
        color: 'white',
        padding: '1.5rem',
        borderRadius: '12px',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ margin: 0 }}>Examen en Curso</h1>
        <p style={{ margin: '10px 0 0 0' }}>Responde todas las preguntas. No cierres la ventana.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {questions.map((q, index) => (
          <div key={q.id} style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            borderLeft: '5px solid var(--escom-blue-main)'
          }}>
            <p style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '1rem' }}>
              {index + 1}. {q.question_text}
            </p>
            <div style={{ display: 'grid', gap: '10px' }}>
              {Object.entries(q.options).map(([key, val]) => (
                <div
                  key={key}
                  onClick={() => handleOptionChange(q.id, key)}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    border: `2px solid ${userAnswers[q.id] === key ? 'var(--escom-blue-dark)' : '#eee'}`,
                    backgroundColor: userAnswers[q.id] === key ? 'var(--escom-blue-light)' : 'white',
                    transition: 'all 0.2s',
                    fontWeight: userAnswers[q.id] === key ? 'bold' : 'normal'
                  }}
                >
                  <span style={{ fontWeight: 'bold', marginRight: '10px' }}>{key.toUpperCase()}</span> {val}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <Button
          fullWidth
          onClick={handleSubmit}
          disabled={submitting}
          style={{ maxWidth: '300px' }}
        >
          {submitting ? 'Enviando...' : 'Finalizar Examen'}
        </Button>
      </div>
    </div>
  );
};

export default ExamView;
