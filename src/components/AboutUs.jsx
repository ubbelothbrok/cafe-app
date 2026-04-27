import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Star, Clock } from 'lucide-react';
import styles from './AboutUs.module.css';

const AboutUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring",
        stiffness: 80,
        damping: 15
      } 
    }
  };

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.aboutContainer}`}>
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.9, x: -60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ 
            type: "spring",
            stiffness: 60,
            damping: 20,
            duration: 1 
          }}
        >
          {/* Unsplash image of a barista pouring coffee or cozy interior */}
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop" 
            alt="Barista making coffee" 
            className={styles.aboutImage} 
          />
          <div className={`${styles.experienceBadge} glass`}>
            <span className={styles.badgeNumber}>10+</span>
            <span className={styles.badgeText}>Years of<br/>Brewing</span>
          </div>
        </motion.div>

        <motion.div 
          className={styles.textContent}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariants} className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
            Our Story
          </motion.h2>
          <motion.h3 variants={itemVariants} className={styles.subtitle}>
            A passion for perfect coffee, shared with you.
          </motion.h3>
          <motion.p variants={itemVariants} className={styles.description}>
            Founded in 2014, Lumina Café started as a small dream to bring specialty coffee to our community. We source our beans directly from sustainable farms around the world, roasting them in-house to bring out their unique, vibrant flavors. 
          </motion.p>
          <motion.p variants={itemVariants} className={styles.description}>
            Beyond the brew, we believe in creating a space where people can connect, create, and find a moment of peace in their busy days. Our artisanal pastries are baked fresh every morning, complementing every cup we serve.
          </motion.p>
          
          <motion.div variants={itemVariants} className={styles.features}>
            <div className={styles.featureItem}>
              <div className={styles.iconWrapper}><Coffee size={24} /></div>
              <span>Artisanal Coffee</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.iconWrapper}><Star size={24} /></div>
              <span>Premium Quality</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.iconWrapper}><Clock size={24} /></div>
              <span>Fresh Daily</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
