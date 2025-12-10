import { useState } from 'react';
import { Pill, AlertTriangle, Search, Info } from 'lucide-react';

type Medication = {
  id: string;
  name: string;
  genericName: string;
  uses: string[];
  dosage: string;
  warnings: string[];
  category: 'analgesico' | 'antipiretico' | 'antigripal' | 'digestivo';
};

export function MedicationGuide() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const medications: Medication[] = [
    {
      id: '1',
      name: 'Paracetamol',
      genericName: 'Acetaminofén',
      category: 'analgesico',
      uses: ['Dolor de cabeza', 'Dolor muscular', 'Fiebre', 'Dolor dental'],
      dosage: '500-1000mg cada 6-8 horas. Máximo 4g al día.',
      warnings: [
        'No tomar con alcohol',
        'No exceder la dosis máxima diaria',
        'Consultar si tienes problemas hepáticos',
      ],
    },
    {
      id: '2',
      name: 'Ibuprofeno',
      genericName: 'Ibuprofeno',
      category: 'analgesico',
      uses: ['Dolor de cabeza', 'Dolor menstrual', 'Dolor muscular', 'Inflamación', 'Fiebre'],
      dosage: '400mg cada 6-8 horas con alimentos. Máximo 1200mg al día.',
      warnings: [
        'Tomar siempre con alimentos',
        'No usar si tienes úlcera gástrica',
        'No mezclar con aspirina',
        'Evitar si tienes problemas renales',
      ],
    },
    {
      id: '3',
      name: 'Omeprazol',
      genericName: 'Omeprazol',
      category: 'digestivo',
      uses: ['Acidez estomacal', 'Gastritis', 'Reflujo'],
      dosage: '20mg en ayunas, 30 minutos antes del desayuno.',
      warnings: [
        'Tomar en ayunas para mejor absorción',
        'No usar por más de 14 días sin consultar',
        'Puede reducir absorción de vitamina B12',
      ],
    },
    {
      id: '4',
      name: 'Sales de Rehidratación',
      genericName: 'Electrolitos orales',
      category: 'digestivo',
      uses: ['Diarrea', 'Vómitos', 'Deshidratación leve'],
      dosage: '1 sobre disuelto en 1 litro de agua. Beber a lo largo del día.',
      warnings: [
        'Preparar solo con agua limpia',
        'No agregar azúcar adicional',
        'Consultar si diarrea dura más de 2 días',
      ],
    },
    {
      id: '5',
      name: 'Loratadina',
      genericName: 'Loratadina',
      category: 'antigripal',
      uses: ['Alergias', 'Rinitis', 'Picazón', 'Estornudos'],
      dosage: '10mg una vez al día.',
      warnings: [
        'Puede causar somnolencia en algunas personas',
        'No mezclar con alcohol',
        'Evitar conducir si causa sueño',
      ],
    },
    {
      id: '6',
      name: 'Miel con Limón',
      genericName: 'Remedio natural',
      category: 'antigripal',
      uses: ['Tos seca', 'Dolor de garganta', 'Irritación de garganta'],
      dosage: '1-2 cucharadas cada 3-4 horas según necesidad.',
      warnings: [
        'No dar a menores de 1 año',
        'Complementar con hidratación',
        'Si persiste más de 5 días, consultar',
      ],
    },
  ];

  const categories = [
    { id: 'all', label: 'Todos', color: 'gray' },
    { id: 'analgesico', label: 'Analgésicos', color: 'blue' },
    { id: 'antipiretico', label: 'Antipiréticos', color: 'red' },
    { id: 'antigripal', label: 'Antigripa les', color: 'green' },
    { id: 'digestivo', label: 'Digestivos', color: 'orange' },
  ];

  const filteredMedications = medications.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.uses.some(use => use.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || med.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <Pill className="w-10 h-10" />
          <h2 className="text-3xl">Guía de Medicación Segura</h2>
        </div>
        <p className="text-purple-100 text-lg">
          Medicamentos de venta libre seguros para autocuidado básico. Siempre lee las instrucciones y respeta las dosis.
        </p>
      </div>

      {/* Search and filters */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por medicamento o síntoma..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                selectedCategory === cat.id
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Medications grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMedications.map(med => (
          <div key={med.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
            {/* Card header */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 border-b border-gray-100">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-purple-900">{med.name}</h3>
                  <p className="text-sm text-gray-600">{med.genericName}</p>
                </div>
                <Pill className="w-6 h-6 text-purple-600" />
              </div>
            </div>

            {/* Card content */}
            <div className="p-4 space-y-4">
              {/* Uses */}
              <div>
                <h4 className="text-gray-900 mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-600" />
                  Se usa para:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {med.uses.map((use, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                      {use}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dosage */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <h4 className="text-green-900 mb-1">Dosis recomendada:</h4>
                <p className="text-sm text-green-800">{med.dosage}</p>
              </div>

              {/* Warnings */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <h4 className="text-yellow-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Advertencias:
                </h4>
                <ul className="text-sm text-yellow-800 space-y-1">
                  {med.warnings.map((warning, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-yellow-600 mt-0.5">•</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMedications.length === 0 && (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">No se encontraron medicamentos para tu búsqueda</p>
        </div>
      )}

      {/* Important warnings */}
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
        <h3 className="text-red-900 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6" />
          Importante: Uso Responsable de Medicamentos
        </h3>
        <ul className="space-y-2 text-sm text-red-800">
          <li className="flex items-start gap-2">
            <span className="text-red-600 mt-0.5">•</span>
            <span>Esta guía es solo para casos LEVES y como orientación general</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-600 mt-0.5">•</span>
            <span>Si los síntomas persisten por más de 3 días o empeoran, acude al tópico</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-600 mt-0.5">•</span>
            <span>Nunca excedas las dosis recomendadas</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-600 mt-0.5">•</span>
            <span>Si tienes alergias o condiciones médicas preexistentes, consulta con un profesional antes de tomar cualquier medicamento</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-600 mt-0.5">•</span>
            <span>No mezcles medicamentos sin consultar. Algunos pueden tener interacciones peligrosas</span>
          </li>
        </ul>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h3 className="text-xl mb-2">¿No estás seguro de qué tomar?</h3>
        <p className="text-blue-100 mb-4">
          Usa nuestro Chatbot Médico o el Test Rápido para recibir orientación personalizada sobre tu caso específico.
        </p>
      </div>
    </div>
  );
}
