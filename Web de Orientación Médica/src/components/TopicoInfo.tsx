import { MapPin, Clock, Phone, Stethoscope, AlertCircle, Users, FileText, Calendar } from 'lucide-react';

export function TopicoInfo() {
  const schedule = [
    { day: 'Lunes - Viernes', hours: '8:00 AM - 8:00 PM', available: true },
    { day: 'Sábados', hours: '9:00 AM - 2:00 PM', available: true },
    { day: 'Domingos y Feriados', hours: 'Cerrado', available: false },
  ];

  const services = [
    {
      icon: Stethoscope,
      title: 'Médico a Domicilio',
      description: 'Este servicio es flexible a tu salud incluye: consulta completa, glucosa y otros exámenes de imágenes',
    },
    {
      icon: AlertCircle,
      title: 'Traslado de Ambulancia',
      description: 'Sin límite en el territorio nacional. Incluye ambulancias Tipo I y Tipo II',
    },
    {
      icon: FileText,
      title: 'Consulta en Medicina General',
      description: 'Este servicio se brinda por hasta tres (3) eventos al año',
    },
    {
      icon: Calendar,
      title: 'Entrega de Medicamentos',
      description: 'Post consulta ambulatoria y/o por tres eventos en el año',
    },
    {
      icon: Phone,
      title: 'Asistencia Telefónica Psicológica',
      description: 'Por emergencia accidental. Hasta por un evento de $10,000 soles',
    },
    {
      icon: AlertCircle,
      title: 'Cirugía por Apendicitis',
      description: 'Este servicio asume hasta $20,000 y por máximo dos eventos en el año',
    },
  ];

  const emergencySteps = [
    {
      step: '1',
      title: 'Mantén la calma',
      description: 'Respira profundo y evalúa la situación',
    },
    {
      step: '2',
      title: 'Llama a emergencias',
      description: 'En campus: Seguridad UTP. Fuera: 105 (SAMU)',
    },
    {
      step: '3',
      title: 'Dirígete al tópico',
      description: 'Si puedes moverte, ve directo al tópico UTP',
    },
    {
      step: '4',
      title: 'Pide ayuda',
      description: 'Solicita asistencia a personal o compañeros cercanos',
    },
  ];

  const staff = [
    {
      name: 'Dra. María González',
      specialty: 'Médico General',
      schedule: 'Lunes a Viernes 8am - 4pm',
    },
    {
      name: 'Dr. Carlos Ramírez',
      specialty: 'Médico General',
      schedule: 'Lunes a Viernes 12pm - 8pm',
    },
    {
      name: 'Enf. Ana Torres',
      specialty: 'Enfermera',
      schedule: 'Lunes a Sábado 8am - 2pm',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <MapPin className="w-10 h-10" />
          <h2 className="text-3xl">Tópico UTP</h2>
        </div>
        <p className="text-orange-100 text-lg">
          Toda la información que necesitas sobre el servicio médico del campus
        </p>
      </div>

      {/* Location and contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Location */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-gray-900">Ubicación UTP Arequipa</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-900 mb-1">Campus Principal / Sede Tradicional</p>
              <p className="text-gray-900">Av. Tacna y Arica N° 160</p>
              <p className="text-sm text-gray-600 mt-1">Arequipa, Perú</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900 mb-1">Campus Alternativo</p>
              <p className="text-gray-900">Av. Parra 203</p>
              <p className="text-sm text-gray-600 mt-1">Arequipa, Perú</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-green-800">
                📍 Consulta en Recepción de tu sede cuál es la ubicación exacta del tópico
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-gray-900">Contacto</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">Call Center IGS</p>
                <p className="text-gray-900">(01) 513 8854</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Programa de Salud Estudiantil</p>
                <p className="text-gray-900">Consultar en campus</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">Emergencias (SAMU)</p>
                <p className="text-gray-900">105</p>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
              <p className="text-sm text-blue-800">
                📞 <strong>Call Center IGS:</strong> Para información sobre coberturas y beneficios del Programa de Salud Estudiantil
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-blue-600" />
            <h3 className="text-gray-900">Horarios de Atención</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            {schedule.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-200">
                <span className="text-gray-900">{item.day}</span>
                <span className={`px-4 py-2 rounded-full text-sm ${
                  item.available 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {item.hours}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              ⏰ <strong>Importante:</strong> En caso de emergencia fuera del horario de atención, 
              contacta a Seguridad del Campus o llama directamente al 105 (SAMU).
            </p>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Stethoscope className="w-6 h-6 text-purple-600" />
            <h3 className="text-gray-900">Programa de Salud Estudiantil [PSE]</h3>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Servicios y beneficios incluidos en tu plan de salud estudiantil UTP
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="flex gap-4 p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Additional benefits */}
          <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-gray-900 mb-3">✨ Beneficios adicionales incluidos:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Terapia física de rehabilitación post accidental</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Exámenes de laboratorio (hemograma completa, glucosa, orina)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Alo Doctor: Orientación médica telefónica las 24 horas</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Exámenes de imágenes (Rx, ecografías, tomografías)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Asistencia Legal PC+ Virtual hasta por 4 eventos en el año</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Masoterapia: Referencia de apoyo informático</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Descuento hasta 25% en redes de farmacias y ópticas</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Auxilio por sepelio de madre o padre: Hasta $4,000</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Gastos médicos de no emergencia hasta $10,000 soles</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span className="text-gray-700">Auxilio escolar por pérdida de responsable económico</span>
              </div>
            </div>
          </div>

          {/* Contact for more info */}
          <div className="mt-4 bg-blue-600 text-white rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="mb-1">¿Necesitas más información sobre tus beneficios?</p>
              <p className="text-sm text-blue-100">Llama al Call Center IGS para conocer todos los detalles</p>
            </div>
            <div className="text-right">
              <p className="text-2xl">(01) 513 8854</p>
            </div>
          </div>
        </div>
      </div>

      {/* Staff */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-green-600" />
            <h3 className="text-gray-900">Personal Médico</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {staff.map((person, idx) => (
              <div key={idx} className="p-4 rounded-lg border border-gray-200 bg-gray-50">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white mb-3">
                  {person.name.split(' ')[1][0]}
                </div>
                <h4 className="text-gray-900">{person.name}</h4>
                <p className="text-sm text-blue-600 mb-2">{person.specialty}</p>
                <p className="text-xs text-gray-600">{person.schedule}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency protocol */}
      <div className="bg-red-50 border-2 border-red-200 rounded-xl overflow-hidden">
        <div className="bg-red-600 p-6 text-white">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-8 h-8" />
            <h3 className="text-2xl">¿Qué hacer en caso de Emergencia?</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {emergencySteps.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl mx-auto mb-3">
                  {item.step}
                </div>
                <h4 className="text-red-900 mb-2">{item.title}</h4>
                <p className="text-sm text-red-800">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-white border border-red-300 rounded-lg p-4">
            <p className="text-red-900">
              <strong>Emergencias graves incluyen:</strong> Dificultad para respirar, dolor de pecho intenso, 
              sangrado abundante, pérdida de consciencia, convulsiones, fracturas expuestas.
            </p>
          </div>
        </div>
      </div>

      {/* What to bring */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-blue-900 mb-4">📋 ¿Qué llevar al Tópico?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-blue-600">✓</span>
            <span className="text-blue-800">Carnet universitario UTP</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-blue-600">✓</span>
            <span className="text-blue-800">DNI o documento de identidad</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-blue-600">✓</span>
            <span className="text-blue-800">Seguro médico (si tienes)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-blue-600">✓</span>
            <span className="text-blue-800">Lista de medicamentos que tomas</span>
          </div>
        </div>
      </div>
    </div>
  );
}