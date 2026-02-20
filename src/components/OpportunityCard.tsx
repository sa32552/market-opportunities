import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MarketOpportunity, Solution } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

interface OpportunityCardProps {
  opportunity: MarketOpportunity;
  index: number;
}

const COLORS = ['#0ea5e9', '#a855f7', '#d946ef', '#f472b6', '#fb7185', '#fbbf24'];

const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const chartData = [
    {
      name: 'Pertes Actuelles',
      value: opportunity.lossAmount,
      fill: '#ef4444'
    },
    {
      name: 'Marché Potentiel',
      value: opportunity.marketPotential.totalMarketSize / 1000,
      fill: '#0ea5e9'
    }
  ];

  const growthData = Array.from({ length: 5 }, (_, i) => ({
    year: 2024 + i,
    value: opportunity.marketPotential.totalMarketSize * 
           Math.pow(1 + opportunity.marketPotential.growthRate / 100, i)
  }));

  const solutionData = opportunity.solutions.map((solution, i) => ({
    name: solution.title,
    impact: parseInt(solution.expectedImpact.match(/\d+/)?.[0] || '0'),
    fill: COLORS[i % COLORS.length]
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="mb-8"
    >
      <div className="card-glow rounded-2xl p-6 backdrop-blur-sm">
        {/* Card Header */}
        <div 
          className="flex items-start justify-between cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-start gap-4 flex-1">
            <div className="text-5xl">{opportunity.icon}</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 gradient-text">
                {opportunity.domain}
              </h3>
              <p className="text-slate-300 mb-4">{opportunity.description}</p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 px-4 py-2 rounded-lg border border-red-500/30">
                  <span className="text-red-400 font-bold text-lg">
                    ${opportunity.lossAmount}T
                  </span>
                  <span className="text-slate-400 text-sm ml-2">Pertes annuelles</span>
                </div>
                <div className="bg-gradient-to-r from-primary-500/20 to-primary-600/20 px-4 py-2 rounded-lg border border-primary-500/30">
                  <span className="text-primary-400 font-bold text-lg">
                    ${opportunity.marketPotential.totalMarketSize}B
                  </span>
                  <span className="text-slate-400 text-sm ml-2">Marché potentiel</span>
                </div>
                <div className="bg-gradient-to-r from-secondary-500/20 to-secondary-600/20 px-4 py-2 rounded-lg border border-secondary-500/30">
                  <span className="text-secondary-400 font-bold text-lg">
                    {opportunity.marketPotential.growthRate}%
                  </span>
                  <span className="text-slate-400 text-sm ml-2">Croissance annuelle</span>
                </div>
              </div>
            </div>
          </div>
          <motion.button
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>
        </div>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 pt-6 border-t border-slate-700"
            >
              {/* Charts Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Bar Chart */}
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <h4 className="text-lg font-semibold mb-4 text-slate-200">Pertes vs Marché Potentiel</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="name" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1e293b', 
                          border: '1px solid #334155',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => [`$${value}T`, '']}
                      />
                      <Bar dataKey="value" radius={[8, 8, 8, 8]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Line Chart */}
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <h4 className="text-lg font-semibold mb-4 text-slate-200">Projection de Croissance</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="year" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1e293b', 
                          border: '1px solid #334155',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => [`$${(value / 1000).toFixed(1)}T`, '']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#a855f7" 
                        strokeWidth={2}
                        dot={{ fill: '#a855f7', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Solutions Section */}
              <div>
                <h4 className="text-xl font-bold mb-4 gradient-text">Solutions Proposées</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {opportunity.solutions.map((solution) => (
                    <SolutionCard key={solution.id} solution={solution} />
                  ))}
                </div>
              </div>

              {/* Market Potential Details */}
              <div className="mt-8 bg-slate-800/50 rounded-xl p-6">
                <h4 className="text-xl font-bold mb-4 gradient-text">Potentiel du Marché</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="text-lg font-semibold text-slate-300 mb-3">Barrières à l'Entrée</h5>
                    <ul className="space-y-2">
                      {opportunity.marketPotential.barriersToEntry.map((barrier, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-400">
                          <span className="text-red-400">⚠️</span>
                          {barrier}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-lg font-semibold text-slate-300 mb-3">Facteurs Clés de Succès</h5>
                    <ul className="space-y-2">
                      {opportunity.marketPotential.keySuccessFactors.map((factor, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-400">
                          <span className="text-green-400">✓</span>
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const SolutionCard: React.FC<{ solution: Solution }> = ({ solution }) => {
  const impactValue = parseInt(solution.expectedImpact.match(/\d+/)?.[0] || '0');

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-xl p-5 border border-slate-700 hover:border-primary-500/50 transition-all"
    >
      <h5 className="text-lg font-semibold text-white mb-3">{solution.title}</h5>
      <p className="text-slate-300 text-sm mb-4">{solution.description}</p>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-400">Impact Attendu</span>
            <span className="text-primary-400 font-semibold">{solution.expectedImpact}</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${impactValue}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span>⏱️</span>
          <span>Délai: {solution.timeframe}</span>
        </div>

        <div>
          <h6 className="text-sm font-semibold text-slate-300 mb-2">Ressources Requises</h6>
          <div className="flex flex-wrap gap-2">
            {solution.requiredResources.map((resource, i) => (
              <span
                key={i}
                className="bg-slate-700/50 px-3 py-1 rounded-full text-xs text-slate-300"
              >
                {resource}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default OpportunityCard;
