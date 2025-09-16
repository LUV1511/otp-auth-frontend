import React, { useState } from 'react';
import SignUpForm from './components/SignUpForm';
import LoginForm from './components/LoginForm';
import './App.css';

function App() {
  const [users, setUsers] = useState([]); // Fake in-memory DB
  const [loggedIn, setLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // default to 'login'

  const addUser = (user) => {
    const alreadyExists = users.some(u => u.email === user.email);
    if (alreadyExists) {
      alert("User already exists. Please log in.");
      setAuthMode('login');
      return;
    }
    setUsers([...users, user]);
    alert("Sign Up Successful! Now please log in.");
    setAuthMode('login');
  };

  const loginUser = (user) => {
    const found = users.find(
      (u) =>
        u.email === user.email &&
        u.phone === user.phone &&
        u.password === user.password
    );
    if (found) {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      {!loggedIn ? (
        authMode === 'signup' ? (
          <SignUpForm onSignUp={addUser} onSwitchToLogin={() => setAuthMode('login')} />
        ) : (
          <LoginForm onLogin={loginUser} onSwitchToSignUp={() => setAuthMode('signup')} />
        )
      ) : (
        <h2>🎉 Welcome! You are logged in.</h2>
      )}
    </div>
  );
}

export default App;
