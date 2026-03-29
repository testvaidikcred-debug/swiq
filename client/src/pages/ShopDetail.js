import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft, FiStar, FiClock } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useFoodPref } from '../context/FoodPrefContext';
import BottomNav from '../components/BottomNav';

const ShopDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cartItems, cartCount, cartTotal, addToCart, removeFromCart } = useCart();
  const { foodPref } = useFoodPref();
  const [shop, setShop] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const { data } = await axios.get(`/api/shops/${id}`);
        setShop(data.shop);
        setMenuItems(data.menuItems);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchShop();
  }, [id]);

  const getCartQty = (itemId) => {
    const item = cartItems.find(i => i._id === itemId);
    return item ? item.quantity : 0;
  };

  // Filter by food preference
  const filteredItems = menuItems.filter(item => {
    if (foodPref === 'veg') return item.isVeg;
    if (foodPref === 'nonveg') return !item.isVeg;
    return true;
  });

  // Group by category
  const categories = [...new Set(filteredItems.map(i => i.category))];

  if (loading) return <div className="loader" style={{ minHeight: '100vh' }}><div className="spinner" /></div>;
  if (!shop) return <div className="empty-state"><p className="empty-state-text">Shop not found</p></div>;

  return (
    <>
      <div className="shop-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft />
        </button>
        <h1 className="shop-header-name">{shop.name}</h1>
        <p className="shop-header-address">{shop.address}</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: 13 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <FiStar size={14} /> {shop.rating}
          </span>
          {shop.cuisine && <span>{shop.cuisine.join(', ')}</span>}
        </div>
      </div>

      <div className="page-content" style={{ paddingBottom: cartCount > 0 ? 140 : 80 }}>
        {categories.map(cat => (
          <div key={cat}>
            <h3 className="menu-category">{cat}</h3>
            {filteredItems.filter(i => i.category === cat).map(item => (
              <div key={item._id} className={`menu-item ${!item.isAvailable ? 'item-unavailable' : ''}`}>
                <div className="menu-item-info">
                  <div className="menu-item-name">
                    <span className={item.isVeg ? 'veg-badge' : 'non-veg-badge'} />
                    {item.name}
                  </div>
                  {item.description && <p className="menu-item-desc">{item.description}</p>}
                  <p className="menu-item-price">Rs. {item.price}</p>
                  <p className="menu-item-prep"><FiClock size={10} /> {item.prepTime} min</p>
                  {!item.isAvailable && <span className="unavailable-tag">Currently unavailable</span>}
                </div>
                <div className="menu-item-img">
                  🍽️
                  {item.isAvailable && (
                    getCartQty(item._id) > 0 ? (
                      <div className="cart-qty-controls" style={{ position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50)', padding: '2px 4px', fontSize: 12 }}>
                        <button className="cart-qty-btn" style={{ width: 24, height: 24 }} onClick={() => removeFromCart(item._id)}>−</button>
                        <span className="cart-qty-num" style={{ fontSize: 12 }}>{getCartQty(item._id)}</span>
                        <button className="cart-qty-btn" style={{ width: 24, height: 24 }} onClick={() => addToCart(item, shop)}>+</button>
                      </div>
                    ) : (
                      <button className="add-btn" onClick={() => addToCart(item, shop)}>ADD</button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">{menuItems.length === 0 ? '📋' : '🥗'}</div>
            <p className="empty-state-text">
              {menuItems.length === 0 ? 'No menu items yet' : `No ${foodPref} items available`}
            </p>
            {menuItems.length > 0 && (
              <p className="empty-state-sub">Try switching the filter to see more items</p>
            )}
          </div>
        )}
      </div>

      {cartCount > 0 && (
        <div className="cart-floating" onClick={() => navigate('/cart')}>
          <div className="cart-floating-info">
            <span>{cartCount} item{cartCount > 1 ? 's' : ''}</span>
            <span>|</span>
            <span>Rs. {cartTotal}</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 14 }}>View Cart →</span>
        </div>
      )}

      <BottomNav />
    </>
  );
};

export default ShopDetail;
