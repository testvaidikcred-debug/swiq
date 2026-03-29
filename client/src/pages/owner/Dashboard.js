import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiPlus, FiPower, FiTrendingUp, FiShoppingBag, FiClock, FiUsers } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import toast from 'react-hot-toast';
import OwnerBottomNav from '../../components/OwnerBottomNav';

const Dashboard = () => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const navigate = useNavigate();
  const [shop, setShop] = useState(null);
  const [stats, setStats] = useState(null);
  const [menuCount, setMenuCount] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: shopData } = await axios.get('/api/shops/owner/my-shop');
        setShop(shopData.shop);
        setMenuCount(shopData.menuItems.length);

        const { data: statsData } = await axios.get(`/api/analytics/${shopData.shop._id}`);
        setStats(statsData);

        const { data: ordersData } = await axios.get(`/api/orders/shop/${shopData.shop._id}`);
        setRecentOrders(ordersData.slice(0, 5));
      } catch (err) {
        if (err.response?.status === 404) {
          navigate('/owner/shop-setup');
        }
      }
      setLoading(false);
    };
    fetchData();
  }, [navigate]);

  useEffect(() => {
    if (!socket || !shop) return;
    socket.emit('join_shop', shop._id);
    socket.on('new_order', (order) => {
      toast('New order received!', { icon: '🔔' });
      setRecentOrders(prev => [order, ...prev].slice(0, 5));
      setStats(prev => prev ? { ...prev, todayOrders: prev.todayOrders + 1, pendingOrders: prev.pendingOrders + 1 } : prev);
    });
    return () => socket.off('new_order');
  }, [socket, shop]);

  const toggleShop = async () => {
    try {
      const { data } = await axios.patch(`/api/shops/${shop._id}/toggle`);
      setShop(data);
      toast.success(data.isOpen ? 'Shop is now Open!' : 'Shop is now Closed');
    } catch (err) {
      toast.error('Failed to toggle shop status');
    }
  };

  if (loading) return <div className="loader" style={{ minHeight: '100vh' }}><div className="spinner" /></div>;

  if (!shop) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'var(--bg)' }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>🏪</div>
      <h2 style={{ marginBottom: 8, color: 'var(--text)' }}>Set Up Your Shop</h2>
      <p style={{ color: 'var(--text-light)', marginBottom: 24 }}>Create your shop to start receiving orders</p>
      <button className="btn btn-primary" style={{ width: 'auto' }} onClick={() => navigate('/owner/shop-setup')}>
        <FiPlus /> Create Shop
      </button>
      <OwnerBottomNav />
    </div>
  );

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Admin Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
        padding: '20px 16px 24px',
        color: 'white',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Admin Panel</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{shop.name}</div>
            <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{shop.address} · {shop.phone}</div>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            borderRadius: 12,
            padding: '6px 10px',
            fontSize: 12, fontWeight: 700,
          }}>
            {user?.name}
          </div>
        </div>

        {/* Shop Open/Close Toggle */}
        <div style={{
          background: 'rgba(255,255,255,0.12)',
          borderRadius: 14,
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FiPower size={20} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Shop Status</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                {shop.isOpen ? 'Accepting orders' : 'Not accepting orders'}
              </div>
            </div>
          </div>
          <button onClick={toggleShop} style={{
            width: 56, height: 30, borderRadius: 15,
            background: shop.isOpen ? '#22C55E' : 'rgba(255,255,255,0.2)',
            border: 'none', cursor: 'pointer',
            position: 'relative', transition: 'background 0.3s',
          }}>
            <span style={{
              width: 24, height: 24, borderRadius: '50%',
              background: 'white', position: 'absolute',
              top: 3, left: shop.isOpen ? 29 : 3,
              transition: 'left 0.3s',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }} />
          </button>
        </div>
      </div>

      <div style={{ padding: '16px' }}>
        {/* Quick Stats */}
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
            <div style={{
              background: 'var(--card)', borderRadius: 14, padding: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#E8F5E9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiTrendingUp size={16} color="#2E7D32" />
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-light)' }}>Today's Revenue</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text)' }}>Rs. {stats.todayRevenue}</div>
            </div>
            <div style={{
              background: 'var(--card)', borderRadius: 14, padding: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#E3F2FD', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiShoppingBag size={16} color="#1976D2" />
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-light)' }}>Today's Orders</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text)' }}>{stats.todayOrders}</div>
            </div>
            <div style={{
              background: 'var(--card)', borderRadius: 14, padding: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#FFF3E0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiClock size={16} color="#E65100" />
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-light)' }}>Pending</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text)' }}>{stats.pendingOrders}</div>
            </div>
            <div style={{
              background: 'var(--card)', borderRadius: 14, padding: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#F3E5F5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiUsers size={16} color="#7B1FA2" />
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-light)' }}>Menu Items</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text)' }}>{menuCount}</div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <button onClick={() => navigate('/owner/menu')} style={{
            flex: 1, padding: '14px', borderRadius: 12,
            background: 'var(--primary)', color: 'white', border: 'none',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <FiShoppingBag size={16} /> Manage Menu
          </button>
          <button onClick={() => navigate('/owner/orders')} style={{
            flex: 1, padding: '14px', borderRadius: 12,
            background: 'var(--card)', color: 'var(--text)', border: '1.5px solid var(--border)',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <FiClock size={16} /> View Orders
          </button>
        </div>

        {/* Recent Orders */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>Recent Orders</span>
          <button onClick={() => navigate('/owner/orders')} style={{
            background: 'none', border: 'none', color: 'var(--primary)',
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>View All</button>
        </div>

        {recentOrders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-light)' }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>📦</div>
            <p style={{ fontWeight: 600 }}>No orders yet</p>
            <p style={{ fontSize: 13 }}>Orders will appear here</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 80 }}>
            {recentOrders.map(order => (
              <div key={order._id} style={{
                background: 'var(--card)', borderRadius: 12, padding: '14px 16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{order.user?.name || 'Customer'}</span>
                  <span className={`order-status status-${order.status}`} style={{ fontSize: 10 }}>
                    {order.status.replace('_', ' ')}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-light)', marginBottom: 4 }}>
                  {order.items.map((item, i) => (
                    <span key={i}>{item.name} x{item.quantity}{i < order.items.length - 1 ? ', ' : ''}</span>
                  ))}
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>Rs. {order.totalAmount}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <OwnerBottomNav />
    </div>
  );
};

export default Dashboard;
