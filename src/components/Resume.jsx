import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Resume.css';

function Resume() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const education = [
    {
      degree: 'Bachelor of Science (BSc.IT)',
      institution: 'Shree Ramkrishna Institute of Computer Education and Applied Sciences Surat',
      period: '2023 - 2026',
      description: 'Pursuing a Bachelor\'s Degree in Information Technology, focusing on advanced computing concepts and software development.'
    }
  ];

  const workExperience = [
    {
      title: 'React JS Developer',
      company: 'Dexton technology',
      period: '2026 - Present',
      description: 'Building modern web applications using React.js, creating responsive user interfaces, and implementing state management solutions.'
    }
  ];

  const certifications = [
    'React JS Development',
    'Gen AI',
    'JavaScript'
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
    <section id="resume" className="resume-section">
      <div className="resume-container">
        <motion.div
          ref={ref}
          className="resume-header-content"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="badge glass">
            <span>📄</span>
            <span>My Resume</span>
          </div>
          <h2 className="section-title gradient-text">Resume</h2>
          <p className="subtitle">My educational background and professional experience</p>
        </motion.div>

        <motion.div
          className="resume-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div className="resume-column" variants={itemVariants}>
            <h3>Work Experience</h3>
            <div className="education-list">
              {workExperience.map((exp, index) => (
                <motion.div
                  key={index}
                  className="education-item glass"
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <h4>{exp.title}</h4>
                  <p className="institution">{exp.company}</p>
                  <p className="period">{exp.period}</p>
                  <p className="description">{exp.description}</p>
                </motion.div>
              ))}
            </div>

            <h3>Certifications</h3>
            <div className="certifications-list">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="certification-item glass"
                  whileHover={{ scale: 1.05, x: 10 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {cert}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="resume-column" variants={itemVariants}>
            <h3>Education</h3>
            <div className="education-list">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="education-item glass"
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <h4>{edu.degree}</h4>
                  <p className="institution">{edu.institution}</p>
                  <p className="period">{edu.period}</p>
                  <p className="description">{edu.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="/Yogesh Resume (1) (2).pdf"
              download
              className="download-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download Full Resume
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Resume;
