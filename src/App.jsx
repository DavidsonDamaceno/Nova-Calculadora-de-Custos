import React, { useState } from 'react';
import Menu from './components/Menu';
import Fracionado from './components/Fracionado';
import MaoDeObra from './components/MaoDeObra';
import Lucro from './components/Lucro';
import LucroDespesas from './components/LucroDespesas';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('menu');

  const handleSelectOption = (option) => {
    setCurrentView(option);
  };

  const handleBack = () => {
    setCurrentView('menu');
  };

  return (
    <div className="app">
      {currentView === 'menu' && <Menu onSelectOption={handleSelectOption} />}
      {currentView === 'fracionado' && <Fracionado onBack={handleBack} />}
      {currentView === 'maoDeObra' && <MaoDeObra onBack={handleBack} />}
      {currentView === 'lucro' && <Lucro onBack={handleBack} />}
      {currentView === 'lucroDespesas' && <LucroDespesas onBack={handleBack} />}
    </div>
  );
}

export default App;
