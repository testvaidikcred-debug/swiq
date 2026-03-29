import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiLogOut, FiClipboard, FiSettings, FiShoppingBag,
  FiStar, FiEye, FiMessageSquare, FiHeart, FiChevronRight,
  FiMoon, FiSun,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useFoodPref } from '../context/FoodPrefContext';
import BottomNav from '../components/BottomNav';
import OwnerBottomNav from '../components/OwnerBottomNav';

const ToggleSwitch = ({ active, onToggle, activeColor = '#2E7D32' }) => (
  <button onClick={onToggle} style={{
    width: 48, height: 26, borderRadius: 13,
    background: active ? activeColor : '#D1D5DB',
    border: 'none', cursor: 'pointer',
    position: 'relative', transition: 'background 0.3s',
    flexShrink: 0,
  }}>
    <span style={{
      width: 22, height: 22, borderRadius: '50%',
      background: 'white', position: 'absolute',
      top: 2, left: active ? 24 : 2,
      transition: 'left 0.3s',
      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
    }} />
  </button>
);

const SectionTitle = ({ children }) => (
  <div style={{
    fontSize: 12, fontWeight: 700, color: 'var(--text-light)',
    textTransform: 'uppercase', letterSpacing: 1,
    padding: '18px 16px 8px',
  }}>
    {children}
  </div>
);

const MenuItem = ({ icon, label, right, onClick, danger }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 14,
    width: '100%', padding: '14px 16px',
    background: 'var(--card)', border: 'none', borderBottom: '1px solid var(--border)',
    cursor: onClick ? 'pointer' : 'default',
    textAlign: 'left', fontSize: 14, fontWeight: 500,
    color: danger ? '#D32F2F' : 'var(--text)',
    transition: 'background 0.15s',
  }}>
    <span style={{
      width: 36, height: 36, borderRadius: 10,
      background: danger ? '#FFEBEE' : 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 16, color: danger ? '#D32F2F' : 'var(--text)',
      flexShrink: 0,
    }}>
      {icon}
    </span>
    <span style={{ flex: 1 }}>{label}</span>
    {right || (onClick && <FiChevronRight size={16} color="var(--text-lighter)" />)}
  </button>
);

const Profile = () => {
  const { user, logout } = useAuth();
  const { foodPref, setFoodPref } = useFoodPref();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('swiq_dark_mode') === 'true';
  });
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    localStorage.setItem('swiq_dark_mode', darkMode);
    if (darkMode) {
      document.documentElement.setAttribute('data-mode', 'dark');
    } else {
      document.documentElement.removeAttribute('data-mode');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isVeg = foodPref === 'veg';

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Profile Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
        padding: '32px 20px 28px',
        textAlign: 'center',
        color: 'white',
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, fontWeight: 700,
          margin: '0 auto 12px',
          border: '3px solid rgba(255,255,255,0.3)',
        }}>
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 2 }}>{user?.name}</h2>
        <p style={{ fontSize: 13, opacity: 0.85, marginBottom: 2 }}>{user?.email}</p>
        <span style={{
          display: 'inline-block',
          padding: '3px 12px',
          borderRadius: 12,
          background: 'rgba(255,255,255,0.2)',
          fontSize: 11,
          fontWeight: 600,
          textTransform: 'capitalize',
          marginTop: 6,
        }}>
          {user?.role}
        </span>
      </div>

      {/* YOUR PREFERENCES */}
      {user?.role === 'user' && (
        <>
          <SectionTitle>Your Preferences</SectionTitle>
          <div style={{ background: 'var(--card)', borderRadius: 0 }}>
            {/* Veg Mode Toggle */}
            <MenuItem
              icon={
                <span style={{
                  width: 18, height: 18,
                  border: `2px solid ${isVeg ? '#2E7D32' : '#9CA3AF'}`,
                  borderRadius: 3,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{
                    width: 9, height: 9, borderRadius: '50%',
                    background: isVeg ? '#2E7D32' : '#9CA3AF',
                  }} />
                </span>
              }
              label="Veg Mode"
              right={
                <ToggleSwitch
                  active={isVeg}
                  onToggle={() => setFoodPref(prev => prev === 'veg' ? 'all' : 'veg')}
                  activeColor="#2E7D32"
                />
              }
            />

            {/* Rate Your Experience */}
            <MenuItem
              icon={<FiStar size={18} />}
              label="Rate Your Experience"
              right={
                <div style={{ display: 'flex', gap: 4 }}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <button key={star} onClick={() => setRating(star)} style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      padding: 0, fontSize: 20,
                      color: star <= rating ? '#FFB300' : '#E0E0E0',
                      transition: 'color 0.15s',
                    }}>
                      ★
                    </button>
                  ))}
                </div>
              }
            />

            {/* Appearance */}
            <MenuItem
              icon={darkMode ? <FiMoon size={18} /> : <FiSun size={18} />}
              label="Dark Mode"
              right={
                <ToggleSwitch
                  active={darkMode}
                  onToggle={() => setDarkMode(!darkMode)}
                  activeColor="#1C1C1C"
                />
              }
            />
          </div>

          {/* FOOD Section */}
          <SectionTitle>Food</SectionTitle>
          <div style={{ background: 'var(--card)' }}>
            <MenuItem
              icon={<FiClipboard size={18} />}
              label="Previous Orders"
              onClick={() => navigate('/orders')}
            />
            <MenuItem
              icon={<FiHeart size={18} />}
              label="Manage Recommendations"
              onClick={() => {/* future feature */}}
            />
            <MenuItem
              icon={<FiMessageSquare size={18} />}
              label="Feedback"
              onClick={() => setShowFeedback(true)}
            />
          </div>
        </>
      )}

      {/* Owner specific */}
      {user?.role === 'owner' && (
        <>
          <SectionTitle>Shop Management</SectionTitle>
          <div style={{ background: 'var(--card)' }}>
            <MenuItem icon={<FiSettings size={18} />} label="Dashboard" onClick={() => navigate('/owner')} />
            <MenuItem icon={<FiShoppingBag size={18} />} label="Menu Management" onClick={() => navigate('/owner/menu')} />
            <MenuItem icon={<FiClipboard size={18} />} label="Order Management" onClick={() => navigate('/owner/orders')} />
          </div>
        </>
      )}

      {/* Account */}
      <SectionTitle>Account</SectionTitle>
      <div style={{ background: 'var(--card)' }}>
        <MenuItem
          icon={<FiEye size={18} />}
          label="Privacy & Settings"
          onClick={() => {}}
        />
        <MenuItem
          icon={<FiLogOut size={18} />}
          label="Logout"
          onClick={handleLogout}
          danger
        />
      </div>

      {/* Rating saved toast */}
      {rating > 0 && (
        <div style={{
          position: 'fixed', bottom: 90, left: '50%', transform: 'translateX(-50%)',
          background: '#1C1C1C', color: 'white',
          padding: '10px 20px', borderRadius: 10,
          fontSize: 13, fontWeight: 600,
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
          zIndex: 200,
          animation: 'slideDown 0.3s ease',
        }}>
          Thanks! You rated us {rating} star{rating > 1 ? 's' : ''} ⭐
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedback && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 200,
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        }}
          onClick={() => setShowFeedback(false)}
        >
          <div style={{
            background: 'var(--card)',
            borderRadius: '24px 24px 0 0',
            padding: '28px 24px 32px',
            width: '100%', maxWidth: 480,
          }}
            onClick={e => e.stopPropagation()}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, color: 'var(--text)' }}>Share Feedback</h3>
            <p style={{ fontSize: 13, color: 'var(--text-light)', marginBottom: 16 }}>
              Tell us what you think about JSB Foods
            </p>
            <textarea
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              placeholder="What did you like? What can be improved?"
              rows={4}
              style={{
                width: '100%', padding: '12px 14px',
                border: '1.5px solid var(--border)', borderRadius: 10,
                fontSize: 14, fontFamily: 'inherit',
                outline: 'none', resize: 'none',
                background: 'var(--bg)', color: 'var(--text)',
              }}
            />
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button onClick={() => setShowFeedback(false)} style={{
                flex: 1, padding: '12px',
                borderRadius: 10, border: '1.5px solid var(--border)',
                background: 'var(--card)', fontSize: 14, fontWeight: 600,
                cursor: 'pointer', color: 'var(--text)',
              }}>
                Cancel
              </button>
              <button onClick={() => {
                setShowFeedback(false);
                setFeedback('');
              }} style={{
                flex: 1, padding: '12px',
                borderRadius: 10, border: 'none',
                background: 'var(--primary)', color: 'white',
                fontSize: 14, fontWeight: 700,
                cursor: 'pointer',
              }}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {user?.role === 'owner' ? <OwnerBottomNav /> : <BottomNav />}
    </div>
  );
};

export default Profile;
