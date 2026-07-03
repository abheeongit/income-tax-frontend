import { useState } from 'react';

// Login credentials
const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'admin123';

function LoginPage({ onLogin, onBack }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="card login-card fade-in">
      {/* Header */}
      <div className="card-header">
        <span className="card-logo">🧮 Tax Slab Engine</span>
        <span className="card-badge">LOGIN</span>
      </div>

      {/* Title */}
      <div className="form-title">
        <span className="form-title-emoji">🔐</span>
        <div>
          <h1>Welcome Back</h1>
          <p className="form-subtitle">Sign in to access the calculator</p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="login-error fade-in">
          ⚠️ {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="form-fields">
          <div className="input-group">
            <label className="input-label" htmlFor="login-username">
              <span className="input-label-emoji">👤</span>
              Username
            </label>
            <input
              id="login-username"
              className="input-field"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="login-password">
              <span className="input-label-emoji">🔑</span>
              Password
            </label>
            <div className="input-wrapper">
              <input
                id="login-password"
                className="input-field"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="btn-group" style={{ marginTop: '28px' }}>
          <button type="submit" className="btn btn-primary">
            Sign In
          </button>
        </div>
      </form>

      <button className="btn-back" onClick={onBack}>
        ← Back to Home
      </button>


    </div>
  );
}

export default LoginPage;
