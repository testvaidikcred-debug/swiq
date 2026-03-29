import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft, FiCheck, FiClock, FiPackage, FiCheckCircle } from 'react-icons/fi';
import { useSocket } from '../context/SocketContext';
import toast from 'react-hot-toast';

const steps = [
  { key: 'pending', label: 'Order Placed', sub: 'Waiting for shop to accept', icon: <FiClock /> },
  { key: 'accepted', label: 'Accepted', sub: 'Shop has accepted your order', icon: <FiCheck /> },
  { key: 'preparing', label: 'Preparing', sub: 'Your food is being prepared', icon: <FiPackage /> },
  { key: 'ready', label: 'Ready for Pickup', sub: 'Head to the shop to collect', icon: <FiCheckCircle /> },
];

const OrderTracking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { socket } = useSocket();

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(`/api/orders/${id}`);
        setOrder(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchOrder();
  }, [id]);

  useEffect(() => {
    if (!socket) return;
    socket.on('order_update', (updated) => {
      if (updated._id === id) {
        setOrder(updated);
        if (updated.status === 'ready') {
          toast.success('Your order is ready for pickup!');
        }
      }
    });
    return () => socket.off('order_update');
  }, [socket, id]);

  const getStepState = (stepKey) => {
    if (!order) return '';
    const statusOrder = ['pending', 'accepted', 'preparing', 'ready'];
    const currentIdx = statusOrder.indexOf(order.status);
    const stepIdx = statusOrder.indexOf(stepKey);
    if (stepIdx < currentIdx) return 'active';
    if (stepIdx === currentIdx) return 'current';
    return '';
  };

  if (loading) return <div className="loader" style={{ minHeight: '100vh' }}><div className="spinner" /></div>;
  if (!order) return <div className="empty-state"><p className="empty-state-text">Order not found</p></div>;

  return (
    <>
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="navbar-icon" onClick={() => navigate('/orders')}><FiArrowLeft /></button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>Order Tracking</span>
        </div>
      </nav>

      <div className="page-content">
        <div className="order-card" style={{ marginBottom: 20 }}>
          <div className="order-card-header">
            <span className="order-card-shop">{order.shop?.name}</span>
            <span className={`order-status status-${order.status}`}>
              {order.status.replace('_', ' ')}
            </span>
          </div>
          <div className="order-items-list">
            {order.items.map((item, i) => (
              <div key={i} style={{ padding: '2px 0' }}>{item.name} x{item.quantity} — Rs. {item.price * item.quantity}</div>
            ))}
          </div>
          <div className="order-card-footer">
            <span className="order-total">Rs. {order.totalAmount}</span>
          </div>
        </div>

        {order.status !== 'cancelled' && order.status !== 'picked_up' && (
          <>
            <h3 className="section-title">Live Status</h3>
            <div className="tracking-steps">
              {steps.map((step) => (
                <div key={step.key} className={`tracking-step ${getStepState(step.key)}`}>
                  <div className="tracking-dot">{step.icon}</div>
                  <div>
                    <div className="tracking-text">{step.label}</div>
                    <div className="tracking-sub">{step.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {order.status === 'ready' && (
          <div style={{
            background: 'linear-gradient(135deg, #22C55E, #16A34A)',
            color: 'white',
            borderRadius: 'var(--radius)',
            padding: 20,
            textAlign: 'center',
            marginTop: 12,
          }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>✅</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Your order is ready!</h3>
            <p style={{ fontSize: 13, opacity: 0.9 }}>Head to {order.shop?.name} to pick up your food</p>
            {order.shop?.address && <p style={{ fontSize: 12, marginTop: 8, opacity: 0.8 }}>{order.shop.address}</p>}
          </div>
        )}

        {order.estimatedPickupTime && order.status !== 'ready' && order.status !== 'picked_up' && (
          <div style={{
            background: 'var(--card)',
            borderRadius: 'var(--radius)',
            padding: 16,
            marginTop: 16,
            textAlign: 'center',
            boxShadow: 'var(--shadow)',
          }}>
            <p style={{ fontSize: 13, color: 'var(--text-light)' }}>Estimated pickup time</p>
            <p style={{ fontSize: 20, fontWeight: 700, color: 'var(--primary)' }}>
              {new Date(order.estimatedPickupTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default OrderTracking;
