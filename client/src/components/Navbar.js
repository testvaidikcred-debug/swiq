import { useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiUser, FiMapPin, FiChevronDown } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useFoodPref } from '../context/FoodPrefContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { foodPref, setFoodPref } = useFoodPref();

  const cyclePref = () => {
    setFoodPref(prev => {
      if (prev === 'all') return 'veg';
      if (prev === 'veg') return 'nonveg';
      return 'all';
    });
  };

  const isVeg = foodPref === 'veg';
  const isNonVeg = foodPref === 'nonveg';

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--card, #FFFBF0)',
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Location */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <FiMapPin style={{ color: '#E23744', fontSize: 20, flexShrink: 0 }} />
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>JSB Foods</span>
            <FiChevronDown size={14} style={{ color: 'var(--text)' }} />
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-light)', lineHeight: 1.2 }}>College Campus, Est 2021</div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Veg/NonVeg toggle */}
        <button onClick={cyclePref} style={{
          width: 44, height: 44, borderRadius: 12,
          border: 'none',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 2, cursor: 'pointer', transition: 'all 0.25s',
          background: isVeg ? '#E8F5E9' : isNonVeg ? '#FFEBEE' : '#F0F0F5',
        }}>
          <span style={{
            width: 16, height: 16,
            border: `2px solid ${isVeg ? '#2E7D32' : isNonVeg ? '#D32F2F' : '#9CA3AF'}`,
            borderRadius: 3,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: isVeg ? '#2E7D32' : isNonVeg ? '#D32F2F' : '#9CA3AF',
            }} />
          </span>
          <span style={{
            fontSize: 7, fontWeight: 800, letterSpacing: 0.3,
            color: isVeg ? '#2E7D32' : isNonVeg ? '#D32F2F' : '#93959F',
          }}>
            {isVeg ? 'VEG' : isNonVeg ? 'NON VEG' : 'ALL'}
          </span>
        </button>

        {/* Cart */}
        <button onClick={() => navigate('/cart')} style={{
          width: 44, height: 44, borderRadius: 12,
          background: '#F0F0F5', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', position: 'relative',
        }}>
          <FiShoppingBag size={18} color="#1C1C1C" />
          {cartCount > 0 && (
            <span style={{
              position: 'absolute', top: 2, right: 2,
              background: '#E23744', color: 'white', fontSize: 9, fontWeight: 700,
              width: 16, height: 16, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{cartCount}</span>
          )}
        </button>

        {/* Profile */}
        <button onClick={() => navigate('/profile')} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'linear-gradient(135deg, #FF9A56, #FF6B6B)',
          border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', boxShadow: '0 2px 8px rgba(255,107,107,0.3)',
        }}>
          <FiUser size={16} color="white" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
