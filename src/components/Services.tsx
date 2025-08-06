import React from 'react';
import { motion } from 'framer-motion';
import { FaWordpress, FaShoppingCart, FaCode, FaMobile, FaChartLine, FaLock } from 'react-icons/fa';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Développement WordPress',
      description: 'Création de sites sur mesure avec WordPress et Elementor, adaptés à vos besoins spécifiques et à votre image de marque.',
      icon: <FaWordpress className="text-5xl text-[#00AEEF] group-hover:text-white transition-colors duration-300" />,
    },
    {
      title: 'E-commerce WooCommerce',
      description: 'Mise en place et personnalisation de boutiques en ligne performantes avec WooCommerce pour maximiser vos ventes.',
      icon: <FaShoppingCart className="text-5xl text-[#00AEEF] group-hover:text-white transition-colors duration-300" />,
    },
    {
      title: 'Développement sur mesure',
      description: 'Création de plugins, hooks et templates personnalisés pour ajouter des fonctionnalités spécifiques à votre site.',
      icon: <FaCode className="text-5xl text-[#00AEEF] group-hover:text-white transition-colors duration-300" />,
    },
    {
      title: 'Responsive Design',
      description: 'Optimisation de votre site pour tous les appareils, garantissant une expérience utilisateur optimale sur mobile et tablette.',
      icon: <FaMobile className="text-5xl text-[#00AEEF] group-hover:text-white transition-colors duration-300" />,
    },
    {
      title: 'SEO & Performance',
      description: "Optimisation technique pour améliorer la vitesse de chargement et le référencement naturel de votre site.",
      icon: <FaChartLine className="text-5xl text-[#00AEEF] group-hover:text-white transition-colors duration-300" />,
    },
    {
      title: 'Maintenance & Sécurité',
      description: 'Protection de votre site contre les failles de sécurité et maintenance régulière pour assurer sa stabilité.',
      icon: <FaLock className="text-5xl text-[#00AEEF] group-hover:text-white transition-colors duration-300" />,
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 70, damping: 10 }
    },
    hover: {
      y: -10,
      transition: { type: "spring" as const, stiffness: 300 }
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 70 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">Mes Services</h2>
          <div className="w-20 h-1 bg-[#00AEEF] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Expertise en développement WordPress et WooCommerce pour créer des sites web performants, sécurisés et optimisés selon vos besoins spécifiques.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-white border border-gray-200 rounded-lg p-8 shadow-lg hover:bg-[#002D62] hover:text-white transition-all duration-300"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#002D62] group-hover:text-white transition-colors duration-300">{service.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-200 transition-colors duration-300">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="#contact"
            className="inline-block bg-[#002D62] hover:bg-[#00AEEF] text-white py-3 px-8 rounded-md font-medium text-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Discuter de votre projet
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
