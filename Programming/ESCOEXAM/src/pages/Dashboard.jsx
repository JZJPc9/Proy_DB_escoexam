import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ProfessorHome from './professor/ProfessorHome';
import StudentHome from './student/StudentHome';

const Dashboard = () => {
  const { profile, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <p>Cargando perfil...</p>
      </div>
    );
  }

  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div>
      {profile.role === 'professor' ? (
        <ProfessorHome />
      ) : (
        <StudentHome />
      )}
    </div>
  );
};

export default Dashboard;
