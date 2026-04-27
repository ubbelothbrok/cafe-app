import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className={`container ${styles.contactContainer}`}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={styles.contactInfo}
        >
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Visit Us</h2>
          <p className={styles.infoText}>
            We'd love to hear from you. Drop by for a coffee, or send us a message if you have any questions about our catering services or events.
          </p>
          
          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}><MapPin size={20} /></div>
              <div>
                <h4>Location</h4>
                <p>123 Brewing Lane, Coffeeville, CA 90210</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}><Phone size={20} /></div>
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.iconWrapper}><Mail size={20} /></div>
              <div>
                <h4>Email</h4>
                <p>hello@luminacafe.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={styles.formWrapper}
        >
          <form className={`${styles.contactForm} glass`} onSubmit={handleSubmit}>
            <h3 className={styles.formTitle}>Send a Message</h3>
            
            <div className={styles.inputGroup}>
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required 
                placeholder="John Doe"
              />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required 
                placeholder="john@example.com"
              />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="How can we help you?"
              ></textarea>
            </div>
            
            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={isSubmitting}>
              {isSubmitting ? (
                <span className={styles.loader}></span>
              ) : (
                <>Send Message <Send size={18} style={{ marginLeft: '8px' }} /></>
              )}
            </button>
            
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={styles.successMessage}
                >
                  <CheckCircle size={20} />
                  <span>Message sent successfully!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
