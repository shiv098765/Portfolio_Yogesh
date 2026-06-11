import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const features = [
    {
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code following industry best practices and design patterns.'
    },
    {
      title: 'Modern Stack',
      description: 'Leveraging cutting-edge technologies like React, TypeScript, Next.js, and Tailwind CSS.'
    },
    {
      title: 'Performance',
      description: 'Optimizing every millisecond with code splitting, lazy loading, and efficient algorithms.'
    }
  ];

  const technologies = ['React', 'JavaScript', 'Tailwind', 'Next.js', 'Node.js', 'HTML', 'CSS'];

  const stats = [
    { value: '1+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Delivered' },
    { value: '5+', label: 'Happy Clients' },
    { value: '2K+', label: 'Code Commits' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="about" className="about-section">
      <div className="about-container">
        <motion.div
          ref={ref}
          className="about-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <button className="about-me-button">
            About Me
          </button>
          <h2 className="section-title gradient-text">Turning Ideas Into Digital Reality</h2>
          <p className="section-subtitle">A passionate developer who loves creating seamless user experiences</p>
        </motion.div>

        <motion.div
          className="features-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card glass"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="journey-section">
        <div className="journey-container">
          <motion.div
            className="journey-content-wrapper"
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div className="journey-text-content" variants={itemVariants}>
              <h2 className="journey-title gradient-text">My Journey in Web Development</h2>
              <p className="journey-description">
                With over 1 years of professional experience, I've had the privilege of working with startups, agencies, and enterprise
                companies. My passion lies in building products that not only look amazing but also solve real problems.
              </p>
              <p className="journey-description">
                I believe in continuous learning and staying ahead of the curve. Whether it's mastering a new framework, optimizing performance,
                or mentoring junior developers, I'm always pushing boundaries.
              </p>
              <div className="technologies-grid">
                {technologies.map((tech, index) => (
                  <motion.span
                    key={index}
                    className="tech-tag glass"
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(56, 189, 248, 0.2)' }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
            <motion.div className="journey-stats-grid" variants={itemVariants}>
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="journey-stat-card glass"
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="journey-stat-value gradient-text">{stat.value}</div>
                  <div className="journey-stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
