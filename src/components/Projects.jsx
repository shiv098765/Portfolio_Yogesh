import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Projects.css';
import asimImage from '../assets/asim.png';
import schoolWebsiteImage from '../assets/school_website.png';
import believeGlobalTradeImage from '../assets/believe_global_trade.png';

function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const projects = [
    {
      title: 'Asim Ibrahim Portfolio',
      description: 'Personal portfolio website showcasing projects and skills with modern design and smooth user experience.',
      technologies: ['React', 'Vite', 'CSS', 'JavaScript'],
      image: asimImage,
      link: 'https://asib-ibrahim-o3uh.vercel.app/'
    },
    {
      title: 'school-website',
      description: 'Modern responsive portfolio with smooth animations, dark mode, and optimized performance using React and Vite.',
      technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      image: schoolWebsiteImage,
      link: 'https://school-website-omega-ten.vercel.app/'
    },
    {
      title: 'believe-global-trade',
      description: 'Developed a responsive global trade business website showcasing company services, products, and contact information with a modern and professional UI.',
      technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Vite", "Responsive Design", "GitHub", "Vercel"],
      image: believeGlobalTradeImage,
      link: 'https://believe-global-trade.vercel.app/'
    },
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
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          ref={ref}
          className="projects-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">My Projects</h2>
          <p className="section-subtitle">A showcase of my recent work and creative solutions</p>
        </motion.div>

        <motion.div
          className="projects-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card glass"
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -10 }}
            >
              <div className="project-image">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="project-overlay">
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-project-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Project
                  </motion.a>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  whileHover={{ x: 5 }}
                >
                  View Project →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
