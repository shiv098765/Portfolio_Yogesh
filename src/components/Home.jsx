import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Home.css';

function Home() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'React Developer & Frontend Architect';
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  useEffect(() => {
    if (inView) {
      let index = 0;
      const typingInterval = setInterval(() => {
        if (index < fullText.length) {
          setTypedText(fullText.slice(0, index + 1));
          index++;
        } else {
          clearInterval(typingInterval);
        }
      }, 100);

      return () => clearInterval(typingInterval);
    }
  }, [inView]);

  const stats = [
    { number: '1+', label: 'Years Experience' },
    { number: '10+', label: 'Projects Delivered' },
    { number: '5+', label: 'Happy Clients' },
    { number: '2K+', label: 'Code Commits' }
  ];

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
    hidden: { opacity: 0, y: 20 },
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
    <section id="home" className="home-section">
      <div className="home-container">
        <motion.div
          ref={ref}
          className="home-content"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div
            className="freelance-badge"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            Available for freelance
          </motion.div>

          <motion.p className="home-greeting" variants={itemVariants}>
            Hey, I'm
          </motion.p>

          <motion.h1 className="home-name" variants={itemVariants}>
            <span className="gradient-text">Yogesh Borse</span>
          </motion.h1>

          <motion.h2 className="home-title" variants={itemVariants}>
            {typedText}
            <span className="cursor">|</span>
          </motion.h2>

          <motion.p className="home-description" variants={itemVariants}>
            I craft pixel-perfect, high-performance web experiences that blend beautiful design with cutting-edge technology.
            Specialized in building scalable React applications that users love.
          </motion.p>

          <motion.div className="home-buttons" variants={itemVariants}>
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work →
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Talk
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div className="stats-grid" variants={itemVariants}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card glass"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="stat-number gradient-text">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
