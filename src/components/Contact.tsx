import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Contact: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 10 }
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 70 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">Contactez-moi</h2>
          <div className="w-20 h-1 bg-[#00AEEF] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Vous avez un projet WordPress ou WooCommerce ? Discutons-en ! Je suis disponible pour répondre à vos questions et vous accompagner dans votre projet digital.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10">
          <motion.div
            className="lg:w-1/2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <form className="space-y-6">
              <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nom</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent"
                    placeholder="Votre email"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">Sujet</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent"
                  placeholder="Sujet de votre message"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5} 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent resize-none"
                  placeholder="Votre message..."
                ></textarea>
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  type="button"
                  className="bg-[#002D62] hover:bg-[#00AEEF] text-white py-3 px-8 rounded-md font-medium text-lg transition-all w-full md:w-auto"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Envoyer le message
                </motion.button>
              </motion.div>
            </form>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 bg-gray-50 p-8 rounded-2xl shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-[#002D62] mb-6">Informations de contact</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#00AEEF] p-3 rounded-full text-white">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#002D62]">Email</h4>
                  <p className="text-gray-600">contact@devwordpress.fr</p>
                  <p className="text-sm text-gray-500 mt-1">Réponse sous 24h</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#00AEEF] p-3 rounded-full text-white">
                  <FaPhone />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#002D62]">Téléphone</h4>
                  <p className="text-gray-600">+33 6 12 34 56 78</p>
                  <p className="text-sm text-gray-500 mt-1">Du lundi au vendredi, 9h-18h</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#00AEEF] p-3 rounded-full text-white">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#002D62]">Localisation</h4>
                  <p className="text-gray-600">Basé en France</p>
                  <p className="text-sm text-gray-500 mt-1">Disponible pour des projets à distance</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <h4 className="font-bold text-lg text-[#002D62] mb-4">Suivez-moi</h4>
              <div className="flex gap-4">
                <motion.a 
                  href="#" 
                  className="bg-gray-200 hover:bg-[#00AEEF] text-gray-600 hover:text-white p-3 rounded-full transition-all"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaLinkedin />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="bg-gray-200 hover:bg-[#00AEEF] text-gray-600 hover:text-white p-3 rounded-full transition-all"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaGithub />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="bg-gray-200 hover:bg-[#00AEEF] text-gray-600 hover:text-white p-3 rounded-full transition-all"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTwitter />
                </motion.a>
              </div>
            </div>

            <div className="mt-10 p-6 bg-[#002D62] rounded-lg text-white">
              <h4 className="font-bold text-xl mb-2">Besoin urgent ?</h4>
              <p className="mb-4">Maintenance d'urgence pour votre site WordPress ou WooCommerce ? Contactez-moi directement.</p>
              <motion.a 
                href="tel:+33612345678" 
                className="inline-flex items-center gap-2 bg-[#00AEEF] py-2 px-4 rounded-md font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPhone /> Appel d'urgence
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
