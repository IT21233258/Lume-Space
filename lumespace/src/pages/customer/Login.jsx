import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const result = await login(email, password);
    if (!result.success) {
      setError(result.message || 'Login failed. Please try again.');
      return;
    }

    if (result.success) {
      navigate(result.isAdmin ? '/admin' : '/');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
      </div>

      <div className="auth-container">
        <div className="auth-card glass-card animate-fadeInUp">
          <div className="auth-header">
            <div className="auth-logo">
              <Sparkles size={24} />
            </div>
            <h1>Welcome Back</h1>
            <p>Sign in to your LumeSpace account</p>
          </div>

          {/* Demo Credentials */}
          <div className="demo-credentials">
            <p><strong>Demo Admin:</strong> admin@lumespace.lk / admin123</p>
            <p><strong>Customer:</strong> Use any email/password</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" id="login-form">
            {error && <div className="auth-error">{error}</div>}

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <div className="input-icon-wrap">
                <Mail size={16} />
                <input
                  type="email"
                  id="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-icon-wrap">
                <Lock size={16} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit" id="login-submit">
              Sign In <ArrowRight size={18} />
            </button>
          </form>

          <div className="auth-footer">
            <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
