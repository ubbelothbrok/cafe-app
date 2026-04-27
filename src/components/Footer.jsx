import React from 'react';
import { Coffee, Instagram, Facebook, Twitter } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brand}>
          <a href="#home" className={styles.logo}>
            <Coffee className={styles.logoIcon} />
            <span>Lumina Café</span>
          </a>
          <p className={styles.brandDesc}>
            Crafting moments of joy, one perfect cup at a time. Join us in our cozy haven for a taste of artisanal excellence.
          </p>
          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialIcon} aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" className={styles.socialIcon} aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" className={styles.socialIcon} aria-label="Twitter"><Twitter size={20} /></a>
          </div>
        </div>

        <div className={styles.linksColumn}>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#gallery">Gallery</a></li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h4>Opening Hours</h4>
          <ul>
            <li><span>Mon - Fri:</span> 7:00 AM - 8:00 PM</li>
            <li><span>Saturday:</span> 8:00 AM - 9:00 PM</li>
            <li><span>Sunday:</span> 8:00 AM - 6:00 PM</li>
          </ul>
        </div>
      </div>
      
      <div className={styles.bottomBar}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Lumina Café. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
