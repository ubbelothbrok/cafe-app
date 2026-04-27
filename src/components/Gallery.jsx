import React from 'react';
import { motion } from 'framer-motion';
import styles from './Gallery.module.css';

const images = [
  { id: 1, src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop', alt: 'Cafe Interior' },
  { id: 2, src: 'https://images.unsplash.com/photo-1495474472205-51a7d1101905?q=80&w=600&auto=format&fit=crop', alt: 'Latte Art' },
  { id: 3, src: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=600&auto=format&fit=crop', alt: 'Pour over coffee' },
  { id: 4, src: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=600&auto=format&fit=crop', alt: 'Coffee beans' },
  { id: 5, src: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=600&auto=format&fit=crop', alt: 'Barista working' },
  { id: 6, src: 'https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?q=80&w=600&auto=format&fit=crop', alt: 'Pastries display' },
];

const Gallery = () => {
  return (
    <section id="gallery" className={`section ${styles.gallerySection}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Gallery</h2>
        </motion.div>

        <div className={styles.galleryGrid}>
          {images.map((img, index) => (
            <motion.div
              key={img.id}
              className={styles.imageWrapper}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img src={img.src} alt={img.alt} className={styles.galleryImage} loading="lazy" />
              <div className={styles.overlay}>
                <span className={styles.overlayText}>{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
