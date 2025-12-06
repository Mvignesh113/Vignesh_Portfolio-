import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Phone, ExternalLink, Code2, Sparkles } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main rotating orbs */}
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

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-400/30 rounded-full"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Glowing stars */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute text-accent-400/40"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
          >
            <Sparkles size={16} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Floating Badge */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600/20 border border-primary-500/50 rounded-full mb-6 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Code2 size={18} className="text-primary-400" />
            </motion.div>
            <span className="text-primary-300 text-sm font-medium">Available for Opportunities</span>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-accent-400 rounded-full"
            />
          </motion.div>

          {/* Name with Wave Effect */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-4"
          >
            {['M', '.', ' ', 'V', 'I', 'G', 'N', 'E', 'S', 'H'].map((letter, index) => (
              <motion.span
                key={index}
                className="inline-block text-gradient glow-effect"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: 'easeOut',
                }}
                whileHover={{
                  y: -10,
                  scale: 1.1,
                  transition: { duration: 0.2 },
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.h1>

          {/* Title with Glowing Effect */}
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold mb-6 relative inline-block"
          >
            <motion.span
              className="relative z-10 text-primary-400"
              animate={{
                textShadow: [
                  '0 0 20px rgba(14, 165, 233, 0.5)',
                  '0 0 30px rgba(14, 165, 233, 0.7)',
                  '0 0 20px rgba(14, 165, 233, 0.5)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Software Developer & RPA Developer
            </motion.span>
            <motion.div
              className="absolute -inset-2 bg-gradient-to-r from-primary-600/20 to-accent-500/20 rounded-lg blur-xl"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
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
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, x: 5 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
              >
                <MapPin size={18} className="text-accent-400" />
              </motion.div>
              <span>Tenkasi</span>
            </motion.div>
            
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, x: 5 }}
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <Mail size={18} className="text-accent-400" />
              </motion.div>
              <a href="mailto:vingesh820@gmail.com" className="hover:text-accent-400 transition-colors">
                vingesh820@gmail.com
              </a>
            </motion.div>
            
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, x: 5 }}
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <Phone size={18} className="text-accent-400" />
              </motion.div>
              <span>+91 6379415381</span>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg font-semibold shadow-lg shadow-primary-600/50 hover:shadow-primary-600/70 transition-all duration-300 overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
              <span className="relative z-10">Get In Touch</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-400 opacity-0 group-hover:opacity-20 transition-opacity"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.a>
            
            <motion.a
              href="/assets/vignesh.pdf"
              download
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-4 border-2 border-accent-500 text-accent-400 rounded-lg font-semibold hover:bg-accent-500 hover:text-white transition-all duration-300 flex items-center gap-2 overflow-hidden group"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 opacity-0 group-hover:opacity-10"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent-400 via-primary-400 to-accent-400" />
              </motion.div>
              <span className="relative z-10">Download CV</span>
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ExternalLink size={18} />
              </motion.div>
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
              whileHover={{ scale: 1.2, rotate: 5, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-3 bg-dark-800 rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg group"
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 to-accent-500 opacity-0 group-hover:opacity-20 blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <Github size={24} className="relative z-10" />
              <motion.div
                className="absolute -inset-1 rounded-full border-2 border-primary-500 opacity-0 group-hover:opacity-100"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.a>
            
            <motion.a
              href="https://www.linkedin.com/in/vignesh-m-024a4b30b/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-3 bg-dark-800 rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg group"
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-20 blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <Linkedin size={24} className="relative z-10" />
              <motion.div
                className="absolute -inset-1 rounded-full border-2 border-blue-500 opacity-0 group-hover:opacity-100"
                animate={{ scale: [1, 1.1, 1], rotate: [0, -180, -360] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.a>
            
            <motion.a
              href="https://vignesh-portfollio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-3 bg-dark-800 rounded-full hover:bg-primary-700 transition-all duration-300 shadow-lg group"
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-600 to-emerald-500 opacity-0 group-hover:opacity-20 blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
              <ExternalLink size={24} className="relative z-10" />
              <motion.div
                className="absolute -inset-1 rounded-full border-2 border-accent-500 opacity-0 group-hover:opacity-100"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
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
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center cursor-pointer"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary-400"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {/* Scrolling dot */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-primary-500 rounded-full mt-2 shadow-lg shadow-primary-500/50"
          />
        </motion.div>
        
        {/* Text hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="text-xs text-gray-500 mt-2 text-center"
        >
          Scroll
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero;