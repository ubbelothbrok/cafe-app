import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section id="home" className={styles.hero}>
      {/* Cinematic Animated Steam/Atmosphere */}
      <div className={styles.steamContainer}>
        {[...Array(6)].map((_, i) => (
          <motion.div 
            key={i}
            className={styles.steam}
            initial={{ opacity: 0, y: 100, x: i * 50 - 150 }}
            animate={{ 
              opacity: [0, 0.4, 0], 
              y: -500, 
              x: (i * 50 - 150) + (Math.sin(i) * 100) 
            }}
            transition={{ 
              duration: 10 + Math.random() * 5, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 2 
            }}
          />
        ))}
      </div>

      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 20, 
            delay: 0.2 
          }}
          className={styles.textContent}
        >
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
          >
            Where Every Cup <br /> Tells a Story
          </motion.h1>
          
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.6 }}
          >
            Experience the warmth of artisanal coffee and fresh pastries in a cozy, elegant atmosphere designed for your perfect moment.
          </motion.p>
          
          <motion.div 
            className={styles.actions}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.8 }}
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

      {/* Decorative Orbs */}
      <motion.div 
        className={styles.floatingOrb1}
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, 50, 0],
          y: [0, -50, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className={styles.floatingOrb2}
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.15, 0.05],
          x: [0, -30, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </section>
  );
};

export default HeroSection;
