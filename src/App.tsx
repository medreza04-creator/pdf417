import { useEffect, useRef, useState } from 'react';
import bwipjs from 'bwip-js/browser';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [text, setText] = useState('Hello, PDF417!');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    try {
      bwipjs.toCanvas(canvasRef.current, {
        bcid: 'pdf417',
        text,
        scale: 3,
        includetext: false,
      });
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to render barcode');
    }
  }, [text]);

  return (
    <main className="app">
      <h1>PDF417 Barcode Generator</h1>
      <label htmlFor="data">Data</label>
      <textarea
        id="data"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
      />
      <div className="barcode">
        <canvas ref={canvasRef} />
      </div>
      {error && <p className="error">{error}</p>}
    </main>
  );
}
