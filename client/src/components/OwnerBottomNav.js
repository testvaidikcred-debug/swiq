import { useNavigate, useLocation } from 'react-router-dom';
import { FiGrid, FiList, FiClipboard, FiUser } from 'react-icons/fi';

const OwnerBottomNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const items = [
    { icon: <FiGrid />, label: 'Dashboard', path: '/owner' },
    { icon: <FiList />, label: 'Menu', path: '/owner/menu' },
    { icon: <FiClipboard />, label: 'Orders', path: '/owner/orders' },
    { icon: <FiUser />, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="bottom-nav owner-nav">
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

export default OwnerBottomNav;
