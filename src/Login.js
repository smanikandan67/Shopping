
import axios from 'axios';
import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const handleRegister = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/register',
        { name, email, password }
      );

      alert(res.data.message)
    } catch (error) {
      alert(error.response?.data?.message || 'Register failed');
    }
  }
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:5000/login',
        { email, password }
      )
      alert(res.data.message);
      alert(res.data.message);
      navigate('/');

    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    }
  }
  return (
    <div className="login-container">

      <div className="login-box">

        <h2>Login</h2>
        <p>Welcome back!</p>

        <form onSubmit={handleLogin}>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          <button
            type="button"
            onClick={handleRegister}
          >
            Register
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;
