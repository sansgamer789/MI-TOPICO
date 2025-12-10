import { useState } from 'react';
import { AlertCircle, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { Consultation } from '../App';

type QuickTestProps = {
  onAddConsultation: (consultation: Omit<Consultation, 'id' | 'date'>) => void;
};

type TestStep = {
  id: string;
  question: string;
  options: { label: string; value: string; score: number }[];
};

export function QuickTest({ onAddConsultation }: QuickTestProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ severity: 'leve' | 'moderado' | 'grave'; recommendation: string; action: string } | null>(null);

  const steps: TestStep[] = [
    {
      id: 'symptom',
      question: '¿Cuál es tu síntoma principal?',
      options: [
        { label: 'Dolor de cabeza', value: 'headache', score: 1 },
        { label: 'Fiebre', value: 'fever', score: 2 },
        { label: 'Dolor de estómago/náuseas', value: 'stomach', score: 2 },
        { label: 'Dolor de garganta/tos', value: 'throat', score: 1 },
        { label: 'Dolor de pecho/dificultad respirar', value: 'chest', score: 5 },
        { label: 'Lesión/herida', value: 'injury', score: 3 },
      ],
    },
    {
      id: 'intensity',
      question: '¿Qué tan intenso es? (del 1 al 10)',
      options: [
        { label: '1-3 (Leve, tolerable)', value: 'mild', score: 1 },
        { label: '4-6 (Moderado, molesto)', value: 'moderate', score: 2 },
        { label: '7-8 (Intenso, difícil de tolerar)', value: 'severe', score: 4 },
        { label: '9-10 (Insoportable)', value: 'extreme', score: 5 },
      ],
    },
    {
      id: 'duration',
      question: '¿Desde cuándo lo tienes?',
      options: [
        { label: 'Hace unas horas', value: 'hours', score: 1 },
        { label: '1-2 días', value: 'days', score: 2 },
        { label: '3-5 días', value: 'week', score: 3 },
        { label: 'Más de una semana', value: 'longterm', score: 2 },
      ],
    },
    {
      id: 'additional',
      question: '¿Presentas alguno de estos síntomas adicionales?',
      options: [
        { label: 'Ninguno', value: 'none', score: 0 },
        { label: 'Fiebre alta (> 38.5°C)', value: 'highfever', score: 3 },
        { label: 'Vómitos/diarrea intensa', value: 'vomiting', score: 3 },
        { label: 'Mareos/confusión', value: 'dizzy', score: 4 },
        { label: 'Sangrado', value: 'bleeding', score: 5 },
      ],
    },
  ];

  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    
    if (totalScore >= 10) {
      return {
        severity: 'grave' as const,
        recommendation: 'Debes acudir INMEDIATAMENTE al tópico UTP o servicios de emergencia.',
        action: 'Acude al tópico UTP o emergencias AHORA. No esperes.',
      };
    } else if (totalScore >= 6) {
      return {
        severity: 'moderado' as const,
        recommendation: 'Se recomienda que visites el tópico UTP hoy mismo para una evaluación profesional.',
        action: 'Visita el tópico UTP hoy. Puedes ver los horarios en la sección "Info del Tópico".',
      };
    } else {
      return {
        severity: 'leve' as const,
        recommendation: 'Parece un caso leve que puedes manejar con autocuidado. Consulta la guía de medicación segura.',
        action: 'Autocuidado en casa. Revisa la "Guía de Medicación" para tratamiento seguro. Si empeora, acude al tópico.',
      };
    }
  };

  const handleAnswer = (stepId: string, score: number, label: string) => {
    const newAnswers = { ...answers, [stepId]: score };
    setAnswers(newAnswers);

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Último paso, calcular resultado
      const calculatedResult = calculateResult();
      setResult(calculatedResult);
      
      // Guardar en historial
      const symptomsText = steps.map((step, idx) => {
        const answer = step.options.find(opt => opt.score === newAnswers[step.id]);
        return `${step.question} ${answer?.label || ''}`;
      }).join('; ');

      onAddConsultation({
        type: 'test',
        symptoms: symptomsText,
        recommendation: calculatedResult.action,
        severity: calculatedResult.severity,
      });
    }
  };

  const resetTest = () => {
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
  };

  if (result) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className={`p-6 text-white ${
            result.severity === 'grave' ? 'bg-red-600' :
            result.severity === 'moderado' ? 'bg-orange-500' :
            'bg-green-600'
          }`}>
            <div className="flex items-center gap-3 mb-2">
              {result.severity === 'grave' ? (
                <AlertCircle className="w-8 h-8" />
              ) : (
                <CheckCircle className="w-8 h-8" />
              )}
              <h3 className="text-2xl">Resultado del Test</h3>
            </div>
            <p className="text-sm opacity-90">
              Severidad: <strong className="uppercase">{result.severity}</strong>
            </p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-gray-900 mb-2">Recomendación:</h4>
              <p className="text-gray-700">{result.recommendation}</p>
            </div>

            <div className={`p-4 rounded-xl border-2 ${
              result.severity === 'grave' ? 'bg-red-50 border-red-200' :
              result.severity === 'moderado' ? 'bg-orange-50 border-orange-200' :
              'bg-green-50 border-green-200'
            }`}>
              <h4 className={`mb-2 ${
                result.severity === 'grave' ? 'text-red-900' :
                result.severity === 'moderado' ? 'text-orange-900' :
                'text-green-900'
              }`}>
                ¿Qué hacer ahora?
              </h4>
              <p className={`${
                result.severity === 'grave' ? 'text-red-800' :
                result.severity === 'moderado' ? 'text-orange-800' :
                'text-green-800'
              }`}>
                {result.action}
              </p>
            </div>

            {result.severity === 'leve' && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-blue-800">
                  💡 <strong>Consejo:</strong> Puedes usar nuestro Chatbot Médico para obtener más detalles sobre 
                  cómo manejar tus síntomas específicos, o revisar la Guía de Medicación para tratamiento seguro.
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={resetTest}
                className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors"
              >
                Hacer otro test
              </button>
              {result.severity !== 'leve' && (
                <button
                  onClick={() => window.location.hash = '#info'}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
                >
                  Ver info del Tópico
                </button>
              )}
            </div>
          </div>
        </div>

        {result.severity === 'grave' && (
          <div className="mt-4 bg-red-100 border-2 border-red-300 rounded-xl p-4">
            <p className="text-red-900">
              🚨 <strong>IMPORTANTE:</strong> No pierdas tiempo. Tus síntomas requieren atención médica inmediata.
            </p>
          </div>
        )}
      </div>
    );
  }

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-8 h-8" />
            <div>
              <h3 className="text-2xl">Test Rápido de 30 Segundos</h3>
              <p className="text-sm text-green-100">Evaluación rápida de tus síntomas</p>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-white h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-green-100 mt-2">
            Pregunta {currentStep + 1} de {steps.length}
          </p>
        </div>

        {/* Question */}
        <div className="p-6">
          <h4 className="text-gray-900 mb-6">{currentStepData.question}</h4>
          
          <div className="space-y-3">
            {currentStepData.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(currentStepData.id, option.score, option.label)}
                className="w-full text-left p-4 rounded-xl border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 group-hover:text-green-900">{option.label}</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-800">
          ⏱️ Este test toma aproximadamente 30 segundos y te ayudará a determinar si necesitas acudir al tópico o puedes manejar tus síntomas en casa.
        </p>
      </div>
    </div>
  );
}
