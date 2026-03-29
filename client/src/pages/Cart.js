import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import BottomNav from '../components/BottomNav';

// JSB Foods UPI ID — change this to the real one
const MERCHANT_UPI_ID = '7309860353@ybl';
const MERCHANT_NAME = 'JSB Foods';

const Cart = () => {
  const { cartItems, cartShop, cartTotal, addToCart, removeFromCart, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [placing, setPlacing] = useState(false);
  const [showUPIApps, setShowUPIApps] = useState(false);
  const navigate = useNavigate();

  const grandTotal = cartTotal + Math.round(cartTotal * 0.05);

  const upiParams = `pa=${MERCHANT_UPI_ID}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${grandTotal}&cu=INR&tn=${encodeURIComponent(`Swiq Order Rs.${grandTotal}`)}`;

  const upiApps = [
    { name: 'Google Pay', color: '#4285F4', bg: '#E8F0FE', scheme: `tez://upi/pay?${upiParams}` },
    { name: 'PhonePe', color: '#5F259F', bg: '#F3E5F5', scheme: `phonepe://pay?${upiParams}` },
    { name: 'Paytm', color: '#00BAF2', bg: '#E0F7FA', scheme: `paytmmp://pay?${upiParams}` },
    { name: 'BHIM UPI', color: '#00695C', bg: '#E0F2F1', scheme: `upi://pay?${upiParams}` },
  ];

  const placeOrder = async () => {
    setPlacing(true);
    try {
      const orderData = {
        shop: cartShop._id,
        items: cartItems.map(item => ({
          menuItem: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        totalAmount: grandTotal,
        paymentMethod,
      };
      const { data } = await axios.post('/api/orders', orderData);
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/order/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    }
    setPlacing(false);
  };

  const handleUPIClick = (scheme) => {
    // Open UPI app
    window.location.href = scheme;
    // Place order after a short delay (app will open in foreground)
    setTimeout(() => {
      placeOrder();
    }, 1500);
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;
    if (paymentMethod === 'cash') {
      placeOrder();
    } else {
      setShowUPIApps(true);
    }
  };

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'var(--card)', padding: '14px 16px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={() => navigate(-1)} style={{
          width: 36, height: 36, borderRadius: 10, background: 'var(--bg)',
          border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'var(--text)',
        }}><FiArrowLeft size={18} /></button>
        <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)' }}>Your Cart</span>
      </nav>

      <div style={{ padding: '0 16px 100px', background: 'var(--bg)', minHeight: '100vh' }}>
        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-light)' }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>🛒</div>
            <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Your cart is empty</p>
            <p style={{ fontSize: 13, marginBottom: 20 }}>Browse the menu and add items</p>
            <button onClick={() => navigate('/')} style={{
              padding: '12px 24px', borderRadius: 12,
              background: 'var(--primary)', color: 'white', border: 'none',
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>Browse Menu</button>
          </div>
        ) : (
          <>
            {cartShop && (
              <div style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: 'var(--text-light)' }}>Ordering from</span>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>{cartShop.name}</h3>
              </div>
            )}

            {cartItems.map(item => (
              <div key={item._id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 0', borderBottom: '1px solid var(--border)',
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span style={{
                      width: 14, height: 14, border: `1.5px solid ${item.isVeg ? '#2E7D32' : '#D32F2F'}`,
                      borderRadius: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: item.isVeg ? '#2E7D32' : '#D32F2F' }} />
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{item.name}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-light)' }}>Rs. {item.price * item.quantity}</div>
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--primary)', borderRadius: 8, padding: '4px 6px',
                }}>
                  <button onClick={() => removeFromCart(item._id)} style={{
                    width: 26, height: 26, borderRadius: 5, background: 'rgba(255,255,255,0.2)',
                    border: 'none', color: 'white', fontSize: 16, fontWeight: 700, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>−</button>
                  <span style={{ color: 'white', fontWeight: 800, fontSize: 14, minWidth: 18, textAlign: 'center' }}>{item.quantity}</span>
                  <button onClick={() => addToCart(item, cartShop)} style={{
                    width: 26, height: 26, borderRadius: 5, background: 'rgba(255,255,255,0.2)',
                    border: 'none', color: 'white', fontSize: 16, fontWeight: 700, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>+</button>
                </div>
              </div>
            ))}

            {/* Bill Summary */}
            <div style={{
              background: 'var(--card)', borderRadius: 14, padding: 16,
              marginTop: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>Bill Details</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', color: 'var(--text-light)' }}>
                <span>Subtotal</span><span>Rs. {cartTotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', color: 'var(--text-light)' }}>
                <span>GST (5%)</span><span>Rs. {Math.round(cartTotal * 0.05)}</span>
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800,
                padding: '10px 0 0', marginTop: 8, borderTop: '1.5px solid var(--border)', color: 'var(--text)',
              }}>
                <span>To Pay</span><span>Rs. {grandTotal}</span>
              </div>
            </div>

            {/* Payment Method */}
            <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', margin: '18px 0 10px' }}>Payment Method</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button onClick={() => { setPaymentMethod('upi'); setShowUPIApps(false); }} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 16px', borderRadius: 12,
                background: 'var(--card)',
                border: paymentMethod === 'upi' ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                cursor: 'pointer',
              }}>
                <span style={{ fontSize: 24 }}>📱</span>
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>UPI</span>
                    <span style={{ fontSize: 9, fontWeight: 800, color: '#2E7D32', background: '#E8F5E9', padding: '2px 6px', borderRadius: 4 }}>RECOMMENDED</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-light)' }}>GPay, PhonePe, Paytm, BHIM</div>
                </div>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  border: paymentMethod === 'upi' ? 'none' : '2px solid var(--border)',
                  background: paymentMethod === 'upi' ? 'var(--primary)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {paymentMethod === 'upi' && <FiCheck size={12} color="white" />}
                </div>
              </button>

              <button onClick={() => { setPaymentMethod('cash'); setShowUPIApps(false); }} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 16px', borderRadius: 12,
                background: 'var(--card)',
                border: paymentMethod === 'cash' ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                cursor: 'pointer',
              }}>
                <span style={{ fontSize: 24 }}>💵</span>
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>Pay at Counter</div>
                  <div style={{ fontSize: 11, color: 'var(--text-light)' }}>Cash on pickup</div>
                </div>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  border: paymentMethod === 'cash' ? 'none' : '2px solid var(--border)',
                  background: paymentMethod === 'cash' ? 'var(--primary)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {paymentMethod === 'cash' && <FiCheck size={12} color="white" />}
                </div>
              </button>
            </div>

            {/* UPI App Selection - shows after tapping Pay */}
            {showUPIApps && (
              <div style={{ marginTop: 16 }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>
                  Choose app to pay Rs. {grandTotal}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {upiApps.map(app => (
                    <button key={app.name} onClick={() => handleUPIClick(app.scheme)} disabled={placing} style={{
                      display: 'flex', alignItems: 'center', gap: 14,
                      padding: '16px', borderRadius: 14,
                      background: app.bg, border: `2px solid ${app.color}30`,
                      cursor: 'pointer', width: '100%',
                      opacity: placing ? 0.6 : 1,
                    }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      }}>
                        <span style={{ fontSize: 20, fontWeight: 900, color: app.color }}>
                          {app.name.charAt(0)}
                        </span>
                      </div>
                      <div style={{ flex: 1, textAlign: 'left' }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: app.color }}>
                          {app.name}
                        </div>
                        <div style={{ fontSize: 11, color: '#6B7280' }}>
                          Tap to pay Rs. {grandTotal}
                        </div>
                      </div>
                      <div style={{
                        padding: '8px 16px', borderRadius: 8,
                        background: app.color, color: 'white',
                        fontSize: 13, fontWeight: 700,
                      }}>
                        Pay
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Place Order / Pay Button */}
            {!showUPIApps && (
              <button onClick={handlePlaceOrder} disabled={placing} style={{
                width: '100%', padding: '16px', borderRadius: 14, marginTop: 16,
                background: 'var(--primary)', color: 'white', border: 'none',
                fontSize: 16, fontWeight: 800, cursor: 'pointer',
                opacity: placing ? 0.6 : 1,
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              }}>
                {placing ? 'Processing...' : paymentMethod === 'upi'
                  ? `Pay Rs. ${grandTotal} via UPI`
                  : `Place Order • Rs. ${grandTotal}`
                }
              </button>
            )}
          </>
        )}
      </div>

      <BottomNav />
    </>
  );
};

export default Cart;
