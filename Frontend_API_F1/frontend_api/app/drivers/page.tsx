import Link from 'next/link';
import DriversList from './components/DriversList';

export default function DriversPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header de navegación */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo y título */}
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 text-red-600 hover:text-red-700">
                <span>🏠</span>
                <span className="font-medium">Inicio</span>
              </Link>
              <span className="text-gray-300">/</span>
              <h1 className="text-2xl font-bold text-gray-800">Gestión de Pilotos</h1>
            </div>

            {/* Navegación entre módulos */}
            <nav className="flex space-x-1">
              <Link href="/drivers" className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium">
                Pilotos
              </Link>
              <Link href="/teams" className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                Equipos
              </Link>
              <Link href="/circuits" className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                Circuitos
              </Link>
              <Link href="/races" className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                Carreras
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="container mx-auto px-6 py-8">
        {/* Panel de información */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl text-white p-6 mb-8 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">🏎️ Pilotos de Fórmula 1</h2>
              <p className="text-red-100 max-w-2xl">
                Gestiona toda la información de los pilotos: estadísticas, equipos actuales, 
                campeonatos y victorias. Mantén actualizada la base de datos de la F1.
              </p>
            </div>
            <div className="text-6xl opacity-20">👤</div>
          </div>
        </div>

        {/* Componente de lista de pilotos */}
        <DriversList />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-6 py-4 text-center text-gray-600">
          <p>Sistema de Gestión F1 - Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
}