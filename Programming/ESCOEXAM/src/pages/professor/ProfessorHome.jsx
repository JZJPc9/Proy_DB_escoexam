import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { subjectService } from '../../services/subjectService';
import SubjectModal from '../../components/professor/SubjectModal';
import SubjectCard from '../../components/professor/SubjectCard';

const ProfessorHome = () => {
  const { profile } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      setLoading(true);
      const data = await subjectService.getProfessorSubjects(profile.id);
      setSubjects(data);
    } catch (error) {
      console.error('Error cargando materias:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSubject = async (name) => {
    try {
      await subjectService.createSubject(name, profile.id);
      await loadSubjects();
      setIsModalOpen(false);
    } catch (error) {
      alert('Error al guardar la materia: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: 'var(--escom-blue-dark)', fontSize: '2rem' }}>Mis Materias</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            backgroundColor: 'var(--escom-blue-dark)',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          + Nueva Materia
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', color: 'gray' }}>Cargando materias...</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {subjects.length === 0 ? (
            <div style={{
              backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '5px solid var(--escom-blue-dark)',
              textAlign: 'center'
            }}>
              <h3 style={{ margin: '0 0 1rem 0', color: 'var(--escom-blue-dark)' }}>Aún no hay materias</h3>
              <p style={{ color: 'gray', fontSize: '0.9rem' }}>Comienza creando tu primera materia.</p>
            </div>
          ) : (
            subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onManage={(id) => navigate(`/subject/${id}`)}
              />
            ))
          )}
        </div>
      )}

      <SubjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSubject}
      />
    </div>
  );
};

export default ProfessorHome;
