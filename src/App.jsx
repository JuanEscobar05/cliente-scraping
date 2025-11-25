import { useState, useEffect } from 'react';
import { Trophy, Globe, Star } from 'lucide-react';

// Códigos ISO de países para las banderas
const countryFlags = {
  'Spain': 'es',
  'Argentina': 'ar',
  'France': 'fr',
  'England': 'gb-eng',
  'Brazil': 'br',
  'Portugal': 'pt',
  'Netherlands': 'nl',
  'Belgium': 'be',
  'Germany': 'de',
  'Croatia': 'hr',
  'Morocco': 'ma',
  'Italy': 'it',
  'Colombia': 'co',
  'United States': 'us',
  'Mexico': 'mx',
  'Uruguay': 'uy',
  'Switzerland': 'ch',
  'Japan': 'jp',
  'Senegal': 'sn',
  'Iran': 'ir',
  'Denmark': 'dk',
  'Australia': 'au',
  'Poland': 'pl',
  'South Korea': 'kr',
  'Canada': 'ca',
  'Turkey': 'tr',
  'Ecuador': 'ec',
  'Ukraine': 'ua',
  'Austria': 'at',
  'Chile': 'cl',
  'Sweden': 'se',
  'Egypt': 'eg',
  'Peru': 'pe',
  'Algeria': 'dz',
  'Nigeria': 'ng',
  'Cameroon': 'cm',
  'Ghana': 'gh',
  'Tunisia': 'tn',
  'Costa Rica': 'cr',
  'Russia': 'ru',
  'Norway': 'no',
  'Czech Republic': 'cz',
  'Scotland': 'gb-sct',
  'Wales': 'gb-wls',
  'Serbia': 'rs',
  'Hungary': 'hu',
  'Greece': 'gr',
  'Romania': 'ro',
  'Slovakia': 'sk',
  'Republic of Ireland': 'ie',
  'Venezuela': 've',
  'Paraguay': 'py',
  'Panama': 'pa'
};

const App = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getMedalColor = (ranking) => {
    if (ranking === 1) return 'from-yellow-400 to-yellow-600';
    if (ranking === 2) return 'from-gray-300 to-gray-500';
    if (ranking === 3) return 'from-amber-600 to-amber-800';
    return 'from-blue-500 to-blue-700';
  };

  const getCardBorder = (ranking) => {
    if (ranking === 1) return 'border-yellow-400 shadow-yellow-200';
    if (ranking === 2) return 'border-gray-400 shadow-gray-200';
    if (ranking === 3) return 'border-amber-600 shadow-amber-200';
    return 'border-blue-300 shadow-blue-100';
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // URL de tu API
      const response = await fetch('http://localhost:8000/ranking');
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudieron cargar los datos`);
      }
      
      const data = await response.json();
      
      // Ajusta según la estructura de tu API
      // Si tu API devuelve { items: [...] }
      const items = data.items || data;
      
      console.log('Datos recibidos:', items);
      console.log('Primer país:', items[0]);
      console.log('Nombre del país:', items[0].pais);
      console.log('Código bandera:', countryFlags[items[0].pais]);
      
      if (!items || items.length === 0) {
        throw new Error('No se encontraron países en la respuesta');
      }
      
      setCountries(items);
      setLoading(false);
    } catch (err) {
      console.error('Error al cargar datos:', err);
      setError(err.message);
      setLoading(false);
      setCountries([]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700">Cargando rankings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-12 px-4">
      <div className="max-w-7xl mx-auto mb-12">
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 rounded-2xl shadow-2xl p-8 text-white">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Trophy size={48} />
            <h1 className="text-5xl font-bold">⚽ FIFA World Rankings</h1>
            <Trophy size={48} />
          </div>
          <p className="text-center text-xl opacity-90">
            Top 20 Mejores Selecciones del Mundo
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Globe size={20} />
            <p className="text-sm opacity-80">Clasificación Mundial de Fútbol</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="max-w-7xl mx-auto mb-8 bg-red-100 border-l-4 border-red-500 p-4 rounded">
          <p className="text-red-700 font-semibold">❌ Error: {error}</p>
          <p className="text-red-600 text-sm mt-2">Verifica que la URL de tu API esté correcta y que el servidor esté funcionando.</p>
        </div>
      )}

      {!loading && countries.length === 0 && !error && (
        <div className="max-w-7xl mx-auto mb-8 bg-blue-100 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-blue-700 font-semibold">ℹ️ No hay datos disponibles</p>
          <p className="text-blue-600 text-sm mt-2">Configura la URL de tu API en el código.</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {countries.slice(0, 20).map((country, index) => (
          <div 
            key={country.rango}
            className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${getCardBorder(country.rango)} overflow-hidden`}
          >
            <div className={`bg-gradient-to-r ${getMedalColor(country.rango)} p-4 flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl">
                  #{country.rango}
                </div>
                {country.rango <= 3 && (
                  <Trophy className="text-white" size={24} />
                )}
              </div>
              <Star className="text-white" size={20} />
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-center mb-4">
                {countryFlags[country.pais] ? (
                  <img 
                    src={`https://flagcdn.com/w160/${countryFlags[country.pais]}.png`}
                    alt={`${country.pais} flag`}
                    className="w-24 h-16 object-cover rounded shadow-md"
                  />
                ) : (
                  <Globe size={64} className="text-gray-400" />
                )}
              </div>
              
              <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">
                {country.pais}
              </h3>
              
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 mt-4">
                <p className="text-sm text-gray-600 text-center mb-1">Puntos FIFA</p>
                <p className="text-3xl font-bold text-center text-blue-600">
                  {parseFloat(country.puntos).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-12 text-center text-gray-600">
        <p className="text-sm">🏆 Actualizado con los últimos datos FIFA</p>
      </div>
    </div>
  );
};

export default App;