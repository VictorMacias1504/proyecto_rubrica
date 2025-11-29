'use client'; // 👈 Esto es necesario porque usaremos hooks (useState, useEffect)

import { useState, useEffect } from 'react';
import { Driver, apiService } from '../../../lib/api';

export default function DriversList() {

  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        setLoading(true);
        
        const response = await apiService.getDrivers();
        
        setDrivers(response.data);
        setError(null);
      } catch (err) {
        
        setError('Error al cargar los pilotos');
        console.error('Error fetching drivers:', err);
      } finally {
        
        setLoading(false);
      }
    };

    fetchDrivers();
  }, []); 

  
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
        <span className="ml-3 text-gray-600">Cargando pilotos...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="text-red-600 text-lg mb-2">⚠️ Error</div>
        <p className="text-red-700">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
        >
          Reintentar
        </button>
      </div>
    );
  }

  // 📝 EXPLICACIÓN: Renderizado de la lista de pilotos
  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Lista de Pilotos ({drivers.length})
        </h2>
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
          + Agregar Piloto
        </button>
      </div>

      {/* Grid de pilotos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map((driver) => (
          <div
            key={driver.id}
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            {/* Header de la tarjeta */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {driver.name}
                </h3>
                <p className="text-red-600 font-medium">{driver.team}</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 text-sm">👤</span>
              </div>
            </div>

            {/* Información del piloto */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">País:</span>
                <span className="font-medium">🇺🇳 {driver.country}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Campeonatos:</span>
                <span className="font-medium text-yellow-600">
                  {driver.championships} 🏆
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Victorias:</span>
                <span className="font-medium text-green-600">
                  {driver.race_wins} 🏁
                </span>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex space-x-2 mt-4 pt-4 border-t border-gray-100">
              <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded text-sm hover:bg-gray-200 transition-colors">
                Editar
              </button>
              <button className="flex-1 bg-red-50 text-red-600 py-2 px-3 rounded text-sm hover:bg-red-100 transition-colors">
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mensaje si no hay pilotos */}
      {drivers.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <div className="text-6xl mb-4">🏎️</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No hay pilotos registrados
          </h3>
          <p className="text-gray-500 mb-4">
            Comienza agregando el primer piloto a la base de datos.
          </p>
          <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors">
            Agregar Primer Piloto
          </button>
        </div>
      )}
    </div>
  );
}