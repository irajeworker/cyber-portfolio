'use client';

import { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.honeypot) return; // Honeypot check

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: ''
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.title}>
        <h2>Get In Touch</h2> {/* Changed to a more casual greeting */}
      </div>
      <div className={styles.content}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className={styles.input}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            required
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className={styles.input}
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            className={styles.textarea}
            required
          />
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            aria-hidden
            tabIndex={-1}
            style={{ display: 'none' }}
          />
          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? 'Sending...' : 'Send'}
          </button>
          {success && <p className={styles.success}>Message sent successfully!</p>}
          {error && <p className={styles.error}>{error}</p>}
        </form>
        <div className={styles.infoCards}>
          <div className={styles.card}>
            <h3>Email</h3>
            <p>zoro@cyber-ops.dev</p>
          </div>
          <div className={styles.card}>
            <h3>Location</h3>
            <p>CLASSIFIED Remote</p>
          </div>
          <div className={styles.card}>
            <h3>Response Time</h3>
            <p>Under 24 hours</p>
          </div>
          <div className={styles.card}>
            <h3>Status</h3>
            <p>ONLINE <span className={styles.blinkingDot}></span></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
