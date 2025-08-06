import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight, FaStar } from 'react-icons/fa';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sophie Laurent',
      position: 'Fondatrice, BioConcept',
      image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=2070&auto=format&fit=crop',
      content: "Notre boutique en ligne est désormais un véritable atout commercial grâce à l'expertise WordPress et WooCommerce. La refonte a été rapide, professionnelle et le résultat est exactement ce que nous espérions. Les ventes ont augmenté de 30% dès le premier mois !",
      rating: 5
    },
    {
      id: 2,
      name: 'Thomas Girard',
      position: 'Directeur Marketing, Agence Digitale',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
      content: "Nous avons collaboré sur plusieurs projets clients et je suis toujours impressionné par la qualité du travail fourni. Les sites sont rapides, optimisés pour le SEO et respectent toutes les bonnes pratiques. Une ressource précieuse pour notre agence !",
      rating: 5
    },
    {
      id: 3,
      name: 'Marie Dupont',
      position: 'Blogueuse Culinaire',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
      content: "Mon blog a été transformé avec une interface intuitive et des fonctionnalités sur mesure qui m'aident à gérer efficacement mon contenu. Les temps de chargement sont excellents et mes lecteurs adorent la nouvelle expérience !",
      rating: 5
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const slideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      x: -50,
      transition: { duration: 0.5, ease: "easeIn" }
    }
  };

  const handleDotClick = (index: number) => {
    setCurrentTestimonial(index);
  };

  return (
    <section id="temoignages" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 70 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">Témoignages Clients</h2>
          <div className="w-20 h-1 bg-[#00AEEF] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez ce que mes clients disent de leur expérience et des résultats obtenus grâce à mon expertise WordPress et WooCommerce.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -top-10 left-0 text-7xl text-[#00AEEF] opacity-20">
            <FaQuoteLeft />
          </div>
          <div className="absolute -bottom-10 right-0 text-7xl text-[#00AEEF] opacity-20">
            <FaQuoteRight />
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative z-10">
            <motion.div
              key={testimonials[currentTestimonial].id}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={slideVariants}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/3">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full overflow-hidden mx-auto border-4 border-[#00AEEF]">
                      <img 
                        src={testimonials[currentTestimonial].image}
                        alt={testimonials[currentTestimonial].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <motion.div 
                      className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-[#002D62] text-white px-4 py-1 rounded-full text-sm"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      {testimonials[currentTestimonial].position}
                    </motion.div>
                  </div>
                </div>
                <div className="md:w-2/3 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-2">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <motion.span 
                        key={i} 
                        className="text-yellow-400"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                      >
                        <FaStar />
                      </motion.span>
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-6 text-lg">"{testimonials[currentTestimonial].content}"</p>
                  <h4 className="font-bold text-xl text-[#002D62]">{testimonials[currentTestimonial].name}</h4>
                </div>
              </div>
            </motion.div>
            
            <div className="flex justify-center mt-8 gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-3 h-3 rounded-full ${index === currentTestimonial ? 'bg-[#00AEEF]' : 'bg-gray-300'}`}
                  whileHover={{ scale: 1.5 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-600 mb-6">
            Rejoignez mes clients satisfaits et concrétisez votre projet digital !
          </p>
          <motion.a
            href="#contact"
            className="inline-block bg-[#002D62] hover:bg-[#00AEEF] text-white py-3 px-8 rounded-md font-medium text-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Demander un devis gratuit
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
