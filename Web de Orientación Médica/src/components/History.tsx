import { History as HistoryIcon, MessageSquare, Timer, AlertCircle, Calendar, Trash2 } from 'lucide-react';
import { Consultation } from '../App';

type HistoryProps = {
  consultations: Consultation[];
};

export function History({ consultations }: HistoryProps) {
  if (consultations.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <HistoryIcon className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-gray-900 mb-2">No tienes consultas guardadas</h3>
          <p className="text-gray-600 mb-6">
            Cuando uses el Chatbot o el Test Rápido, tus consultas se guardarán aquí automáticamente.
          </p>
          <div className="flex justify-center gap-3">
            <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all">
              Ir al Chatbot
            </button>
            <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors">
              Hacer Test Rápido
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getSeverityColor = (severity?: 'leve' | 'moderado' | 'grave') => {
    switch (severity) {
      case 'grave':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'moderado':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'leve':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <HistoryIcon className="w-10 h-10" />
          <h2 className="text-3xl">Historial de Consultas</h2>
        </div>
        <p className="text-blue-100 text-lg">
          Tienes {consultations.length} {consultations.length === 1 ? 'consulta registrada' : 'consultas registradas'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl text-gray-900">
                {consultations.filter(c => c.type === 'chat').length}
              </p>
              <p className="text-sm text-gray-600">Consultas Chatbot</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Timer className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl text-gray-900">
                {consultations.filter(c => c.type === 'test').length}
              </p>
              <p className="text-sm text-gray-600">Tests Rápidos</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl text-gray-900">
                {consultations.filter(c => c.severity === 'moderado' || c.severity === 'grave').length}
              </p>
              <p className="text-sm text-gray-600">Casos importantes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        {consultations.map((consultation, idx) => (
          <div key={consultation.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-3">
                {consultation.type === 'chat' ? (
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                ) : (
                  <Timer className="w-5 h-5 text-green-600" />
                )}
                <div>
                  <h4 className="text-gray-900">
                    {consultation.type === 'chat' ? 'Consulta Chatbot' : 'Test Rápido'}
                  </h4>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {consultation.date.toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                      {' '}a las{' '}
                      {consultation.date.toLocaleTimeString('es-ES', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              </div>
              {consultation.severity && (
                <span className={`px-3 py-1 rounded-full text-xs border uppercase ${getSeverityColor(consultation.severity)}`}>
                  {consultation.severity}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Síntomas descritos:</p>
                <p className="text-gray-800">{consultation.symptoms}</p>
              </div>

              <div className={`p-3 rounded-lg border ${
                consultation.severity === 'grave' 
                  ? 'bg-red-50 border-red-200'
                  : consultation.severity === 'moderado'
                  ? 'bg-orange-50 border-orange-200'
                  : 'bg-green-50 border-green-200'
              }`}>
                <p className="text-sm mb-1 ${
                  consultation.severity === 'grave'
                    ? 'text-red-900'
                    : consultation.severity === 'moderado'
                    ? 'text-orange-900'
                    : 'text-green-900'
                }">
                  Recomendación:
                </p>
                <p className={`text-sm ${
                  consultation.severity === 'grave'
                    ? 'text-red-800'
                    : consultation.severity === 'moderado'
                    ? 'text-orange-800'
                    : 'text-green-800'
                }`}>
                  {consultation.recommendation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Export / Clear options */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <h4 className="text-gray-900 mb-4">Gestionar Historial</h4>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Calendar className="w-4 h-4" />
            Exportar PDF
          </button>
          <button className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            <Trash2 className="w-4 h-4" />
            Limpiar historial
          </button>
        </div>
        <p className="text-sm text-gray-600 mt-4">
          💡 Tu historial médico puede ser útil para hacer seguimiento de tus consultas y compartirlo con el médico del tópico si es necesario.
        </p>
      </div>

      {/* Privacy note */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-800">
          🔒 <strong>Privacidad:</strong> Tu historial se guarda solo en este navegador y no se comparte con terceros. 
          Si borras los datos del navegador, perderás este historial.
        </p>
      </div>
    </div>
  );
}
