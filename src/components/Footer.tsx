import React from 'react';
import { motion } from 'framer-motion';
import { FaWordpress, FaShoppingCart, FaEnvelope, FaPhone, FaLinkedin, FaTwitter, FaGithub, FaHeart } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    services: ['Création WordPress', 'E-commerce WooCommerce', 'Développement sur mesure', 'Maintenance & Sécurité', 'Optimisation SEO', 'Migration de site'],
    ressources: ['FAQ', 'Tutoriels WordPress', 'Blog', 'Ressources utiles', 'Politique de confidentialité', 'Mentions légales']
  };

  return (
    <footer className="bg-[#002D62] text-white pt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <motion.div 
              className="flex items-center gap-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-3xl flex gap-1">
                <FaWordpress />
                <FaShoppingCart className="text-[#00AEEF]" />
              </span>
              <div>
                <h3 className="font-bold text-xl">DevWordPress</h3>
                <p className="text-xs text-[#00AEEF]">Freelance France</p>
              </div>
            </motion.div>
            <motion.p 
              className="text-gray-300 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Expert en développement WordPress et WooCommerce, je crée des sites sur mesure adaptés à vos besoins. Basé en France, disponible pour des projets à distance.
            </motion.p>
            <motion.div 
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <motion.a 
                href="#" 
                className="bg-[#00396e] hover:bg-[#00AEEF] p-2 rounded-full transition-all"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaLinkedin />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-[#00396e] hover:bg-[#00AEEF] p-2 rounded-full transition-all"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTwitter />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-[#00396e] hover:bg-[#00AEEF] p-2 rounded-full transition-all"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaGithub />
              </motion.a>
            </motion.div>
          </div>
          
          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-bold text-xl mb-6 relative">
              Services
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-[#00AEEF]"></span>
            </h3>
            <ul className="space-y-3">
              {links.services.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <a href="#" className="text-gray-300 hover:text-[#00AEEF] transition-colors">{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="font-bold text-xl mb-6 relative">
              Ressources
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-[#00AEEF]"></span>
            </h3>
            <ul className="space-y-3">
              {links.ressources.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <a href="#" className="text-gray-300 hover:text-[#00AEEF] transition-colors">{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="font-bold text-xl mb-6 relative">
              Contact
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-[#00AEEF]"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="bg-[#00396e] p-2 rounded-full mt-1">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <a href="mailto:contact@devwordpress.fr" className="text-gray-300 hover:text-[#00AEEF]">contact@devwordpress.fr</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-[#00396e] p-2 rounded-full mt-1">
                  <FaPhone />
                </div>
                <div>
                  <h4 className="font-medium">Téléphone</h4>
                  <a href="tel:+33612345678" className="text-gray-300 hover:text-[#00AEEF]">+33 6 12 34 56 78</a>
                </div>
              </li>
              <motion.li 
                className="mt-6"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href="#contact" className="inline-block bg-[#00AEEF] hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-all">
                  Me contacter
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </div>
        
        <div className="border-t border-[#00396e] mt-12 py-8 text-center">
          <p className="flex items-center justify-center gap-2 text-gray-300 text-sm">
            © {currentYear} DevWordPress Freelance. Tous droits réservés. Conçu avec <FaHeart className="text-[#00AEEF]" /> en France
          </p>
        </div>
      </div>
      
      {/* Back to top button */}
      <motion.a
        href="#accueil"
        className="fixed bottom-6 right-6 bg-[#00AEEF] hover:bg-blue-600 text-white p-3 rounded-full shadow-lg z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.a>
    </footer>
  );
};

export default Footer;
