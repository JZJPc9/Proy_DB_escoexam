import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { partialService } from '../../services/partialService';
import SubjectModal from '../../components/professor/SubjectModal';
import Button from '../../components/UI/Button';
import { useAuth } from '../../contexts/AuthContext';

const SubjectDetail = () => {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const [partials, setPartials] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPartials();
  }, []);

  const loadPartials = async () => {
    try {
      setLoading(true);
      const data = await partialService.getPartialsBySubject(subjectId);
      setPartials(data);
    } catch (error) {
      console.error('Error cargando parciales:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSavePartial = async (name) => {
    try {
      await partialService.createPartial(subjectId, name);
      await loadPartials();
      setIsModalOpen(false);
    } catch (error) {
      alert('Error al guardar el parcial');
    }
  };

  const handleDeletePartial = async (id) => {
    if (window.confirm('¿Eliminar este parcial? Se borrarán todas las preguntas asociadas.')) {
      try {
        await partialService.deletePartial(id);
        await loadPartials();
      } catch (error) {
        alert('Error al eliminar');
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
        <button onClick={() => navigate('/dashboard')} style={{
          backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--escom-blue-dark)', fontWeight: '600'
        }}>
          ← Volver a Materias
        </button>
        <h2 style={{ color: 'var(--escom-blue-dark)', fontSize: '2rem', margin: 0 }}>Gestión de Parciales</h2>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            backgroundColor: 'var(--escom-blue-dark)', color: 'white',
            padding: '0.75rem 1.5rem', borderRadius: '6px', border: 'none',
            cursor: 'pointer', fontWeight: '600'
          }}
        >
          + Nuevo Parcial
        </button>
      </div>

      {loading ? (
        <p>Cargando parciales...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {partials.length === 0 ? (
            <p>Aún no hay parciales creados para esta materia.</p>
          ) : (
            partials.map(p => (
              <div key={p.id} style={{
                backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '5px solid var(--escom-blue-main)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <h3 style={{ margin: 0, color: 'var(--escom-blue-dark)' }}>{p.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'gray' }}>ID: {p.id.substring(0, 8)}...</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleDeletePartial(p.id)}
                    style={{ border: '1px solid red', color: 'red', backgroundColor: 'transparent', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px' }}
                  >
                    Eliminar
                  </button>
                  <button
                    onClick={() => navigate(`/partial/${p.id}`)}
                    style={{ backgroundColor: 'var(--escom-blue-main)', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}
                  >
                    Banco de Preguntas 
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Reusing SubjectModal for Partial naming as requested in a previous step logic */}
      <SubjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSavePartial}
      />
    </div>
  );
};

export default SubjectDetail;
