import React, { useState } from 'react';

const LoginForm = ({ onLogin, onSwitchToSignUp }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    onLogin({ email, phone, password });
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
      <input type="tel" placeholder="Phone" onChange={(e) => setPhone(e.target.value)} required />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">Login</button>
      <p style={{ textAlign: 'center', marginTop: '10px' }}>
        Don’t have an account?{' '}
        <span onClick={onSwitchToSignUp} style={{ color: '#3f51b5', cursor: 'pointer' }}>
          Sign up here
        </span>
      </p>
    </form>
  );
};

export default LoginForm;
