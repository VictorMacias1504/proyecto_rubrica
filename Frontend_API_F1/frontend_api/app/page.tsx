import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-red-800 text-white p-6 shadow-lg">
        <div className="container mx-auto">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">🏎️</div>
            <div>
              <h1 className="text-3xl font-bold">F1 Management Platform</h1>
              <p className="text-red-100 mt-1">Sistema integral de gestión de Fórmula 1</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Bienvenido a la Plataforma F1
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Gestiona pilotos, equipos, circuitos y carreras de la Fórmula 1 desde una sola plataforma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Card Pilotos */}
          <Link href="/drivers" className="block group">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-l-4 border-red-500 group-hover:border-red-600 group-hover:translate-y-[-4px]">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-red-600 text-lg">👤</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Pilotos</h2>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Gestiona la información de los pilotos de F1, estadísticas y equipos.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-red-500 font-medium group-hover:text-red-600 transition-colors">
                  Gestionar pilotos →
                </span>
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
              </div>
            </div>
          </Link>

          {/* Card Equipos */}
          <Link href="/teams" className="block group">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-l-4 border-blue-500 group-hover:border-blue-600 group-hover:translate-y-[-4px]">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-600 text-lg">🏁</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Equipos</h2>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Información de equipos constructores, base técnica y historial.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-blue-500 font-medium group-hover:text-blue-600 transition-colors">
                  Ver equipos →
                </span>
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              </div>
            </div>
          </Link>

          {/* Card Circuitos */}
          <Link href="/circuits" className="block group">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-l-4 border-green-500 group-hover:border-green-600 group-hover:translate-y-[-4px]">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-green-600 text-lg">📍</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Circuitos</h2>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Datos de circuitos alrededor del mundo y récords de vuelta.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-green-500 font-medium group-hover:text-green-600 transition-colors">
                  Explorar circuitos →
                </span>
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              </div>
            </div>
          </Link>

          {/* Card Carreras */}
          <Link href="/races" className="block group">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-l-4 border-purple-500 group-hover:border-purple-600 group-hover:translate-y-[-4px]">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-purple-600 text-lg">🏆</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Carreras</h2>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Calendario, resultados y estadísticas de Grandes Premios.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-purple-500 font-medium group-hover:text-purple-600 transition-colors">
                  Ver calendario →
                </span>
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              </div>
            </div>
          </Link>
        </div>

        {/* Estado del Sistema */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Estado del Sistema</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
              <div>
                <span className="font-medium text-green-800">Backend API</span>
                <p className="text-green-600 text-sm">Conectado - http://localhost:3809</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
              <div>
                <span className="font-medium text-blue-800">Frontend Next.js</span>
                <p className="text-blue-600 text-sm">Ejecutándose correctamente</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-8 mt-12">
        <div className="container mx-auto">
          <div className="text-center">
            <p className="text-lg font-semibold">F1 Management Platform</p>
            <p className="text-gray-400 text-sm mt-2 max-w-2xl mx-auto">
              Sistema desarrollado con Next.js, NestJS y SQLite para la gestión integral de datos de Fórmula 1.
            </p>
            <div className="flex justify-center space-x-6 mt-4 text-gray-300 text-sm">
              <span>Backend: NestJS</span>
              <span>•</span>
              <span>Frontend: Next.js</span>
              <span>•</span>
              <span>Base de datos: SQLite</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}