import React from 'react';
import Calculator from './components/Calculator';

function App() {
  console.log('Rendering App component');
  
  return (
    <div className="band-fee-calc-container">
      <main className="band-fee-calc-main">
        <h2 className="text-4xl font-bold text-blue-800 mb-6 pt-4 text-center">Band Fee Calculator</h2>
        <Calculator />
      </main>
    </div>
  );
}

export default App;