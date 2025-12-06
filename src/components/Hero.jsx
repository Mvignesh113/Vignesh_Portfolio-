import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-20 right-20 w-72 h-72 bg-primary-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-4"
          >
            <span className="text-gradient glow-effect">M. VIGNESH</span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-primary-400 mb-6"
          >
            Software Developer & RPA Developer
          </motion.h2>

          {/* Summary */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            Software Developer and RPA Developer with 6 months of experience at Catnip Infotech, 
            specializing in building web applications, automation solutions, and backend systems. 
            Proficient in React, React Native, Django, FastAPI, IBM RPA, and Streamlit. 
            Currently working on Bisleri Gate Entry Management System and IBM automation projects.
          </motion.p>

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-6 mb-10 text-gray-400"
          >
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-accent-400" />
              <span>Tenkasi</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} className="text-accent-400" />
              <a href="mailto:vingesh820@gmail.com" className="hover:text-accent-400 transition-colors">
                vingesh820@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} className="text-accent-400" />
              <span>+91 6379415381</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg font-semibold shadow-lg shadow-primary-600/50 hover:shadow-primary-600/70 transition-all duration-300"
            >
              Get In Touch
            </motion.a>
            
            <motion.a
              href="/assets/vignesh.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-accent-500 text-accent-400 rounded-lg font-semibold hover:bg-accent-500 hover:text-white transition-all duration-300 flex items-center gap-2"
            >
              Download CV
              <ExternalLink size={18} />
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-6 mt-12"
          >
            <motion.a
              href="https://github.com/Mvignesh113"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="p-3 bg-dark-800 rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg"
            >
              <Github size={24} />
            </motion.a>
            
            <motion.a
              href="https://www.linkedin.com/in/vignesh-m-024a4b30b/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              className="p-3 bg-dark-800 rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg"
            >
              <Linkedin size={24} />
            </motion.a>
            
            <motion.a
              href="https://vignesh-portfollio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="p-3 bg-dark-800 rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg"
            >
              <ExternalLink size={24} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-primary-500 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
