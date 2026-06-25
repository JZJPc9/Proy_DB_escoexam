import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { partialService } from '../../services/partialService';
import { examService } from '../../services/examService';
import QuestionModal from '../../components/professor/QuestionModal';
import ExamModal from '../../components/professor/ExamModal';
import Button from '../../components/UI/Button';

const PartialDetail = () => {
  const { partialId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [exams, setExams] = useState([]);
  const [isQModalOpen, setIsQModalOpen] = useState(false);
  const [isEModalOpen, setIsEModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [qData, eData] = await Promise.all([
        partialService.getQuestionsByPartial(partialId),
        examService.getExamsByPartial(partialId)
      ]);
      setQuestions(qData);
      setExams(eData);
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveQuestion = async (questionData) => {
    try {
      await partialService.createQuestion({ ...questionData, partial_id: partialId });
      await loadData();
      setIsQModalOpen(false);
    } catch (error) {
      alert('Error al guardar pregunta');
    }
  };

  const handleDeleteQuestion = async (id) => {
    if (window.confirm('¿Eliminar esta pregunta del banco?')) {
      try {
        await partialService.deleteQuestion(id);
        await loadData();
      } catch (error) {
        alert('Error al eliminar');
      }
    }
  };

  const handleSaveExam = async (examData) => {
    try {
      await examService.createExam({ ...examData, partial_id: partialId });
      await loadData();
      setIsEModalOpen(false);
    } catch (error) {
      alert('Error al crear examen');
    }
  };

  const handleDeleteExam = async (id) => {
    if (window.confirm('¿Eliminar este examen?')) {
      try {
        await examService.deleteExam(id);
        await loadData();
      } catch (error) {
        alert('Error al eliminar');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
        <button onClick={() => navigate(-1)} style={{
          backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--escom-blue-dark)', fontWeight: '600'
        }}>
          ← Volver al Parcial
        </button>
        <h2 style={{ color: 'var(--escom-blue-dark)', fontSize: '2rem', margin: 0 }}>Banco de Preguntas y Exámenes</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* COLUMNA IZQUIERDA: BANCO DE PREGUNTAS */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--escom-blue-dark)' }}>Banco de Preguntas</h3>
            <button
              onClick={() => setIsQModalOpen(true)}
              style={{
                backgroundColor: 'var(--escom-blue-dark)', color: 'white',
                padding: '0.5rem 1rem', borderRadius: '6px', border: 'none',
                cursor: 'pointer', fontWeight: '600', fontSize: '0.8rem'
              }}
            >
              + Agregar Pregunta
            </button>
          </div>

          {loading ? <p>Cargando...</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {questions.length === 0 ? (
                <p style={{ color: 'gray' }}>El banco está vacío.</p>
              ) : (
                questions.map(q => (
                  <div key={q.id} style={{
                    backgroundColor: 'white', padding: '1rem', borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '4px solid var(--escom-blue-main)',
                    fontSize: '0.9rem'
                  }}>
                    <p style={{ fontWeight: '600', marginBottom: '10px' }}>{q.question_text}</p>
                    <div style={{ display: 'grid', gap: '3px', marginBottom: '10px' }}>
                      {Object.entries(q.options).map(([key, val]) => (
                        <div key={key} style={{
                          padding: '2px 5px',
                          backgroundColor: key === q.correct_option ? '#d4edda' : 'transparent',
                          color: key === q.correct_option ? '#155724' : '#333',
                          fontWeight: key === q.correct_option ? 'bold' : 'normal'
                        }}>
                          {key.toUpperCase()}: {val}
                        </div>
                      ))}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <button
                        onClick={() => handleDeleteQuestion(q.id)}
                        style={{ border: '1px solid red', color: 'red', backgroundColor: 'transparent', cursor: 'pointer', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem' }}
                      >
                        Eliminar Pregunta
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* COLUMNA DERECHA: GESTIÓN de EXÁMENES */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--escom-blue-dark)' }}>Exámenes Generados</h3>
            <button
              onClick={() => setIsEModalOpen(true)}
              style={{
                backgroundColor: 'var(--escom-blue-main)', color: 'white',
                padding: '0.5rem 1rem', borderRadius: '6px', border: 'none',
                cursor: 'pointer', fontWeight: '600', fontSize: '0.8rem'
              }}
            >
              + Crear Examen
            </button>
          </div>

          {loading ? <p>Cargando...</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {exams.length === 0 ? (
                <p style={{ color: 'gray' }}>No hay exámenes configurados para este parcial.</p>
              ) : (
                exams.map(e => (
                  <div key={e.id} style={{
                    backgroundColor: 'white', padding: '1rem', borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '4px solid var(--escom-blue-dark)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}>
                    <div style={{ cursor: 'pointer' }} onClick={() => navigate(`/professor/results/${e.id}`)}>
                      <p style={{ fontWeight: '600', margin: 0 }}>{e.title}</p>
                      <p style={{ fontSize: '0.8rem', color: 'gray', margin: '2px 0 0 0' }}>
                        Preguntas: {e.num_questions} | Haz clic para ver resultados.
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        onClick={() => handleDeleteExam(e.id)}
                        style={{ border: '1px solid red', color: 'red', backgroundColor: 'transparent', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px', fontSize: '0.7rem' }}
                      >
                        Borrar
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <QuestionModal
        isOpen={isQModalOpen}
        onClose={() => setIsQModalOpen(false)}
        onSave={handleSaveQuestion}
      />
      <ExamModal
        isOpen={isEModalOpen}
        onClose={() => setIsEModalOpen(false)}
        onSave={handleSaveExam}
        totalQuestions={questions.length}
      />
    </div>
  );
};

export default PartialDetail;
