const express = require('express');
const User = require('../models/User');
const Shop = require('../models/Shop');
const MenuItem = require('../models/MenuItem');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    await User.deleteMany({});
    await Shop.deleteMany({});
    await MenuItem.deleteMany({});

    const owner = await User.create({
      name: 'JSB Foods',
      email: 'jsb@swiq.com',
      password: 'jsb2021',
      phone: '+91 7309860353',
      role: 'owner',
    });

    await User.create({
      name: 'Vaidik',
      email: 'user@swiq.com',
      password: 'password123',
      phone: '+91 9123456789',
      role: 'user',
    });

    const shop = await Shop.create({
      name: 'JSB Foods',
      description: 'JSB Food Services - Est 2021',
      address: 'College Campus',
      phone: '+91 7309860353',
      owner: owner._id,
      isOpen: true,
      rating: 4.3,
      cuisine: ['Indian', 'Chinese', 'Snacks', 'Beverages'],
    });

    const menuItems = [
      // Thali
      { name: 'Thali', description: 'Complete meal thali', price: 80, category: 'Thali', prepTime: 15, isVeg: true, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&h=270&fit=crop' },

      // Indian Street Food
      { name: 'Pav Bhaji', description: 'Spiced mashed veggies with buttered pav', price: 79, category: 'Indian Street Food', prepTime: 12, isVeg: true, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=270&fit=crop' },
      { name: 'Veg Sandwich', description: 'Grilled sandwich with fresh veggies', price: 59, category: 'Indian Street Food', prepTime: 8, isVeg: true, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=270&fit=crop' },
      { name: 'Paneer Sandwich', description: 'Grilled sandwich with paneer filling', price: 69, category: 'Indian Street Food', prepTime: 8, isVeg: true, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&h=270&fit=crop' },

      // Beverages
      { name: 'Tea', description: 'Hot Indian chai', price: 20, category: 'Beverages', prepTime: 5, isVeg: true, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=270&fit=crop' },
      { name: 'Coffee', description: 'Hot coffee', price: 30, category: 'Beverages', prepTime: 5, isVeg: true, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=270&fit=crop' },
      { name: 'Cold Coffee', description: 'Chilled coffee with ice', price: 59, category: 'Beverages', prepTime: 5, isVeg: true, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=270&fit=crop' },
      { name: 'Lemon Water', description: 'Fresh lemon water', price: 49, category: 'Beverages', prepTime: 3, isVeg: true, image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=300&h=270&fit=crop' },
      { name: 'Shakes', description: 'Thick milkshake', price: 69, category: 'Beverages', prepTime: 5, isVeg: true, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=270&fit=crop' },

      // Soup
      { name: 'Veg Soup', description: 'Hot vegetable soup', price: 39, category: 'Soup', prepTime: 10, isVeg: true, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=270&fit=crop' },
      { name: 'Egg Soup', description: 'Egg drop soup', price: 49, category: 'Soup', prepTime: 10, isVeg: false, image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=300&h=270&fit=crop' },
      { name: 'Chicken Soup', description: 'Hot chicken soup', price: 59, category: 'Soup', prepTime: 10, isVeg: false, image: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=300&h=270&fit=crop' },

      // Snacks & Quick Bite
      { name: 'Samosa', description: 'Crispy potato-filled pastry', price: 15, category: 'Snacks & Quick Bite', prepTime: 5, isVeg: true, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=270&fit=crop' },
      { name: 'Bread Pakoda', description: 'Fried bread with potato stuffing', price: 20, category: 'Snacks & Quick Bite', prepTime: 5, isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=270&fit=crop' },
      { name: 'Kachori', description: 'Deep-fried spiced snack', price: 20, category: 'Snacks & Quick Bite', prepTime: 5, isVeg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=270&fit=crop' },
      { name: 'Maggi', description: 'Classic Maggi noodles', price: 49, category: 'Snacks & Quick Bite', prepTime: 8, isVeg: true, image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=270&fit=crop' },
      { name: 'Noodles', description: 'Stir-fried noodles', price: 59, category: 'Snacks & Quick Bite', prepTime: 10, isVeg: true, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=270&fit=crop' },
      { name: 'Momos', description: 'Steamed dumplings', price: 59, category: 'Snacks & Quick Bite', prepTime: 10, isVeg: true, image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=300&h=270&fit=crop' },

      // Pasta & Rice
      { name: 'Pasta (Red/White)', description: 'Pasta in red or white sauce', price: 89, category: 'Pasta & Rice', prepTime: 12, isVeg: true, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=270&fit=crop' },
      { name: 'Macaroni', description: 'Cheesy macaroni', price: 79, category: 'Pasta & Rice', prepTime: 10, isVeg: true, image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=300&h=270&fit=crop' },
      { name: 'Fried Rice', description: 'Wok-tossed fried rice', price: 79, category: 'Pasta & Rice', prepTime: 10, isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=270&fit=crop' },
      { name: 'Veg Biryani', description: 'Fragrant vegetable biryani', price: 89, category: 'Pasta & Rice', prepTime: 15, isVeg: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=270&fit=crop' },
      { name: 'Chicken Biryani', description: 'Fragrant chicken biryani', price: 129, category: 'Pasta & Rice', prepTime: 20, isVeg: false, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=270&fit=crop' },

      // Chinese & Starters
      { name: 'Honey Chilli Potato', description: 'Crispy potato in honey chilli sauce', price: 99, category: 'Chinese & Starters', prepTime: 12, isVeg: true, image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=300&h=270&fit=crop' },
      { name: 'Honey Chilli Cauliflower', description: 'Crispy cauliflower in honey chilli sauce', price: 99, category: 'Chinese & Starters', prepTime: 12, isVeg: true, image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=300&h=270&fit=crop' },
      { name: 'Cheese Chilli', description: 'Chilli cheese bites', price: 119, category: 'Chinese & Starters', prepTime: 12, isVeg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=270&fit=crop' },

      // Egg & Chicken
      { name: 'Omelette', description: 'Classic egg omelette', price: 49, category: 'Egg & Chicken', prepTime: 5, isVeg: false, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=270&fit=crop' },
      { name: 'Bread Omelette', description: 'Omelette served with bread', price: 59, category: 'Egg & Chicken', prepTime: 7, isVeg: false, image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=300&h=270&fit=crop' },
      { name: 'Egg Curry', description: 'Egg in spicy gravy', price: 99, category: 'Egg & Chicken', prepTime: 15, isVeg: false, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=300&h=270&fit=crop' },
      { name: 'Chicken Thali', description: 'Complete chicken meal thali', price: 160, category: 'Egg & Chicken', prepTime: 20, isVeg: false, image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=270&fit=crop' },
    ];

    await MenuItem.insertMany(menuItems.map(i => ({ ...i, shop: shop._id })));

    res.json({
      message: 'Seed data created! JSB Foods with full menu.',
      accounts: {
        customer: { email: 'user@swiq.com', password: 'password123' },
        owner: { email: 'jsb@swiq.com', password: 'jsb2021' },
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
