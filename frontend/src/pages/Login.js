import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setError(null);

  try {
    const res = await API.post('/auth/login', { email, password });

    // ✅ save token
    localStorage.setItem('token', res.data.token);

    // ✅ save role
    localStorage.setItem('role', res.data.user.role);

    // ✅ role-based redirect
    if (res.data.user.role === 'employer') {
      navigate('/employer-dashboard');
    } else {
      navigate('/dashboard');
    }
  } catch (err) {
    setError(err.response?.data?.message || 'Login failed');
  }
};


  return (
    <form onSubmit={handleLogin} className="login-form">
      <h2>Login</h2>
      {error && <div className="alert-error">{error}</div>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
