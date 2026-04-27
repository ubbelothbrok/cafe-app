import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Menu.module.css';

// Using some placeholder data and beautiful unsplash images
const menuItems = [
  { id: 1, category: 'coffee', name: 'Caramel Macchiato', price: '$4.50', desc: 'Espresso, steamed milk, and vanilla syrup, topped with caramel.', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=400&auto=format&fit=crop' },
  { id: 2, category: 'coffee', name: 'Artisan Latte', price: '$4.00', desc: 'Rich espresso balanced with steamed milk and a light layer of foam.', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop' },
  { id: 3, category: 'pastry', name: 'Almond Croissant', price: '$3.50', desc: 'Flaky pastry filled with almond cream and topped with sliced almonds.', image: 'https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?q=80&w=400&auto=format&fit=crop' },
  { id: 4, category: 'pastry', name: 'Blueberry Muffin', price: '$3.00', desc: 'Freshly baked muffin bursting with wild blueberries.', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400&auto=format&fit=crop' },
  { id: 5, category: 'tea', name: 'Matcha Green Tea', price: '$4.25', desc: 'Smooth and creamy matcha slightly sweetened and served with steamed milk.', image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?q=80&w=400&auto=format&fit=crop' },
  { id: 6, category: 'coffee', name: 'Cold Brew', price: '$4.00', desc: 'Slow-steeped, custom blend served over ice.', image: 'https://images.unsplash.com/photo-1517701550927-30cfcb64ac45?q=80&w=400&auto=format&fit=crop' },
];

const categories = [
  { id: 'all', label: 'All Items' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'tea', label: 'Tea' },
  { id: 'pastry', label: 'Pastries' }
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className={`section ${styles.menuSection}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Menu</h2>
          
          <div className={styles.filters}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.active : ''}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className={styles.menuGrid}>
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`${styles.menuCard} glass`}
              >
                <div className={styles.cardImageWrapper}>
                  <img src={item.image} alt={item.name} className={styles.cardImage} loading="lazy" />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardHeader}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <span className={styles.itemPrice}>{item.price}</span>
                  </div>
                  <p className={styles.itemDesc}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
