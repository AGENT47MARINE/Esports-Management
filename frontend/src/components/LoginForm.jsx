import { useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000';

const LoginForm = ({ setAuthUser }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isRegister) {
        await axios.post(`${API_BASE}/register/`, { username, password });
        alert("Registration successful! Please login.");
        setIsRegister(false);
      } else {
        const res = await axios.post(`${API_BASE}/login/`, { username, password });
        setAuthUser(res.data.username);
      }
    } catch (err) {
      setError(err.response?.data?.detail || "An error occurred");
    }
  };

  return (
    <div className="login-container">
      <div className="card">
        <h2>{isRegister ? 'Register' : 'Login'}</h2>
        {error && <p className="error" style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit} className="form-group">
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
            className="input-field"
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            className="input-field"
          />
          <button type="submit" className="btn btn-primary">
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={() => setIsRegister(!isRegister)}
            style={{ marginLeft: '10px' }}
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
