import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: 'Boutique Bio en ligne',
      category: 'ecommerce',
      image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=2070&auto=format&fit=crop',
      description: 'Site e-commerce WooCommerce avec paiements sécurisés et gestion avancée des stocks.'
    },
    {
      id: 2,
      title: 'Blog Culinaire',
      category: 'blog',
      image: 'https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=1974&auto=format&fit=crop',
      description: 'Blog WordPress avec fonctionnalités de recherche avancée et catégorisation personnalisée.'
    },
    {
      id: 3,
      title: 'Site Vitrine Agence',
      category: 'vitrine',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop',
      description: 'Site vitrine moderne avec intégration Elementor et animations personnalisées.'
    },
    {
      id: 4,
      title: 'Marketplace Artisanale',
      category: 'ecommerce',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop',
      description: 'Marketplace WooCommerce multi-vendeurs avec commissions personnalisées.'
    },
    {
      id: 5,
      title: 'Site Evenementiel',
      category: 'vitrine',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
      description: 'Site de gestion d\'evenements avec billetterie et QR codes integres.'
    },
    {
      id: 6,
      title: 'Magazine en ligne',
      category: 'blog',
      image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=2070&auto=format&fit=crop',
      description: 'Magazine digital avec abonnement premium et contenu protégé.'
    }
  ];
  
  const categories = [
    { id: 'all', name: 'Tous' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'blog', name: 'Blog & Magazine' },
    { id: 'vitrine', name: 'Site Vitrine' }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  // Animations variants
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

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 70 }
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 70 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">Portfolio</h2>
          <div className="w-20 h-1 bg-[#00AEEF] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez une sélection de mes réalisations WordPress et WooCommerce pour différents secteurs d'activité.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.id 
                  ? 'bg-[#002D62] text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              className="group rounded-xl overflow-hidden shadow-lg bg-white"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div className="relative overflow-hidden h-60">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,45,98,0.8)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-[#00AEEF] text-white text-xs rounded-full uppercase mb-2">
                      {categories.find(cat => cat.id === project.category)?.name}
                    </span>
                    <h3 className="text-white text-xl font-bold">{project.title}</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#002D62] mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
                <motion.a 
                  href="#" 
                  className="inline-block mt-4 text-[#00AEEF] font-medium hover:text-[#002D62]"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Voir le projet →
                </motion.a>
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
          <p className="text-gray-600 mb-6">
            Vous avez un projet similaire à réaliser ?
          </p>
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

export default Portfolio;
