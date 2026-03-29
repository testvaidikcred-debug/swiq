import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  const quickLogin = async (quickEmail, quickPass) => {
    setEmail(quickEmail);
    setPassword(quickPass);
    setLoading(true);
    try {
      const user = await login(quickEmail, quickPass);
      toast.success(`Welcome back, ${user.name}!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Swiq</div>
        <p className="auth-subtitle">Pre-order your food, skip the wait</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input className="form-input" type="email" placeholder="you@email.com"
              value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-input" type="password" placeholder="Enter password"
              value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-primary btn-lg" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Quick Login */}
        <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #E5E7EB' }}>
          <p style={{ fontSize: 11, color: '#9CA3AF', textAlign: 'center', marginBottom: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Quick Login
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => quickLogin('user@swiq.com', 'password123')}
              disabled={loading}
              style={{
                flex: 1, padding: '10px', borderRadius: 10,
                background: '#E8F5E9', border: '1.5px solid #2E7D32',
                color: '#2E7D32', fontSize: 12, fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => quickLogin('jsb@swiq.com', 'jsb2021')}
              disabled={loading}
              style={{
                flex: 1, padding: '10px', borderRadius: 10,
                background: '#FFF3E0', border: '1.5px solid #E65100',
                color: '#E65100', fontSize: 12, fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              JSB Foods Admin
            </button>
          </div>
        </div>

        <div className="auth-toggle">
          Don't have an account?{' '}
          <span onClick={() => navigate('/register')}>Sign Up</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
