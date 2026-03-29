import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft, FiPlus, FiEdit2, FiTrash2, FiSearch, FiImage } from 'react-icons/fi';
import toast from 'react-hot-toast';
import OwnerBottomNav from '../../components/OwnerBottomNav';

const StockToggle = ({ available, onToggle }) => (
  <button onClick={onToggle} style={{
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '6px 12px', borderRadius: 20,
    background: available ? '#E8F5E9' : '#FFEBEE',
    border: `1.5px solid ${available ? '#2E7D32' : '#D32F2F'}`,
    color: available ? '#2E7D32' : '#D32F2F',
    fontSize: 12, fontWeight: 700,
    cursor: 'pointer', transition: 'all 0.2s',
  }}>
    <span style={{
      width: 8, height: 8, borderRadius: '50%',
      background: available ? '#2E7D32' : '#D32F2F',
    }} />
    {available ? 'In Stock' : 'Out of Stock'}
  </button>
);

const MenuManage = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: 'General',
    prepTime: '15', isVeg: true, image: '',
  });

  useEffect(() => { fetchMenu(); }, []);

  const fetchMenu = async () => {
    try {
      const { data } = await axios.get('/api/shops/owner/my-shop');
      setItems(data.menuItems);
    } catch (err) {
      if (err.response?.status === 404) navigate('/owner/shop-setup');
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const openAdd = () => {
    setEditItem(null);
    setForm({ name: '', description: '', price: '', category: 'General', prepTime: '15', isVeg: true, image: '' });
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({
      name: item.name,
      description: item.description || '',
      price: item.price.toString(),
      category: item.category,
      prepTime: item.prepTime.toString(),
      isVeg: item.isVeg,
      image: item.image || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price), prepTime: Number(form.prepTime) };
      if (editItem) {
        const { data } = await axios.put(`/api/menu/${editItem._id}`, payload);
        setItems(prev => prev.map(i => i._id === editItem._id ? data : i));
        toast.success('Item updated');
      } else {
        const { data } = await axios.post('/api/menu', payload);
        setItems(prev => [...prev, data]);
        toast.success('Item added');
      }
      setShowModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const toggleAvailability = async (item) => {
    try {
      const { data } = await axios.patch(`/api/menu/${item._id}/toggle`);
      setItems(prev => prev.map(i => i._id === item._id ? data : i));
      toast.success(data.isAvailable ? `${data.name} is now in stock` : `${data.name} marked out of stock`);
    } catch (err) {
      toast.error('Failed to toggle');
    }
  };

  const deleteItem = async (itemId, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await axios.delete(`/api/menu/${itemId}`);
      setItems(prev => prev.filter(i => i._id !== itemId));
      toast.success('Item deleted');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  // Inline quick edit for price/prepTime
  const quickUpdate = async (itemId, field, value) => {
    try {
      const { data } = await axios.put(`/api/menu/${itemId}`, { [field]: Number(value) });
      setItems(prev => prev.map(i => i._id === itemId ? data : i));
      toast.success('Updated!');
    } catch (err) {
      toast.error('Update failed');
    }
  };

  const categories = ['All', ...new Set(items.map(i => i.category))];
  const filtered = items
    .filter(i => filterCat === 'All' || i.category === filterCat)
    .filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  const inStockCount = items.filter(i => i.isAvailable).length;
  const outOfStockCount = items.filter(i => !i.isAvailable).length;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'var(--card)',
        padding: '14px 16px',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => navigate('/owner')} style={{
              width: 36, height: 36, borderRadius: 10, background: 'var(--bg)',
              border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--text)',
            }}><FiArrowLeft size={18} /></button>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)' }}>Menu Management</div>
              <div style={{ fontSize: 11, color: 'var(--text-light)' }}>
                {items.length} items · <span style={{ color: '#2E7D32' }}>{inStockCount} in stock</span> · <span style={{ color: '#D32F2F' }}>{outOfStockCount} out</span>
              </div>
            </div>
          </div>
          <button onClick={openAdd} style={{
            display: 'flex', alignItems: 'center', gap: 4,
            padding: '8px 14px', borderRadius: 10,
            background: 'var(--primary)', color: 'white', border: 'none',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
          }}>
            <FiPlus size={16} /> Add
          </button>
        </div>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'var(--bg)', borderRadius: 10, padding: '8px 12px',
          marginBottom: 10,
        }}>
          <FiSearch size={16} color="var(--text-light)" />
          <input
            placeholder="Search menu items..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: 'var(--text)' }}
          />
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilterCat(cat)} style={{
              padding: '6px 14px', borderRadius: 16,
              background: filterCat === cat ? 'var(--primary)' : 'var(--bg)',
              color: filterCat === cat ? 'white' : 'var(--text-light)',
              border: filterCat === cat ? 'none' : '1px solid var(--border)',
              fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
            }}>{cat}</button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div style={{ padding: '12px 16px 90px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-light)' }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>📋</div>
            <p style={{ fontWeight: 600, color: 'var(--text)' }}>No items found</p>
          </div>
        ) : (
          filtered.map(item => (
            <div key={item._id} style={{
              background: 'var(--card)',
              borderRadius: 14,
              padding: '14px',
              marginBottom: 10,
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              opacity: item.isAvailable ? 1 : 0.7,
              borderLeft: `4px solid ${item.isAvailable ? (item.isVeg ? '#2E7D32' : '#D32F2F') : '#9CA3AF'}`,
            }}>
              <div style={{ display: 'flex', gap: 12 }}>
                {/* Image */}
                <div style={{
                  width: 70, height: 70, borderRadius: 10, overflow: 'hidden',
                  flexShrink: 0, background: '#F0F0F0',
                }}>
                  {item.image ? (
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{
                      width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: item.isVeg ? '#E8F5E9' : '#FFEBEE', fontSize: 28,
                    }}>{item.isVeg ? '🥗' : '🍗'}</div>
                  )}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <span style={{
                      width: 14, height: 14, border: `1.5px solid ${item.isVeg ? '#2E7D32' : '#D32F2F'}`,
                      borderRadius: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: item.isVeg ? '#2E7D32' : '#D32F2F' }} />
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-light)', marginBottom: 6 }}>{item.category}</div>

                  {/* Inline editable price & time */}
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <span style={{ fontSize: 12, color: 'var(--text-light)' }}>Rs.</span>
                      <input
                        defaultValue={item.price}
                        onBlur={e => {
                          if (Number(e.target.value) !== item.price) quickUpdate(item._id, 'price', e.target.value);
                        }}
                        onKeyDown={e => { if (e.key === 'Enter') e.target.blur(); }}
                        style={{
                          width: 50, padding: '3px 6px', borderRadius: 6,
                          border: '1px solid var(--border)', fontSize: 14, fontWeight: 700,
                          background: 'var(--bg)', color: 'var(--text)', textAlign: 'center',
                        }}
                      />
                    </div>
                    <div style={{ width: 1, height: 18, background: 'var(--border)' }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <input
                        defaultValue={item.prepTime}
                        onBlur={e => {
                          if (Number(e.target.value) !== item.prepTime) quickUpdate(item._id, 'prepTime', e.target.value);
                        }}
                        onKeyDown={e => { if (e.key === 'Enter') e.target.blur(); }}
                        style={{
                          width: 36, padding: '3px 6px', borderRadius: 6,
                          border: '1px solid var(--border)', fontSize: 13, fontWeight: 600,
                          background: 'var(--bg)', color: 'var(--text)', textAlign: 'center',
                        }}
                      />
                      <span style={{ fontSize: 11, color: 'var(--text-light)' }}>min</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom actions row */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)',
              }}>
                <StockToggle available={item.isAvailable} onToggle={() => toggleAvailability(item)} />
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => openEdit(item)} style={{
                    width: 34, height: 34, borderRadius: 8, background: 'var(--bg)',
                    border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'var(--text)',
                  }}><FiEdit2 size={15} /></button>
                  <button onClick={() => deleteItem(item._id, item.name)} style={{
                    width: 34, height: 34, borderRadius: 8, background: '#FFEBEE',
                    border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: '#D32F2F',
                  }}><FiTrash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          zIndex: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        }} onClick={() => setShowModal(false)}>
          <div style={{
            background: 'var(--card)', borderRadius: '24px 24px 0 0',
            padding: '24px 20px 32px', width: '100%', maxWidth: 480,
            maxHeight: '90vh', overflowY: 'auto',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)' }}>
                {editItem ? 'Edit Item' : 'Add Menu Item'}
              </h3>
              <button onClick={() => setShowModal(false)} style={{
                width: 32, height: 32, borderRadius: '50%', background: 'var(--bg)',
                border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--text)',
              }}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-light)', display: 'block', marginBottom: 4 }}>Item Name *</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Chicken Biryani" />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-light)', display: 'block', marginBottom: 4 }}>Description</label>
                <input className="form-input" name="description" value={form.description} onChange={handleChange} placeholder="Short description" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-light)', display: 'block', marginBottom: 4 }}>Price (Rs.) *</label>
                  <input className="form-input" name="price" type="number" value={form.price} onChange={handleChange} required min="1" />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-light)', display: 'block', marginBottom: 4 }}>Prep Time (min)</label>
                  <input className="form-input" name="prepTime" type="number" value={form.prepTime} onChange={handleChange} min="1" />
                </div>
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-light)', display: 'block', marginBottom: 4 }}>Category</label>
                <input className="form-input" name="category" value={form.category} onChange={handleChange} placeholder="e.g. Snacks, Beverages" />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-light)', display: 'block', marginBottom: 4 }}>
                  <FiImage size={12} style={{ marginRight: 4 }} /> Image URL
                </label>
                <input className="form-input" name="image" value={form.image} onChange={handleChange} placeholder="https://images.unsplash.com/..." />
                {form.image && (
                  <div style={{ marginTop: 8, borderRadius: 8, overflow: 'hidden', height: 80 }}>
                    <img src={form.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={e => { e.target.style.display = 'none'; }} />
                  </div>
                )}
              </div>
              <div style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
                <button type="button" onClick={() => setForm({ ...form, isVeg: true })} style={{
                  flex: 1, padding: '10px', borderRadius: 10,
                  border: `2px solid ${form.isVeg ? '#2E7D32' : 'var(--border)'}`,
                  background: form.isVeg ? '#E8F5E9' : 'var(--bg)',
                  color: form.isVeg ? '#2E7D32' : 'var(--text-light)',
                  fontSize: 13, fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                }}>
                  <span style={{ width: 12, height: 12, border: '2px solid #2E7D32', borderRadius: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#2E7D32' }} />
                  </span>
                  Veg
                </button>
                <button type="button" onClick={() => setForm({ ...form, isVeg: false })} style={{
                  flex: 1, padding: '10px', borderRadius: 10,
                  border: `2px solid ${!form.isVeg ? '#D32F2F' : 'var(--border)'}`,
                  background: !form.isVeg ? '#FFEBEE' : 'var(--bg)',
                  color: !form.isVeg ? '#D32F2F' : 'var(--text-light)',
                  fontSize: 13, fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                }}>
                  <span style={{ width: 12, height: 12, border: '2px solid #D32F2F', borderRadius: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#D32F2F' }} />
                  </span>
                  Non-Veg
                </button>
              </div>
              <button type="submit" style={{
                width: '100%', padding: '14px', borderRadius: 12,
                background: 'var(--primary)', color: 'white', border: 'none',
                fontSize: 15, fontWeight: 700, cursor: 'pointer',
              }}>
                {editItem ? 'Update Item' : 'Add Item'}
              </button>
            </form>
          </div>
        </div>
      )}

      <OwnerBottomNav />
    </div>
  );
};

export default MenuManage;
