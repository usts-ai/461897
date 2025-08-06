import React from 'react';
import { motion } from 'framer-motion';
import { FaWordpress, FaShoppingCart, FaCode, FaServer } from 'react-icons/fa';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 10 }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 200, delay: 0.2 }
    },
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: { type: "spring" as const, stiffness: 300 }
    }
  };

  return (
    <section id="accueil" className="relative pt-20 md:pt-0 min-h-screen bg-gradient-to-b from-[#002D62] to-[#001A3A] flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 opacity-10 text-[120px] text-white">
          <FaWordpress />
        </div>
        <div className="absolute bottom-10 right-10 opacity-10 text-[120px] text-white">
          <FaShoppingCart />
        </div>
        <div className="absolute top-1/2 left-1/4 opacity-5 text-[80px] text-white">
          <FaCode />
        </div>
        <div className="absolute top-1/3 right-1/4 opacity-5 text-[80px] text-white">
          <FaServer />
        </div>
        
        {/* Animated circles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#00AEEF] opacity-5"
            style={{
              width: Math.random() * 300 + 50,
              height: Math.random() * 300 + 50,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 z-10 py-10">
        <motion.div
          className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="lg:w-1/2" variants={itemVariants}>
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
              variants={itemVariants}
            >
              Développeur <span className="text-[#00AEEF]">WordPress</span> & <span className="text-[#00AEEF]">WooCommerce</span> Freelance
            </motion.h2>
            
            <motion.p 
              className="text-lg text-gray-300 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              Création sur mesure, optimisation et maintenance de sites WordPress et boutiques WooCommerce. Expertise en développement de fonctionnalités personnalisées, intégration avancée et optimisation technique.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.a
                href="#contact"
                className="bg-[#00AEEF] hover:bg-blue-600 text-white px-6 py-3 rounded-md font-medium text-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Démarrer un projet
              </motion.a>
              <motion.a
                href="#services"
                className="border-2 border-white text-white px-6 py-3 rounded-md font-medium text-lg transition-all"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
              >
                Découvrir mes services
              </motion.a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2 relative"
            variants={itemVariants}
          >
            <motion.div
              className="relative z-10 p-4 rounded-2xl overflow-hidden shadow-xl"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop" 
                alt="Développeur WordPress travaillant sur du code" 
                className="rounded-2xl shadow-lg w-full object-cover"
              />
              
              {/* Floating tech icons */}
              <motion.div
                className="absolute -top-5 -right-5 bg-white p-4 rounded-full shadow-lg text-[#002D62] text-3xl"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaWordpress />
              </motion.div>
              
              <motion.div
                className="absolute -bottom-5 -left-5 bg-white p-4 rounded-full shadow-lg text-[#00AEEF] text-3xl"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaShoppingCart />
              </motion.div>
              
              <motion.div
                className="absolute top-1/2 -left-7 bg-white p-3 rounded-full shadow-lg text-[#002D62] text-2xl"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaCode />
              </motion.div>
              
              <motion.div
                className="absolute top-1/4 -right-7 bg-white p-3 rounded-full shadow-lg text-[#00AEEF] text-2xl"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaServer />
              </motion.div>
            </motion.div>
            
            {/* Background gradient effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur-xl opacity-30 -z-10"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
