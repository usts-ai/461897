import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skills = [
    { name: 'WordPress', percentage: 95 },
    { name: 'WooCommerce', percentage: 92 },
    { name: 'PHP', percentage: 88 },
    { name: 'Elementor', percentage: 95 },
    { name: 'HTML/CSS', percentage: 90 },
    { name: 'JavaScript/jQuery', percentage: 85 },
    { name: 'Optimisation SEO', percentage: 87 },
    { name: 'Performance Web', percentage: 90 },
  ];

  return (
    <section id="competences" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 70 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">Mes Compétences</h2>
          <div className="w-20 h-1 bg-[#00AEEF] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Une expertise technique complète dans l'écosystème WordPress pour répondre efficacement à tous vos besoins de développement web.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="mb-6"
            >
              <div className="flex justify-between mb-2">
                <span className="text-lg font-medium text-[#002D62]">{skill.name}</span>
                <span className="text-lg font-medium text-[#00AEEF]">{skill.percentage}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#002D62] to-[#00AEEF] rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 bg-white rounded-2xl shadow-xl p-6 md:p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#002D62] to-[#00AEEF]"></div>
          <h3 className="text-2xl md:text-3xl font-bold text-[#002D62] mb-4">Technologies & Outils</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {['WordPress', 'WooCommerce', 'Elementor', 'PHP', 'MySQL', 'HTML/CSS', 'JavaScript', 'jQuery', 'ACF', 'WPML', 'Yoast SEO', 'Polylang'].map((tech, index) => (
              <motion.div 
                key={index}
                className="bg-gray-50 px-4 py-3 rounded-lg text-center"
                whileHover={{ scale: 1.05, backgroundColor: "#f0f9ff" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
