import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Resource from '../models/Resource.js';
import Category from '../models/Category.js';
import Component from '../models/Component.js';
import User from '../models/User.js';

// Load environment variables
dotenv.config();

// Sample data
const categories = [
  {
    name: 'Buttons',
    description: 'Interactive button components for user actions',
    icon: 'https://cdn.jsdelivr.net/npm/lucide-static/icons/mouse-pointer-click.svg'
  },
  {
    name: 'Cards',
    description: 'Content containers for organizing information',
    icon: 'https://cdn.jsdelivr.net/npm/lucide-static/icons/layout-panel-top.svg'
  },
  {
    name: 'Forms',
    description: 'Input elements and form layouts',
    icon: 'https://cdn.jsdelivr.net/npm/lucide-static/icons/form-input.svg'
  },
  {
    name: 'Navigation',
    description: 'Menus, tabs, and navigation components',
    icon: 'https://cdn.jsdelivr.net/npm/lucide-static/icons/navigation.svg'
  },
  {
    name: 'Loaders',
    description: 'Loading animations and spinners',
    icon: 'https://cdn.jsdelivr.net/npm/lucide-static/icons/loader.svg'
  },
  {
    name: 'Toggles',
    description: 'Switches, checkboxes, and radio buttons',
    icon: 'https://cdn.jsdelivr.net/npm/lucide-static/icons/toggle-right.svg'
  }
];

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Clear existing data
      await Category.deleteMany({});
      await Resource.deleteMany({});
      await Component.deleteMany({});
      console.log('Cleared existing data');
      
      // Insert categories
      const insertedCategories = await Category.insertMany(categories);
      console.log('Categories inserted');
      
      // Create components based on categories
      const components = [
        {
          title: 'Neon Glow Button',
          description: 'A button with a vibrant neon glow effect on hover',
          html: '<button class="neon-button">Hover Me</button>',
          css: `.neon-button {
  position: relative;
  display: inline-block;
  padding: 15px 30px;
  color: #fff;
  background: #111;
  font-size: 16px;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-decoration: none;
  overflow: hidden;
  transition: 0.2s;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.neon-button:hover {
  background: #03e9f4;
  color: #050801;
  box-shadow: 0 0 5px #03e9f4,
              0 0 25px #03e9f4,
              0 0 50px #03e9f4,
              0 0 200px #03e9f4;
}`,
          category: insertedCategories[0]._id, // Buttons
          author: 'NeonDesigner',
          likes: 124,
          views: 1842,
          tags: ['button', 'neon', 'glow', 'hover', 'animation']
        },
        {
          title: 'Morphing Submit Button',
          description: 'A submit button that morphs into a loading state and success state',
          html: '<button class="morphing-button">Submit</button>',
          css: `.morphing-button {
  position: relative;
  display: inline-block;
  padding: 12px 24px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
}

.morphing-button:hover {
  background-color: #45a049;
}

.morphing-button.loading {
  width: 50px;
  border-radius: 25px;
  background-color: #f3f3f3;
  color: transparent;
  pointer-events: none;
}

.morphing-button.loading::after {
  content: "";
  position: absolute;
  width: 20px;
  height: 20px;
  top: 50%;
  left: 50%;
  margin-top: -10px;
  margin-left: -10px;
  border: 3px solid #3498db;
  border-top: 3px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.morphing-button.success {
  background-color: #2ecc71;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`,
          js: `document.querySelector('.morphing-button').addEventListener('click', function() {
  this.classList.add('loading');
  
  // Simulate API call
  setTimeout(() => {
    this.classList.remove('loading');
    this.classList.add('success');
    this.textContent = '✓';
    
    // Reset after 2 seconds
    setTimeout(() => {
      this.classList.remove('success');
      this.textContent = 'Submit';
    }, 2000);
  }, 2000);
});`,
          category: insertedCategories[0]._id, // Buttons
          author: 'MorphMaster',
          likes: 89,
          views: 1253,
          tags: ['button', 'morphing', 'loading', 'animation', 'submit']
        },
        {
          title: 'Gradient Card with Hover Effect',
          description: 'A card with a smooth gradient background and subtle hover animation',
          html: `<div class="gradient-card">
  <h3>Gradient Card</h3>
  <p>This is a beautiful card with a gradient background and hover effect.</p>
  <button>Learn More</button>
</div>`,
          css: `.gradient-card {
  width: 300px;
  padding: 25px;
  border-radius: 15px;
  background: linear-gradient(135deg, #6e8efb, #a777e3);
  color: white;
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
}

.gradient-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0,0,0,0.3);
}

.gradient-card h3 {
  font-size: 22px;
  margin-bottom: 15px;
}

.gradient-card p {
  margin-bottom: 20px;
  line-height: 1.5;
}

.gradient-card button {
  background: rgba(255,255,255,0.2);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.gradient-card button:hover {
  background: rgba(255,255,255,0.3);
}`,
          category: insertedCategories[1]._id, // Cards
          author: 'GradientGuru',
          likes: 156,
          views: 2341,
          tags: ['card', 'gradient', 'hover', 'animation']
        },
        {
          title: 'Floating Label Input',
          description: 'Input field with a floating label that animates on focus',
          html: `<div class="floating-input-container">
  <input type="text" id="floating-input" class="floating-input" placeholder=" ">
  <label for="floating-input">Email Address</label>
</div>`,
          css: `.floating-input-container {
  position: relative;
  margin-bottom: 20px;
  width: 300px;
}

.floating-input {
  width: 100%;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.floating-input:focus {
  outline: none;
  border-color: #6e8efb;
}

.floating-input-container label {
  position: absolute;
  top: 15px;
  left: 15px;
  color: #999;
  pointer-events: none;
  transition: all 0.3s ease;
}

.floating-input:focus ~ label,
.floating-input:not(:placeholder-shown) ~ label {
  top: -10px;
  left: 10px;
  font-size: 12px;
  background-color: white;
  padding: 0 5px;
  color: #6e8efb;
}`,
          category: insertedCategories[2]._id, // Forms
          author: 'InputInnovator',
          likes: 112,
          views: 1876,
          tags: ['input', 'form', 'floating label', 'animation']
        },
        {
          title: 'Animated Hamburger Menu',
          description: 'A hamburger menu icon that animates into an X on click',
          html: `<button class="hamburger-menu">
  <span></span>
  <span></span>
  <span></span>
</button>`,
          css: `.hamburger-menu {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 30px;
  height: 20px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
}

.hamburger-menu span {
  display: block;
  width: 100%;
  height: 3px;
  background-color: #333;
  border-radius: 3px;
  transition: all 0.3s ease;
}

.hamburger-menu.active span:nth-child(1) {
  transform: translateY(8.5px) rotate(45deg);
}

.hamburger-menu.active span:nth-child(2) {
  opacity: 0;
}

.hamburger-menu.active span:nth-child(3) {
  transform: translateY(-8.5px) rotate(-45deg);
}`,
          js: `document.querySelector('.hamburger-menu').addEventListener('click', function() {
  this.classList.toggle('active');
});`,
          category: insertedCategories[3]._id, // Navigation
          author: 'MenuMaster',
          likes: 98,
          views: 1542,
          tags: ['menu', 'hamburger', 'navigation', 'animation']
        },
        {
          title: 'Pulse Loader',
          description: 'A pulsing loading animation with three dots',
          html: `<div class="pulse-loader">
  <span></span>
  <span></span>
  <span></span>
</div>`,
          css: `.pulse-loader {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.pulse-loader span {
  display: block;
  width: 12px;
  height: 12px;
  background-color: #6e8efb;
  border-radius: 50%;
  animation: pulse 1.5s infinite ease-in-out;
}

.pulse-loader span:nth-child(2) {
  animation-delay: 0.2s;
}

.pulse-loader span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.2);
    opacity: 1;
  }
}`,
          category: insertedCategories[4]._id, // Loaders
          author: 'LoaderLegend',
          likes: 76,
          views: 1289,
          tags: ['loader', 'animation', 'pulse', 'dots']
        },
        {
          title: 'Custom Toggle Switch',
          description: 'A stylish toggle switch with a smooth sliding animation',
          html: `<label class="toggle-switch">
  <input type="checkbox">
  <span class="slider"></span>
</label>`,
          css: `.toggle-switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 34px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #6e8efb;
}

input:focus + .slider {
  box-shadow: 0 0 1px #6e8efb;
}

input:checked + .slider:before {
  transform: translateX(26px);
}`,
          category: insertedCategories[5]._id, // Toggles
          author: 'ToggleTitan',
          likes: 87,
          views: 1432,
          tags: ['toggle', 'switch', 'checkbox', 'animation']
        }
      ];
      
      await Component.insertMany(components);
      console.log('Components inserted');
      
      // Keep the original resources for the UI Resources Hub
      const resources = [
        {
          title: 'Modern Dashboard Template',
          description: 'A responsive dashboard template with dark mode support, charts, and customizable widgets. Perfect for admin panels and data visualization applications.',
          imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          category: insertedCategories[1]._id,
          tags: ['dashboard', 'admin', 'responsive', 'dark mode'],
          demoUrl: 'https://example.com/demo',
          downloadUrl: 'https://example.com/download'
        },
        {
          title: 'Button Component Collection',
          description: 'A comprehensive collection of button styles for various states and purposes. Includes primary, secondary, outline, icon buttons, and more.',
          imageUrl: 'https://images.unsplash.com/photo-1618788372246-79faff0c3742?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
          category: insertedCategories[0]._id,
          tags: ['buttons', 'UI components', 'interactive'],
          demoUrl: 'https://example.com/demo',
          downloadUrl: 'https://example.com/download'
        }
      ];
      
      await Resource.insertMany(resources);
      console.log('Resources inserted');
      
      console.log('Database seeded successfully');
      process.exit(0);
    } catch (error) {
      console.error('Error seeding database:', error);
      process.exit(1);
    }
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  });