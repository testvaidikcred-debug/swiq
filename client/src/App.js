import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ShopDetail from './pages/ShopDetail';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import OrderTracking from './pages/OrderTracking';
import Profile from './pages/Profile';

// Owner Pages
import OwnerDashboard from './pages/owner/Dashboard';
import OwnerMenu from './pages/owner/MenuManage';
import OwnerOrders from './pages/owner/OrderManage';
import OwnerShopSetup from './pages/owner/ShopSetup';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="app-container">
        <div className="loader" style={{ minHeight: '100vh' }}>
          <div className="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Toaster position="top-center" toastOptions={{
        style: { borderRadius: '12px', background: '#1A1A2E', color: '#fff', fontSize: '14px' },
      }} />
      <Routes>
        {/* Auth */}
        <Route path="/login" element={!user ? <Login /> : <Navigate to={user.role === 'owner' ? '/owner' : '/'} />} />
        <Route path="/register" element={!user ? <Register /> : <Navigate to={user.role === 'owner' ? '/owner' : '/'} />} />

        {/* User Routes */}
        <Route path="/" element={user ? (user.role === 'user' ? <Home /> : <Navigate to="/owner" />) : <Navigate to="/login" />} />
        <Route path="/shop/:id" element={user ? <ShopDetail /> : <Navigate to="/login" />} />
        <Route path="/cart" element={user ? <Cart /> : <Navigate to="/login" />} />
        <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
        <Route path="/order/:id" element={user ? <OrderTracking /> : <Navigate to="/login" />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />

        {/* Owner Routes */}
        <Route path="/owner" element={user?.role === 'owner' ? <OwnerDashboard /> : <Navigate to="/login" />} />
        <Route path="/owner/menu" element={user?.role === 'owner' ? <OwnerMenu /> : <Navigate to="/login" />} />
        <Route path="/owner/orders" element={user?.role === 'owner' ? <OwnerOrders /> : <Navigate to="/login" />} />
        <Route path="/owner/shop-setup" element={user?.role === 'owner' ? <OwnerShopSetup /> : <Navigate to="/login" />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
