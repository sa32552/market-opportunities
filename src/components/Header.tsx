import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <header className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-8 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="gradient-text">Opportunités de Marché</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-6">
            Découvrez les domaines où des <span className="text-primary-400 font-semibold">trillions</span> sont en jeu
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
            <div className="bg-gradient-to-r from-primary-500/20 to-primary-600/20 px-6 py-3 rounded-full border border-primary-500/30">
              <span className="text-primary-400 font-bold">6</span> Domaines Clés
            </div>
            <div className="bg-gradient-to-r from-secondary-500/20 to-secondary-600/20 px-6 py-3 rounded-full border border-secondary-500/30">
              <span className="text-secondary-400 font-bold">12</span> Solutions Innovantes
            </div>
            <div className="bg-gradient-to-r from-accent-500/20 to-accent-600/20 px-6 py-3 rounded-full border border-accent-500/30">
              <span className="text-accent-400 font-bold">15.8</span> Trillions en Jeu
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
