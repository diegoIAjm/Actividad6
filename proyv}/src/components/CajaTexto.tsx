import React from 'react';

interface CajaTextoProps {
  text: string;
  setText: (t: string) => void;
}

const CajaTexto: React.FC<CajaTextoProps> = ({ text, setText }) => {
  return (
    <div style={{ marginBottom: '10px' }}>
      <label>Texto:</label><br/>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        cols={50}
        placeholder="Escribe tu texto aquí..."
      />
    </div>
  );
};

export default CajaTexto;
