import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import OpportunityCard from './components/OpportunityCard';
import Footer from './components/Footer';
import { marketOpportunities } from './data/marketData';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Dashboard data={marketOpportunities} />

        <div className="space-y-8">
          {marketOpportunities.map((opportunity, index) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              index={index}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
