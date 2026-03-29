import { useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiShoppingBag, FiClipboard, FiUser } from 'react-icons/fi';

const BottomNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const items = [
    { icon: <FiHome />, label: 'Home', path: '/' },
    { icon: <FiShoppingBag />, label: 'Cart', path: '/cart' },
    { icon: <FiClipboard />, label: 'Orders', path: '/orders' },
    { icon: <FiUser />, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="bottom-nav">
      {items.map(item => (
        <button
          key={item.path}
          className={`bottom-nav-item ${pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          {item.icon}
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default BottomNav;
