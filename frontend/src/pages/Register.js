import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'jobSeeker',
    companyname: ''
  });

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      await API.post('/auth/register', form);
      setMessage('Registration successful! Please login.');
      setTimeout(() => navigate('/'), 1500); // redirect after 1.5 sec
    } catch (err) {
      setError(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <h2>Register</h2>
      {message && <div className="alert-success">{message}</div>}
      {error && <div className="alert-error">{error}</div>}

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
      />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="jobSeeker">Job Seeker</option>
        <option value="employer">Employer</option>
      </select>
      {form.role === 'employer' && (
        <input
          name="companyname"
          placeholder="Company Name"
          value={form.companyname}
          onChange={handleChange}
          required
        />
      )}
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
