import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { SocketProvider } from './context/SocketContext';
import { FoodPrefProvider } from './context/FoodPrefContext';
import './styles/index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <AuthProvider>
      <SocketProvider>
        <CartProvider>
          <FoodPrefProvider>
            <App />
          </FoodPrefProvider>
        </CartProvider>
      </SocketProvider>
    </AuthProvider>
  </BrowserRouter>
);
