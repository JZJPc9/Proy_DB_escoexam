import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await signIn(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="welcome-card" style={{ width: '100%', maxWidth: '400px' }}>
        <h1 className="welcome-title">Iniciar Sesión</h1>
        <p className="welcome-subtitle">Bienvenido de nuevo a Examat</p>

        <form onSubmit={handleLogin}>
          <Input
            label="Correo Electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@correo.com"
            required
          />
          <Input
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />

          {error && (
            <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Cargando...' : 'Ingresar'}
          </Button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'gray' }}>
          ¿No tienes cuenta? <Link to="/register" style={{ color: 'var(--escom-blue-main)', fontWeight: 'bold' }}>Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
