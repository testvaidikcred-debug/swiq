import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiClock, FiSearch } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useFoodPref } from '../context/FoodPrefContext';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import FoodImage from '../components/FoodImage';

const bannerThemes = {
  all: {
    bg: 'linear-gradient(135deg, #FFF1D0 0%, #FFD98E 50%, #FFBF5E 100%)',
    circle1: 'rgba(255,191,94,0.4)',
    circle2: 'rgba(255,191,94,0.3)',
    circle3: 'rgba(255,220,150,0.5)',
    btn: '#E23744',
    btnShadow: 'rgba(226,55,68,0.3)',
    bag: '#2E7D32',
    searchIcon: '#E23744',
  },
  veg: {
    bg: 'linear-gradient(135deg, #E8F5E9 0%, #A5D6A7 50%, #66BB6A 100%)',
    circle1: 'rgba(102,187,106,0.3)',
    circle2: 'rgba(129,199,132,0.25)',
    circle3: 'rgba(200,230,201,0.4)',
    btn: '#2E7D32',
    btnShadow: 'rgba(46,125,50,0.3)',
    bag: '#2E7D32',
    searchIcon: '#2E7D32',
  },
  nonveg: {
    bg: 'linear-gradient(135deg, #FFEBEE 0%, #EF9A9A 50%, #EF5350 100%)',
    circle1: 'rgba(239,83,80,0.3)',
    circle2: 'rgba(229,115,115,0.25)',
    circle3: 'rgba(255,205,210,0.4)',
    btn: '#D32F2F',
    btnShadow: 'rgba(211,47,47,0.3)',
    bag: '#D32F2F',
    searchIcon: '#D32F2F',
  },
};

const HeroBanner = ({ search, setSearch, foodPref }) => {
  const t = bannerThemes[foodPref] || bannerThemes.all;
  return (
  <div style={{
    background: t.bg,
    borderRadius: 20,
    padding: '22px 20px 22px',
    margin: '12px 0 18px',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 210,
  }}>
    {/* Decorative shapes */}
    <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: t.circle1, top: -60, right: -40 }} />
    <div style={{ position: 'absolute', width: 100, height: 100, borderRadius: '50%', background: t.circle2, bottom: 40, right: 80 }} />
    <div style={{ position: 'absolute', width: 60, height: 60, borderRadius: '50%', background: t.circle3, top: 10, right: 120 }} />

    {/* Leaf decorations */}
    <div style={{ position: 'absolute', top: 8, left: 12, fontSize: 22, opacity: 0.5, transform: 'rotate(-20deg)' }}>🌿</div>
    <div style={{ position: 'absolute', top: 5, right: 80, fontSize: 16, opacity: 0.4, transform: 'rotate(30deg)' }}>🍃</div>

    <div style={{ position: 'relative', zIndex: 1 }}>
      <h2 style={{
        fontSize: 24,
        fontWeight: 900,
        color: '#1A1A1A',
        lineHeight: 1.2,
        marginBottom: 6,
        textShadow: '0 1px 2px rgba(0,0,0,0.08)',
      }}>
        Your Cravings,<br />Delivered Fresh
      </h2>
      <p style={{ fontSize: 12, color: '#3E3E3E', marginBottom: 14, textShadow: '0 1px 1px rgba(0,0,0,0.05)' }}>
        Pre-order & skip the wait!
      </p>
      <button
        onClick={() => document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' })}
        style={{
          background: t.btn,
          color: 'white',
          border: 'none',
          borderRadius: 24,
          padding: '10px 24px',
          fontSize: 14,
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: `0 4px 12px ${t.btnShadow}`,
        }}
      >
        Order Now
      </button>
    </div>

    {/* Delivery illustration */}
    <div style={{
      position: 'absolute',
      right: 0,
      bottom: 44,
      width: 170,
      height: 130,
    }}>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 3, background: 'rgba(0,0,0,0.06)', borderRadius: 2,
        }} />
        <div style={{
          position: 'absolute', bottom: 4, right: 16,
          fontSize: 72, lineHeight: 1,
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.12))',
        }}>🛵</div>
        <div style={{
          position: 'absolute', bottom: 62, right: 20,
          width: 30, height: 30, background: t.bag, borderRadius: 6,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
        }}>🍴</div>
        <div style={{
          position: 'absolute', bottom: 54, right: 46,
          fontSize: 40, lineHeight: 1,
        }}>👨‍🍳</div>
      </div>
    </div>

    {/* Search bar embedded at bottom */}
    <div style={{
      position: 'relative',
      zIndex: 2,
      marginTop: 18,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: 'rgba(255,255,255,0.95)',
      borderRadius: 12,
      padding: '11px 14px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
    }}>
      <FiSearch size={18} color={t.searchIcon} />
      <input
        placeholder='Search for "Biryani", "Momos"...'
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          flex: 1, border: 'none', outline: 'none', background: 'transparent',
          fontSize: 14, color: 'var(--text)',
        }}
      />
    </div>
  </div>
  );
};

const CategoryPill = ({ label, active, onClick }) => (
  <button onClick={onClick} style={{
    padding: '8px 18px',
    borderRadius: 20,
    border: active ? '1.5px solid var(--primary)' : '1px solid #E8E8E8',
    background: active ? 'var(--primary)' : 'white',
    color: active ? 'white' : '#1C1C1C',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s',
  }}>
    {label}
  </button>
);

const Home = () => {
  const [shop, setShop] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const { user } = useAuth();
  const { cartItems, cartCount, cartTotal, addToCart, removeFromCart } = useCart();
  const { foodPref } = useFoodPref();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const { data: shops } = await axios.get('/api/shops');
        if (shops.length > 0) {
          const { data } = await axios.get(`/api/shops/${shops[0]._id}`);
          setShop(data.shop);
          setMenuItems(data.menuItems);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchMenu();
  }, []);

  const getCartQty = (itemId) => {
    const item = cartItems.find(i => i._id === itemId);
    return item ? item.quantity : 0;
  };

  // Filter by food preference
  const prefFiltered = menuItems.filter(item => {
    if (foodPref === 'veg') return item.isVeg;
    if (foodPref === 'nonveg') return !item.isVeg;
    return true;
  });

  // Filter by search
  const searchFiltered = prefFiltered.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  // Categories
  const allCategories = ['All', ...new Set(searchFiltered.map(i => i.category))];
  const filtered = activeCategory === 'All'
    ? searchFiltered
    : searchFiltered.filter(i => i.category === activeCategory);

  const displayCategories = activeCategory === 'All'
    ? [...new Set(filtered.map(i => i.category))]
    : [activeCategory];

  return (
    <div style={{ background: 'var(--bg, #FFFBF0)', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ padding: '0 16px', paddingBottom: cartCount > 0 ? 140 : 80 }}>
        <HeroBanner search={search} setSearch={setSearch} foodPref={foodPref} />

        {/* Category pills */}
        <div id="menu-section" style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          paddingBottom: 14,
          marginBottom: 4,
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          {allCategories.map(cat => (
            <CategoryPill
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
            <div className="spinner" />
          </div>
        ) : (
          <>
            {displayCategories.map(cat => (
              <div key={cat}>
                <h3 style={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: 'var(--text)',
                  padding: '14px 0 10px',
                  borderBottom: '1px solid var(--border)',
                  marginBottom: 2,
                }}>
                  {cat}
                </h3>
                {filtered.filter(i => i.category === cat).map(item => (
                  <div key={item._id} style={{
                    display: 'flex',
                    gap: 14,
                    padding: '14px 0',
                    borderBottom: '1px solid var(--border)',
                    opacity: item.isAvailable ? 1 : 0.4,
                    pointerEvents: item.isAvailable ? 'auto' : 'none',
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                        <span style={{
                          width: 16, height: 16,
                          border: `1.5px solid ${item.isVeg ? '#2E7D32' : '#D32F2F'}`,
                          borderRadius: 3,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}>
                          <span style={{
                            width: 8, height: 8,
                            borderRadius: '50%',
                            background: item.isVeg ? '#2E7D32' : '#D32F2F',
                          }} />
                        </span>
                        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{item.name}</span>
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                        Rs. {item.price}
                      </div>
                      {item.description && (
                        <p style={{ fontSize: 12, color: 'var(--text-light)', lineHeight: 1.4, marginBottom: 4 }}>{item.description}</p>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text-light)' }}>
                        <FiClock size={10} /> {item.prepTime} min
                      </div>
                      {!item.isAvailable && (
                        <span style={{ fontSize: 11, color: '#D32F2F', fontWeight: 600 }}>Currently unavailable</span>
                      )}
                    </div>

                    {/* Item image + add button */}
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      <FoodImage name={item.name} image={item.image} isVeg={item.isVeg} size={110} />
                      {item.isAvailable && (
                        getCartQty(item._id) > 0 ? (
                          <div style={{
                            position: 'absolute',
                            bottom: -10,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            background: 'var(--primary)',
                            borderRadius: 8,
                            padding: '4px 6px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                          }}>
                            <button onClick={() => removeFromCart(item._id)} style={{
                              width: 24, height: 24, borderRadius: 4,
                              background: 'rgba(255,255,255,0.25)', border: 'none',
                              color: 'white', fontSize: 16, fontWeight: 700,
                              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>−</button>
                            <span style={{ color: 'white', fontWeight: 800, fontSize: 14, minWidth: 16, textAlign: 'center' }}>
                              {getCartQty(item._id)}
                            </span>
                            <button onClick={() => addToCart(item, shop)} style={{
                              width: 24, height: 24, borderRadius: 4,
                              background: 'rgba(255,255,255,0.25)', border: 'none',
                              color: 'white', fontSize: 16, fontWeight: 700,
                              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>+</button>
                          </div>
                        ) : (
                          <button onClick={() => addToCart(item, shop)} style={{
                            position: 'absolute',
                            bottom: -10,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: 'white',
                            color: 'var(--primary)',
                            border: '1px solid var(--primary)',
                            borderRadius: 8,
                            padding: '5px 24px',
                            fontSize: 14,
                            fontWeight: 800,
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            whiteSpace: 'nowrap',
                          }}>
                            ADD
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--text-light)' }}>
                <div style={{ fontSize: 50, marginBottom: 12 }}>🍽️</div>
                <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                  No items found
                </p>
                <p style={{ fontSize: 13 }}>Try switching the filter or category</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Floating cart */}
      {cartCount > 0 && (
        <div onClick={() => navigate('/cart')} style={{
          position: 'fixed',
          bottom: 70,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 32px)',
          maxWidth: 448,
          background: 'var(--primary)',
          color: 'white',
          borderRadius: 14,
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
          zIndex: 90,
          cursor: 'pointer',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
            <span>{cartCount} item{cartCount > 1 ? 's' : ''}</span>
            <span style={{ opacity: 0.6 }}>|</span>
            <span>Rs. {cartTotal}</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 14 }}>View Cart →</span>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default Home;
