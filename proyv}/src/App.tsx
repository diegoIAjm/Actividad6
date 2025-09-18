import React, { useState } from 'react';
import './App.css';
import SumForm from './components/SumForm';
import Result from './components/result';
import TextInput from './components/CajaTexto';
import BuscarPalabra from './components/BuscarPalabra';

const App: React.FC = () => {
  const [calcResult, setCalcResult] = useState<number>(0);
  const [text, setText] = useState('');
  const [searchResult, setSearchResult] = useState('');

  return (
    <div style={{ padding: '20px' }}>
      {/* Calculadora */}
      <h1>Calculadora</h1>
      <SumForm onSum={setCalcResult} />
      <Result value={calcResult} />

      <hr style={{ margin: '20px 0' }} />

      {/* Búsqueda de palabra */}
      <h1>Buscar palabra en un texto</h1>
      <TextInput text={text} setText={setText} />
      <BuscarPalabra text={text} setResult={setSearchResult} />
      <Result value={searchResult} /> {/* ahora funciona sin any */}
    </div>
  );
};

export default App;
