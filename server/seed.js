// Seed script to populate sample data
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Shop = require('./models/Shop');
const MenuItem = require('./models/MenuItem');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await Shop.deleteMany({});
  await MenuItem.deleteMany({});

  // Create owner
  const owner = await User.create({
    name: 'Raj Kumar',
    email: 'owner@swiq.com',
    password: 'password123',
    phone: '+91 9876543210',
    role: 'owner',
  });

  // Create user
  await User.create({
    name: 'Vaidik',
    email: 'user@swiq.com',
    password: 'password123',
    phone: '+91 9123456789',
    role: 'user',
  });

  // Create shop
  const shop = await Shop.create({
    name: 'Raj\'s Kitchen',
    description: 'Authentic North Indian food',
    address: 'Block A, College Campus',
    phone: '+91 9876543210',
    owner: owner._id,
    isOpen: true,
    rating: 4.3,
    cuisine: ['North Indian', 'Chinese', 'Fast Food'],
  });

  // Create second owner + shop
  const owner2 = await User.create({
    name: 'Priya Sharma',
    email: 'owner2@swiq.com',
    password: 'password123',
    phone: '+91 9988776655',
    role: 'owner',
  });

  const shop2 = await Shop.create({
    name: 'Priya\'s Cafe',
    description: 'Fresh snacks and beverages',
    address: 'Near Library, Campus Road',
    phone: '+91 9988776655',
    owner: owner2._id,
    isOpen: true,
    rating: 4.5,
    cuisine: ['Snacks', 'Beverages', 'Bakery'],
  });

  // Menu items for Raj's Kitchen
  const rajItems = [
    { name: 'Butter Chicken', description: 'Creamy tomato-based curry', price: 180, category: 'Main Course', prepTime: 20, isVeg: false },
    { name: 'Dal Makhani', description: 'Slow-cooked black lentils', price: 140, category: 'Main Course', prepTime: 15, isVeg: true },
    { name: 'Paneer Tikka', description: 'Grilled cottage cheese with spices', price: 160, category: 'Starters', prepTime: 12, isVeg: true },
    { name: 'Chicken Biryani', description: 'Fragrant rice with tender chicken', price: 200, category: 'Main Course', prepTime: 25, isVeg: false },
    { name: 'Veg Fried Rice', description: 'Wok-tossed rice with vegetables', price: 120, category: 'Chinese', prepTime: 10, isVeg: true },
    { name: 'Naan', description: 'Freshly baked in tandoor', price: 30, category: 'Breads', prepTime: 5, isVeg: true },
    { name: 'Gulab Jamun', description: 'Sweet milk dumplings', price: 60, category: 'Desserts', prepTime: 5, isVeg: true },
    { name: 'Masala Chai', description: 'Spiced Indian tea', price: 20, category: 'Beverages', prepTime: 5, isVeg: true },
  ];

  // Menu items for Priya's Cafe
  const priyaItems = [
    { name: 'Samosa', description: 'Crispy potato-filled pastry', price: 25, category: 'Snacks', prepTime: 5, isVeg: true },
    { name: 'Cold Coffee', description: 'Chilled coffee with ice cream', price: 80, category: 'Beverages', prepTime: 5, isVeg: true },
    { name: 'Veg Sandwich', description: 'Grilled with fresh veggies', price: 60, category: 'Snacks', prepTime: 8, isVeg: true },
    { name: 'Chocolate Brownie', description: 'Rich and fudgy', price: 90, category: 'Bakery', prepTime: 3, isVeg: true },
    { name: 'Chicken Puff', description: 'Flaky pastry with chicken filling', price: 45, category: 'Snacks', prepTime: 5, isVeg: false },
    { name: 'Fresh Juice', description: 'Seasonal fruit juice', price: 50, category: 'Beverages', prepTime: 5, isVeg: true },
  ];

  await MenuItem.insertMany(rajItems.map(i => ({ ...i, shop: shop._id })));
  await MenuItem.insertMany(priyaItems.map(i => ({ ...i, shop: shop2._id })));

  console.log('Seed data created!');
  console.log('');
  console.log('Test Accounts:');
  console.log('  Customer:   user@swiq.com / password123');
  console.log('  Owner 1:    owner@swiq.com / password123');
  console.log('  Owner 2:    owner2@swiq.com / password123');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
