import React, { useState } from 'react';

interface BuscarPalabraProps {
  text: string;
  setResult: (r: string) => void;
}

const BuscarPalabra: React.FC<BuscarPalabraProps> = ({ text, setResult }) => {
  const [word, setWord] = useState('');

  const searchWord = (e: React.FormEvent) => {
    e.preventDefault();

    // 1️⃣ Separar palabras y limpiar signos
    const wordsOriginal = text
      .split(/\s+/)
      .map(w => w.replace(/[.,!?]/g, '').toLowerCase());

    // 2️⃣ Preparar arreglo ordenado para la binaria
    const wordsSorted = [...wordsOriginal].sort();

    const target = word.toLowerCase();

    // 3️⃣ Búsqueda binaria
    let left = 0;
    let right = wordsSorted.length - 1;
    let found = false;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (wordsSorted[mid] === target) {
        found = true;
        break;
      } else if (wordsSorted[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    // 4️⃣ Sacar la posición real en el texto original
    if (found) {
      const posOriginal = wordsOriginal.indexOf(target); // primera coincidencia
      setResult(`La palabra "${word}" se encontró en la posición ${posOriginal + 1}.`);
    } else {
      setResult(`La palabra "${word}" no se encontró.`);
    }
  };

  return (
    <form onSubmit={searchWord} style={{ marginBottom: '10px' }}>
      <label>Palabra a buscar:</label><br/>
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Palabra"
      />
      <button type="submit" style={{ marginLeft: '10px' }}>Buscar</button>
    </form>
  );
};

export default BuscarPalabra;
