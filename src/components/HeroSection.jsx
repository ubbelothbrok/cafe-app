import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent}`}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className={styles.textContent}
        >
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Where Every Cup <br /> Tells a Story
          </motion.h1>
          
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Experience the warmth of artisanal coffee and fresh pastries in a cozy, elegant atmosphere designed for your perfect moment.
          </motion.p>
          
          <motion.div 
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a href="#menu" className="btn btn-primary">
              Explore Menu <ArrowRight size={18} className={styles.btnIcon} />
            </a>
            <a href="#about" className="btn btn-outline glass">
              Our Story
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle floating elements (e.g. coffee beans / steam representation) */}
      <motion.div 
        className={styles.floatingElement1}
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.5, 0.8, 0.5] 
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      <motion.div 
        className={styles.floatingElement2}
        animate={{ 
          y: [0, -30, 0],
          x: [0, 10, 0],
          opacity: [0.3, 0.6, 0.3] 
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1
        }}
      />
    </section>
  );
};

export default HeroSection;
