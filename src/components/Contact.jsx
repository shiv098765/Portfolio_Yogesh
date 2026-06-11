import { useRef } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Contact.css';
import emailjs from '@emailjs/browser';

function Contact() {

  const form = useRef();
  const formValues = useRef();

  const [formData, setFormData] = useState({
    user_name: '',
    email: '',
    message: ''
  });

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   emailjs.sendForm('service_741626v', 'template_81626v', e.target, 'user_your_user_id')
  //     .then((result) => {
  //       console.log(result.text);
  //       alert('Message sent successfully!');
  //     }, (error) => {
  //       console.log(error.text);
  //       alert('Failed to send message. Please try again.');
  //     });
  //   setFormData({ name: '', email: '', message: '' });
  // };

  const sendEmail = (e) => {
    
    e.preventDefault();

    emailjs.sendForm("service_m0ssj9i", "template_ochw737",  form.current,"o0eS1964fWU-t3daW").then(
      () => {
        alert("Email sent successfully");
        form.current.reset();
      },
      (error) => {
        // console.log(error);
        alert("Failed to send email. Please try again.",error.taxt);
      }
    )


  };


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          ref={ref}
          className="contact-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">Get In Touch</h2>
          <p className="section-subtitle">Let's create something amazing together</p>
        </motion.div>

        <motion.div
          className="contact-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div className="contact-info" variants={itemVariants}>
            <h3>Let's Connect</h3>
            <p>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="contact-details">
              <motion.div
                className="contact-item glass"
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <div>
                  <strong>Email</strong>
                  <p>yogesh.dxtech@gmail.com</p>
                </div>
              </motion.div>
              <motion.div
                className="contact-item glass"
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <div>
                  <strong>Location</strong>
                  <p>Surat, Gujarat, India</p>
                </div>
              </motion.div>
              <motion.div
                className="contact-item glass"
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <div>
                  <strong>Phone</strong>
                  <p>+91 9723619032</p>
                </div>
              </motion.div>
            </div>

            <div className="social-links">
              <motion.a
                href="https://github.com/shiv098765"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link glass"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                GitHub
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link glass"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                LinkedIn
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link glass"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                Twitter
              </motion.a>
            </div>
          </motion.div>

          <motion.form   ref={form} onSubmit={sendEmail} className="contact-form glass" variants={itemVariants}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="user_name"
                value={formData.user_name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="yogesh.dxtech@email.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Your message..."
              />
            </div>
            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
