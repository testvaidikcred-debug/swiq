import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ShopSetup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', description: '', address: '', phone: '', cuisine: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        cuisine: form.cuisine.split(',').map(c => c.trim()).filter(Boolean),
      };
      await axios.post('/api/shops', payload);
      toast.success('Shop created successfully!');
      navigate('/owner');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create shop');
    }
    setLoading(false);
  };

  return (
    <>
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="navbar-icon" onClick={() => navigate('/owner')}><FiArrowLeft /></button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>Create Your Shop</span>
        </div>
      </nav>

      <div className="page-content">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 60, marginBottom: 8 }}>🏪</div>
          <p style={{ color: 'var(--text-light)', fontSize: 14 }}>Set up your shop to start selling</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Shop Name</label>
            <input className="form-input" name="name" placeholder="e.g. Mama's Kitchen"
              value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input className="form-input" name="description" placeholder="What do you serve?"
              value={form.description} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input className="form-input" name="address" placeholder="Shop location"
              value={form.address} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input className="form-input" name="phone" placeholder="+91 9876543210"
              value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Cuisines (comma separated)</label>
            <input className="form-input" name="cuisine" placeholder="Indian, Chinese, Fast Food"
              value={form.cuisine} onChange={handleChange} />
          </div>
          <button className="btn btn-primary btn-lg" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Shop'}
          </button>
        </form>
      </div>
    </>
  );
};

export default ShopSetup;
