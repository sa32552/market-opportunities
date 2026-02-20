import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface DashboardProps {
  data: Array<{
    domain: string;
    lossAmount: number;
    marketPotential: {
      totalMarketSize: number;
      growthRate: number;
    };
  }>;
}

const COLORS = ['#0ea5e9', '#a855f7', '#d946ef', '#f472b6', '#fb7185', '#fbbf24'];

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const pieData = data.map((item, index) => ({
    name: item.domain,
    value: item.lossAmount,
    fill: COLORS[index % COLORS.length]
  }));

  const barData = data.map((item, index) => ({
    name: item.domain.split(' ')[0],
    losses: item.lossAmount,
    market: item.marketPotential.totalMarketSize / 1000,
    growth: item.marketPotential.growthRate,
    fill: COLORS[index % COLORS.length]
  }));

  const totalLosses = data.reduce((sum, item) => sum + item.lossAmount, 0);
  const totalMarket = data.reduce((sum, item) => sum + item.marketPotential.totalMarketSize, 0);
  const avgGrowth = data.reduce((sum, item) => sum + item.marketPotential.growthRate, 0) / data.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mb-12"
    >
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="card-glow rounded-2xl p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-300">Pertes Totales</h3>
            <span className="text-3xl">💸</span>
          </div>
          <div className="text-4xl font-bold gradient-text mb-2">
            ${totalLosses.toFixed(1)}T
          </div>
          <p className="text-slate-400 text-sm">Pertes annuelles combinées</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="card-glow rounded-2xl p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-300">Marché Total</h3>
            <span className="text-3xl">📊</span>
          </div>
          <div className="text-4xl font-bold gradient-text mb-2">
            ${(totalMarket / 1000).toFixed(1)}T
          </div>
          <p className="text-slate-400 text-sm">Opportunité de marché combinée</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="card-glow rounded-2xl p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-300">Croissance Moyenne</h3>
            <span className="text-3xl">📈</span>
          </div>
          <div className="text-4xl font-bold gradient-text mb-2">
            {avgGrowth.toFixed(1)}%
          </div>
          <p className="text-slate-400 text-sm">Taux de croissance annuel moyen</p>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card-glow rounded-2xl p-6 backdrop-blur-sm"
        >
          <h3 className="text-xl font-bold mb-6 gradient-text">Répartition des Pertes par Domaine</h3>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }}
                formatter={(value: number) => [`$${value}T`, '']}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card-glow rounded-2xl p-6 backdrop-blur-sm"
        >
          <h3 className="text-xl font-bold mb-6 gradient-text">Comparaison Pertes vs Marché Potentiel</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barData}>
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
              <Bar dataKey="losses" name="Pertes" radius={[8, 8, 0, 0]} fill="#ef4444" />
              <Bar dataKey="market" name="Marché" radius={[8, 8, 0, 0]} fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
