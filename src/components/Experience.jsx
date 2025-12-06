import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experience = {
    company: 'Catnip Infotech',
    location: 'Tenkasi',
    role: 'Software Developer & RPA Developer',
    duration: 'June 2, 2025 - Present',
    description: 'Working as a Software Developer and RPA Developer, specializing in web application development, automation solutions, and backend systems development',
    responsibilities: [
      'Developing Bisleri Gate Entry Management System using React and FastAPI',
      'Implementing IBM RPA automation solutions for business process optimization',
      'Building mobile applications using React Native',
      'Creating interactive dashboards and data visualization tools with Streamlit',
      'Designing and developing RESTful APIs with FastAPI and Django',
      'Collaborating with cross-functional teams on enterprise applications',
      'Participating in code reviews and agile development practices',
    ],
  };

  const certificates = [
    'Python Full Stack Developer course',
    'Completed python course certificate',
    'Junior Grade Typewriting English',
    'One day workshop in python full stack',
    'CODEC certificate',
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl" />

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
            <span className="text-gradient">Experience & Certifications</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional journey and continuous learning achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Work Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card-gradient border border-gray-800 rounded-2xl p-8 shadow-xl"
          >
            {/* Company Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full mb-6 shadow-lg"
            >
              <Briefcase size={20} />
              <span className="font-semibold">Work Experience</span>
            </motion.div>

            {/* Company Name */}
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              {experience.company}
            </h3>

            {/* Role */}
            <h4 className="text-xl font-semibold text-primary-400 mb-4">
              {experience.role}
            </h4>

            {/* Duration and Location */}
            <div className="flex flex-wrap gap-4 mb-6 text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-accent-400" />
                <span>{experience.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-accent-400" />
                <span>{experience.location}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 mb-6 leading-relaxed">
              {experience.description}
            </p>

            {/* Responsibilities */}
            <h5 className="text-lg font-semibold text-white mb-4">Key Responsibilities:</h5>
            <ul className="space-y-3">
              {experience.responsibilities.map((responsibility, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 text-gray-400"
                >
                  <span className="w-1.5 h-1.5 bg-accent-400 rounded-full mt-2 flex-shrink-0" />
                  <span>{responsibility}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Certificates */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card-gradient border border-gray-800 rounded-2xl p-8 shadow-xl"
          >
            {/* Certificates Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full mb-6 shadow-lg"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
              <span className="font-semibold">Certifications</span>
            </motion.div>

            <h3 className="text-2xl font-display font-bold text-white mb-6">
              Professional Certificates
            </h3>

            <div className="space-y-4">
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                  className="group relative"
                >
                  {/* Hover Glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-600/0 via-primary-600/10 to-primary-600/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />

                  {/* Certificate Item */}
                  <div className="relative flex items-start gap-4 p-4 bg-dark-900/50 rounded-lg border border-gray-800 group-hover:border-primary-700/50 transition-all">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary-600 to-accent-500 rounded-lg flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-300 leading-relaxed">{cert}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 card-gradient border border-gray-800 rounded-2xl p-8 shadow-xl"
        >
          <h3 className="text-2xl font-display font-bold text-white mb-6">Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-dark-900/50 rounded-xl border border-gray-800">
              <div className="text-3xl font-bold text-gradient mb-2">70%</div>
              <div className="text-white font-semibold mb-1">X std</div>
              <div className="text-gray-400 text-sm">RC Higher Secondary School</div>
              <div className="text-gray-500 text-xs mt-2">2018-2019</div>
            </div>
            <div className="text-center p-6 bg-dark-900/50 rounded-xl border border-gray-800">
              <div className="text-3xl font-bold text-gradient mb-2">76%</div>
              <div className="text-white font-semibold mb-1">XII std</div>
              <div className="text-gray-400 text-sm">RC Higher Secondary School</div>
              <div className="text-gray-500 text-xs mt-2">2020-2021</div>
            </div>
            <div className="text-center p-6 bg-dark-900/50 rounded-xl border border-gray-800">
              <div className="text-3xl font-bold text-gradient mb-2">70%</div>
              <div className="text-white font-semibold mb-1">B.Sc Computer Science</div>
              <div className="text-gray-400 text-sm">Manonmaniam Sundaranar University</div>
              <div className="text-gray-500 text-xs mt-2">2021-2024</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
