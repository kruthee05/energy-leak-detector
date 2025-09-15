import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
  const navigate = useNavigate();

  const floatingIcons = [
    { icon: '⚡', delay: 0 },
    { icon: '🌱', delay: 1.5 },
    { icon: '🔌', delay: 3 },
    { icon: '🏭', delay: 4.5 }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-teal to-green">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80')`,
          opacity: 0.3
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal/80 to-green/80" />
      
      {/* Floating Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-6xl opacity-20 floating-icon"
          style={{
            top: `${20 + index * 15}%`,
            left: `${10 + index * 20}%`,
            animationDelay: `${item.delay}s`
          }}
          variants={iconVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.2, opacity: 0.4 }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Additional floating icons on the right side */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={`right-${index}`}
          className="absolute text-4xl opacity-15 floating-icon"
          style={{
            top: `${30 + index * 12}%`,
            right: `${15 + index * 15}%`,
            animationDelay: `${item.delay + 2}s`
          }}
          variants={iconVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.1, opacity: 0.3 }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="mb-8"
          variants={itemVariants}
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
            🌱 Energy Leak Detector
          </h1>
          <motion.div
            className="text-2xl md:text-3xl font-light text-white/90"
            variants={itemVariants}
          >
            (Virtual Twin)
          </motion.div>
        </motion.div>

        <motion.p
          className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl leading-relaxed"
          variants={itemVariants}
        >
          Detect overconsumption, save costs, and build a sustainable future.
        </motion.p>

        <motion.div variants={itemVariants}>
          <motion.button
            className="px-12 py-4 bg-white text-teal font-semibold text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
            onClick={() => navigate('/dashboard')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </motion.div>

        {/* Additional decorative elements */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/60 text-sm"
          variants={itemVariants}
        >
          Scroll to explore more features
        </motion.div>
      </motion.div>

      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default WelcomePage;