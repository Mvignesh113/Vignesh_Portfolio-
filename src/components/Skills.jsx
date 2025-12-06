import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Python', level: 90, color: 'from-blue-600 to-blue-400' },
        { name: 'JavaScript', level: 80, color: 'from-yellow-600 to-yellow-400' },
        { name: 'HTML', level: 85, color: 'from-orange-600 to-orange-400' },
        { name: 'CSS', level: 85, color: 'from-blue-600 to-cyan-400' },
      ],
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React JS', level: 85, color: 'from-cyan-600 to-blue-400' },
        { name: 'React Native', level: 80, color: 'from-blue-600 to-purple-400' },
        { name: 'Bootstrap', level: 80, color: 'from-purple-600 to-purple-400' },
        { name: 'Streamlit', level: 75, color: 'from-red-600 to-pink-400' },
      ],
    },
    {
      title: 'Backend & APIs',
      skills: [
        { name: 'Django', level: 90, color: 'from-emerald-600 to-emerald-400' },
        { name: 'FastAPI', level: 85, color: 'from-teal-600 to-cyan-400' },
        { name: 'REST APIs', level: 85, color: 'from-indigo-600 to-blue-400' },
      ],
    },
    {
      title: 'Automation & Tools',
      skills: [
        { name: 'IBM RPA', level: 85, color: 'from-blue-700 to-indigo-500' },
        { name: 'Git', level: 80, color: 'from-red-600 to-red-400' },
        { name: 'VS Code', level: 90, color: 'from-blue-600 to-blue-400' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />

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
            <span className="text-gradient">Skills & Technologies</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technical expertise and proficiency levels across various technologies
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="card-gradient border border-gray-800 rounded-2xl p-8 shadow-xl"
            >
              {/* Category Title */}
              <h3 className="text-2xl font-display font-bold mb-8 text-primary-400">
                {category.title}
              </h3>

              {/* Skills List */}
              <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="space-y-6"
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div key={skillIndex} variants={itemVariants}>
                    {/* Skill Name and Level */}
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-semibold">{skill.name}</span>
                      <span className="text-gray-400 text-sm font-medium">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="relative h-3 bg-dark-900 rounded-full overflow-hidden">
                      {/* Background Track */}
                      <div className="absolute inset-0 bg-gray-800/50" />

                      {/* Animated Progress */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 1.5,
                          delay: skillIndex * 0.1,
                          ease: 'easeOut',
                        }}
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.color} rounded-full shadow-lg`}
                      >
                        {/* Shine Effect */}
                        <motion.div
                          animate={{
                            x: ['-100%', '200%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: 'linear',
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <h4 className="text-xl font-display font-semibold text-gray-300 mb-6">
            Other Technologies
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {['GitHub', 'SQL', 'Backend Development', 'Web Development', 'Mobile Development', 'Automation', 'API Development'].map(
              (tag, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  className="px-5 py-2 bg-dark-800 border border-primary-700/50 rounded-full text-gray-300 font-medium shadow-lg cursor-default"
                >
                  {tag}
                </motion.span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
