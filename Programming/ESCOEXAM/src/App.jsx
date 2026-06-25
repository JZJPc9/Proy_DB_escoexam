import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Placeholders';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SubjectDetail from './pages/professor/SubjectDetail';
import PartialDetail from './pages/professor/PartialDetail';
import ProfessorExamResults from './pages/professor/ProfessorExamResults';
import ExamView from './pages/student/ExamView';
import ExamResults from './pages/student/ExamResults';
import './App.css';

function App() {
  return (
    <Router>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '1rem 2rem',
        backgroundColor: 'var(--escom-blue-dark)',
        color: 'white',
        alignItems: 'center'
      }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem' }}>
          ESCOM-Programa de Exámenes Calculo Aplicado
        </Link>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>🟢 </Link>
        {/*}  <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>🔴 </Link>
        {*/}
        </div>
      </nav>

      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/subject/:subjectId" element={<SubjectDetail />} />
          <Route path="/partial/:partialId" element={<PartialDetail />} />
          <Route path="/professor/results/:examId" element={<ProfessorExamResults />} />
          <Route path="/exam/:examId" element={<ExamView />} />
          <Route path="/results/:attemptId" element={<ExamResults />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
