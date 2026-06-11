import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Experience.css';

function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const experiences = [
    {
      title: 'Bachelor of Science (BSc.IT)',
      company: 'Shree Ramkrishna Institute of Computer Education and Applied Sciences Surat',
      period: '2023 - 2026',
      description: 'Pursuing a Bachelor\'s Degree in Information Technology, focusing on advanced computing concepts and software development.'
    },
    {
      title: 'React JS Developer',
      company: 'Dexton technology',
      period: '2026 - Present',
      description: 'Building modern web applications using React.js, creating responsive user interfaces, and implementing state management solutions.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <motion.div
          ref={ref}
          className="experience-header-content"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="badge glass">
            Education & Career Path
          </div>
          <h2 className="section-title gradient-text">Work Experience</h2>
          <p className="subtitle">My professional journey and key accomplishments</p>
        </motion.div>
        
        <motion.div
          className="experience-timeline"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-item"
              variants={itemVariants}
            >
              <motion.div
                className="timeline-dot"
                whileHover={{ scale: 1.5 }}
              />
              <div className="timeline-line" />
              <motion.div
                className="experience-card glass"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="experience-header">
                  <h3>{exp.title}</h3>
                  <span className="experience-period">{exp.period}</span>
                </div>
                <p className="experience-company">{exp.company}</p>
                <p className="experience-description">{exp.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
