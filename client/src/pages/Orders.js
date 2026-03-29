import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { socket } = useSocket();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('/api/orders/my-orders');
        setOrders(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchOrders();
  }, []);

  useEffect(() => {
    if (!socket) return;
    socket.on('order_update', (updatedOrder) => {
      setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
      if (updatedOrder.status === 'ready') {
        toast.success('Your order is ready for pickup!');
      } else if (updatedOrder.status === 'accepted') {
        toast('Your order has been accepted!', { icon: '👍' });
      }
    });
    return () => socket.off('order_update');
  }, [socket]);

  const formatTime = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <>
      <Navbar />
      <div className="page-content">
        <h2 className="section-title" style={{ marginBottom: 16 }}>Your Orders</h2>

        {loading ? (
          <div className="loader"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <p className="empty-state-text">No orders yet</p>
            <p className="empty-state-sub">Place your first order to see it here</p>
          </div>
        ) : (
          orders.map(order => (
            <div key={order._id} className="order-card" onClick={() => navigate(`/order/${order._id}`)}>
              <div className="order-card-header">
                <span className="order-card-shop">{order.shop?.name || 'Shop'}</span>
                <span className={`order-status status-${order.status}`}>
                  {order.status.replace('_', ' ')}
                </span>
              </div>
              <div className="order-items-list">
                {order.items.map((item, i) => (
                  <span key={i}>{item.name} x{item.quantity}{i < order.items.length - 1 ? ', ' : ''}</span>
                ))}
              </div>
              <div className="order-card-footer">
                <span className="order-total">Rs. {order.totalAmount}</span>
                <span className="order-time">{formatTime(order.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
      <BottomNav />
    </>
  );
};

export default Orders;
