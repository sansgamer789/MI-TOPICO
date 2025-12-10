import { MessageSquare, Timer, Pill, MapPin, History, AlertCircle, Clock, Shield } from 'lucide-react';

type HomeProps = {
  onNavigate: (page: 'chat' | 'test' | 'medication' | 'info' | 'history') => void;
  consultationsCount: number;
};

export function Home({ onNavigate, consultationsCount }: HomeProps) {
  const features = [
    {
      id: 'chat',
      title: 'Chatbot Médico',
      description: 'Describe tus síntomas y recibe orientación inmediata',
      icon: MessageSquare,
      color: 'from-blue-500 to-blue-600',
      action: () => onNavigate('chat'),
    },
    {
      id: 'test',
      title: 'Test Rápido 30s',
      description: 'Evaluación rápida de la gravedad de tus síntomas',
      icon: Timer,
      color: 'from-green-500 to-green-600',
      action: () => onNavigate('test'),
    },
    {
      id: 'medication',
      title: 'Guía de Medicación',
      description: 'Medicamentos seguros para autocuidado básico',
      icon: Pill,
      color: 'from-purple-500 to-purple-600',
      action: () => onNavigate('medication'),
    },
    {
      id: 'info',
      title: 'Info del Tópico',
      description: 'Horarios, ubicación y servicios disponibles',
      icon: MapPin,
      color: 'from-orange-500 to-orange-600',
      action: () => onNavigate('info'),
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Disponible 24/7',
      description: 'Orientación médica cuando la necesites',
    },
    {
      icon: Shield,
      title: 'Información Confiable',
      description: 'Recomendaciones basadas en criterios médicos',
    },
    {
      icon: AlertCircle,
      title: 'Reduce la Automedicación',
      description: 'Guía segura sobre qué medicamentos usar',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="max-w-3xl">
          <h2 className="text-3xl mb-4">¿No te sientes bien?</h2>
          <p className="text-lg text-blue-50 mb-6">
            Te ayudamos a entender tus síntomas y saber qué hacer. Orientación médica inmediata, sin esperas.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('chat')}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors shadow-md"
            >
              Hablar con el Chatbot
            </button>
            <button
              onClick={() => onNavigate('test')}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-400 transition-colors"
            >
              Hacer Test Rápido
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div>
        <h3 className="text-gray-900 mb-4">¿Qué puedes hacer aquí?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <button
                key={feature.id}
                onClick={feature.action}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-left border border-gray-100 hover:border-gray-200 group"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <h3 className="text-gray-900 mb-6">¿Por qué usar MiTópico UTP?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="flex gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-900 mb-1">{benefit.title}</h4>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* History CTA */}
      {consultationsCount > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <History className="w-6 h-6 text-green-700" />
              <div>
                <h4 className="text-green-900">Tienes {consultationsCount} {consultationsCount === 1 ? 'consulta' : 'consultas'} guardadas</h4>
                <p className="text-sm text-green-700">Revisa tu historial médico</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('history')}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Ver Historial
            </button>
          </div>
        </div>
      )}

      {/* Emergency Alert */}
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
        <div className="flex gap-3">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
          <div>
            <h4 className="text-red-900 mb-2">⚠️ En caso de emergencia</h4>
            <p className="text-sm text-red-800 mb-3">
              Si presentas síntomas graves (dificultad para respirar, dolor de pecho intenso, pérdida de consciencia, sangrado abundante), 
              acude inmediatamente al tópico UTP o llama a emergencias.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-red-600 text-white px-3 py-1 rounded text-sm">Emergencias: 105</span>
              <span className="bg-red-600 text-white px-3 py-1 rounded text-sm">Seguridad UTP: [número]</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
