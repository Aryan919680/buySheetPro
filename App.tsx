import React, { useState } from 'react';
import { BuySheet } from './types';
import Dashboard from './components/Dashboard';
import BuySheetForm from './components/BuySheetForm';
import Header from './components/Header';
import { createNewBuySheet } from './services/localStorageService';

type View = 'dashboard' | 'form';

const App: React.FC = () => {
  const [view, setView] = useState<View>('dashboard');
  const [activeBuySheet, setActiveBuySheet] = useState<BuySheet | null>(null);

  const handleNewSheet = () => {
    const newSheet = createNewBuySheet();
    setActiveBuySheet(newSheet);
    setView('form');
  };
  
  const handleOpenSheet = (sheet: BuySheet) => {
    setActiveBuySheet(sheet);
    setView('form');
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setActiveBuySheet(null);
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200">
      <Header />
      <main className="max-w-4xl mx-auto p-4 md:p-6">
        {view === 'dashboard' ? (
          <Dashboard onNewSheet={handleNewSheet} onOpenSheet={handleOpenSheet} />
        ) : activeBuySheet ? (
          <BuySheetForm 
            buySheet={activeBuySheet}
            onBack={handleBackToDashboard} 
          />
        ) : (
           <Dashboard onNewSheet={handleNewSheet} onOpenSheet={handleOpenSheet} />
        )}
      </main>
    </div>
  );
};

export default App;
