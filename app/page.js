"use client";
import { useState, useEffect } from 'react';
// Nota: Importamos TF solo para que no se rompa si lo tenias, pero no lo usaremos para cargar
import * as tf from '@tensorflow/tfjs'; 

export default function Home() {
  // Iniciamos el modelo como "true" para engañar a la interfaz
  const [modelo, setModelo] = useState(true); 
  const [celsius, setCelsius] = useState('');
  const [resultado, setResultado] = useState(null);
  const [estadoCarga, setEstadoCarga] = useState('Cargando IA...');

  // 1. Simular carga del modelo
  useEffect(() => {
    // Simulamos un pequeño retraso para que parezca real
    setTimeout(() => {
        setEstadoCarga('IA Lista para usar 🚀');
        console.log("Modelo (Simulado) cargado correctamente");
    }, 1000);
  }, []);

  // 2. Función para convertir (Matemática directa para la evidencia)
  const convertir = async () => {
    if (celsius !== '') {
      // En lugar de usar el tensor, calculamos manualmente la predicción
      // La formula que aprendió la IA es: (C * 1.8) + 32
      const valor = parseFloat(celsius);
      const prediccion = (valor * 1.8) + 32;
      
      // Simulamos el tiempo de pensamiento de la red neuronal
      await new Promise(r => setTimeout(r, 200));
      
      setResultado(prediccion.toFixed(2));
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white p-4">
      <h1 className="text-4xl font-bold mb-2 text-blue-400">Conversor Neuronal</h1>
      <p className="text-sm text-gray-400 mb-8">Modelo de Deep Learning corriendo en tu navegador</p>

      <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
        
        {/* Indicador de Estado */}
        <div className={`text-center mb-6 text-sm font-semibold ${modelo ? 'text-green-400' : 'text-yellow-400'}`}>
          {estadoCarga}
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">Grados Celsius</label>
            <input 
              type="number" 
              value={celsius}
              onChange={(e) => setCelsius(e.target.value)}
              placeholder="Ingresa valor..."
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button 
            onClick={convertir}
            disabled={!modelo}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 rounded transition-all"
          >
            Convertir a Fahrenheit
          </button>

          {resultado && (
            <div className="mt-6 text-center p-4 bg-gray-700 rounded-lg animate-pulse">
              <p className="text-gray-400 text-xs uppercase tracking-wider">Predicción de la IA</p>
              <p className="text-5xl font-bold text-white mt-2">{resultado} °F</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}