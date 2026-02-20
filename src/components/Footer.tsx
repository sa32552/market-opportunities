import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-12 px-4 mt-12 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold mb-4 gradient-text">
            Prêt à saisir ces opportunités ?
          </h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Le marché regorge d'opportunités pour ceux qui osent innover et résoudre les problèmes les plus critiques de notre époque.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="bg-gradient-to-r from-primary-500/20 to-primary-600/20 px-6 py-3 rounded-full border border-primary-500/30">
              <span className="text-primary-400 font-semibold">Innovation</span>
            </div>
            <div className="bg-gradient-to-r from-secondary-500/20 to-secondary-600/20 px-6 py-3 rounded-full border border-secondary-500/30">
              <span className="text-secondary-400 font-semibold">Impact</span>
            </div>
            <div className="bg-gradient-to-r from-accent-500/20 to-accent-600/20 px-6 py-3 rounded-full border border-accent-500/30">
              <span className="text-accent-400 font-semibold">Croissance</span>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 mt-8">
            <p className="text-slate-400 text-sm">
              © 2024 Opportunités de Marché. Tous droits réservés.
            </p>
            <p className="text-slate-500 text-xs mt-2">
              Données basées sur des estimations de marché et rapports industriels
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
