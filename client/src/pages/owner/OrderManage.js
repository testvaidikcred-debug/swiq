import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft } from 'react-icons/fi';
import { useSocket } from '../../context/SocketContext';
import toast from 'react-hot-toast';
import OwnerBottomNav from '../../components/OwnerBottomNav';

const statusFlow = {
  pending: { next: 'accepted', label: 'Accept', color: 'btn-success' },
  accepted: { next: 'preparing', label: 'Start Preparing', color: 'btn-warning' },
  preparing: { next: 'ready', label: 'Mark Ready', color: 'btn-primary' },
};

const OrderManage = () => {
  const navigate = useNavigate();
  const { socket } = useSocket();
  const [orders, setOrders] = useState([]);
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('active');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: shopData } = await axios.get('/api/shops/owner/my-shop');
        setShop(shopData.shop);
        const { data: ordersData } = await axios.get(`/api/orders/shop/${shopData.shop._id}`);
        setOrders(ordersData);
      } catch (err) {
        if (err.response?.status === 404) navigate('/owner/shop-setup');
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
      setOrders(prev => [order, ...prev]);
    });
    return () => socket.off('new_order');
  }, [socket, shop]);

  const updateStatus = async (orderId, status) => {
    try {
      const { data } = await axios.patch(`/api/orders/${orderId}/status`, { status });
      setOrders(prev => prev.map(o => o._id === orderId ? data : o));
      toast.success(`Order ${status}`);
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  const activeStatuses = ['pending', 'accepted', 'preparing'];
  const filtered = filter === 'active'
    ? orders.filter(o => activeStatuses.includes(o.status))
    : orders.filter(o => !activeStatuses.includes(o.status));

  const formatTime = (date) =>
    new Date(date).toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' });

  return (
    <>
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="navbar-icon" onClick={() => navigate('/owner')}><FiArrowLeft /></button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>Orders</span>
        </div>
      </nav>

      <div className="page-content">
        <div className="tabs">
          <button className={`tab ${filter === 'active' ? 'active' : ''}`} onClick={() => setFilter('active')}>
            Active ({orders.filter(o => activeStatuses.includes(o.status)).length})
          </button>
          <button className={`tab ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>
            Completed
          </button>
        </div>

        {loading ? (
          <div className="loader"><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state" style={{ padding: 30 }}>
            <p className="empty-state-text">No {filter} orders</p>
          </div>
        ) : (
          filtered.map(order => (
            <div key={order._id} className="owner-order-card">
              <div className="owner-order-header">
                <div>
                  <span className="owner-order-user">{order.user?.name || 'Customer'}</span>
                  {order.user?.phone && (
                    <span style={{ fontSize: 12, color: 'var(--text-light)', marginLeft: 8 }}>{order.user.phone}</span>
                  )}
                </div>
                <span className={`order-status status-${order.status}`}>
                  {order.status.replace('_', ' ')}
                </span>
              </div>
              <div className="owner-order-items">
                {order.items.map((item, i) => (
                  <div key={i}>{item.name} x{item.quantity} — Rs. {item.price * item.quantity}</div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                <div>
                  <div style={{ fontWeight: 700 }}>Rs. {order.totalAmount}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-light)' }}>{formatTime(order.createdAt)}</div>
                </div>
                {statusFlow[order.status] && (
                  <button
                    className={`btn btn-sm ${statusFlow[order.status].color}`}
                    onClick={() => updateStatus(order._id, statusFlow[order.status].next)}
                  >
                    {statusFlow[order.status].label}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
      <OwnerBottomNav />
    </>
  );
};

export default OrderManage;
