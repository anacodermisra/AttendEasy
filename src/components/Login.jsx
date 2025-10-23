import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Clear previous error
    setError('');

    // ✅ Validations
    if (username.trim().length <= 5) {
      setError('Username must be more than 5 characters');
      return;
    }
    if (password.length <= 8) {
      setError('Password must be more than 8 characters');
      return;
    }

    // ✅ Dummy successful login
    navigate('/dashboard');
  };

  return (
    <div className="login">
      <div className="login-image">
        <img
          src="https://t3.ftcdn.net/jpg/02/77/89/86/360_F_277898697_sY1icZGAKJBZLEk6YFFEPO4H7Y40pw5X.jpg"
          alt="school"
        />
      </div>

      <div className="Loginrightside">
        <h1 className="loginheading">AttendEasy</h1>
        <div className="loginform">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>

            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label htmlFor="Password">Password:</label>
            <div className="password-container">
              <input
                type={showPassword ? 'text' : 'password'}
                id="Password"
                name="Password"
                placeholder="Enter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <i
                className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} toggle-password`}
                onClick={() => setShowPassword(!showPassword)}
                style={{ cursor: 'pointer' }}
              ></i>
            </div>

            {/* Show error only once below all inputs */}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <div className="Login-Button">
              <button type="submit">Sign In</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
