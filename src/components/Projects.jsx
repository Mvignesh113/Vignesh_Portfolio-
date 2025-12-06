import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, ExternalLink } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      name: 'Bisleri Gate Entry Management System',
      description: 'Currently developing a comprehensive gate entry management application for Bisleri. Features include real-time visitor tracking, automated entry/exit logging, security management, and reporting dashboard.',
      tech: ['React', 'FastAPI', 'Python', 'IBM RPA'],
      gradient: 'from-blue-600 to-cyan-600',
      status: 'In Progress',
    },
    {
      name: 'IBM Automation Solutions',
      description: 'Working on IBM RPA automation projects to streamline business processes, automate repetitive tasks, and improve operational efficiency.',
      tech: ['IBM RPA', 'Python', 'Automation'],
      gradient: 'from-purple-600 to-pink-600',
      status: 'Ongoing',
    },
    {
      name: 'Institute Management System',
      description: 'Developed using HTML, CSS and Bootstrap for responsive interface. Backend powered by Python and Django. Manages student details, report generation, and fee collection in real time.',
      tech: ['HTML', 'CSS', 'Bootstrap', 'Python', 'Django'],
      gradient: 'from-emerald-600 to-teal-600',
    },
    {
      name: 'Facility Management System',
      description: 'Backend development; designed and implemented APIs for managing facilities, handling maintenance requests, and supervisor allocation.',
      tech: ['Python', 'Django'],
      duration: '6 Month',
      gradient: 'from-orange-600 to-red-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work in building scalable web applications and backend systems
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Card Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl`} />
              
              {/* Card Content */}
              <div className="relative card-gradient border border-gray-800 rounded-2xl p-8 h-full hover:border-primary-600/50 transition-all duration-300 shadow-xl">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-14 h-14 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <Code2 size={28} className="text-white" />
                </motion.div>

                {/* Project Name */}
                <h3 className="text-2xl font-display font-bold mb-3 text-white group-hover:text-gradient transition-colors">
                  {project.name}
                </h3>

                {/* Status or Duration Badge */}
                {project.status && (
                  <div className="inline-block px-3 py-1 bg-accent-500/20 border border-accent-500/50 rounded-full text-accent-400 text-sm font-semibold mb-4">
                    🚀 {project.status}
                  </div>
                )}
                {project.duration && (
                  <div className="inline-block px-3 py-1 bg-accent-500/20 border border-accent-500/50 rounded-full text-accent-400 text-sm font-semibold mb-4">
                    {project.duration}
                  </div>
                )}

                {/* Description */}
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-dark-900 border border-primary-700/50 rounded-lg text-primary-400 text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Hover Arrow */}
                <motion.div
                  className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ x: 5 }}
                >
                  <ExternalLink size={24} className="text-primary-400" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
