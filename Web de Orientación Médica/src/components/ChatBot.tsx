import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader } from 'lucide-react';
import { Consultation } from '../App';

type Message = {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
};

type ChatBotProps = {
  onAddConsultation: (consultation: Omit<Consultation, 'id' | 'date'>) => void;
};

export function ChatBot({ onAddConsultation }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: '¡Hola! Soy tu asistente médico virtual de MiTópico UTP. Describe tus síntomas y te ayudaré a entender qué podrías tener y qué hacer. ¿Qué molestias presentas?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const analyzeSymptoms = (userMessage: string): { response: string; recommendation: string; shouldVisit: boolean } => {
    const message = userMessage.toLowerCase();
    
    // Síntomas graves
    if (message.includes('pecho') || message.includes('respirar') || message.includes('desmay') || 
        message.includes('sangr') && (message.includes('mucho') || message.includes('abundante'))) {
      return {
        response: '🚨 Los síntomas que describes podrían ser graves. Te recomiendo acudir INMEDIATAMENTE al tópico UTP o a emergencias. No esperes.',
        recommendation: 'Acudir INMEDIATAMENTE al tópico UTP o emergencias',
        shouldVisit: true,
      };
    }

    // Fiebre
    if (message.includes('fiebre') || message.includes('temperatura') || message.includes('calentura')) {
      return {
        response: 'Entiendo que tienes fiebre. Si es mayor a 38.5°C o persiste por más de 2 días, deberías visitar el tópico. Mientras tanto:\n\n• Toma paracetamol 500mg cada 6-8 horas\n• Hidrátate bien (agua, jugos naturales)\n• Descansa\n• Usa ropa ligera\n\n¿La fiebre es muy alta o llevas varios días así?',
        recommendation: 'Autocuidado con paracetamol. Visitar tópico si persiste +2 días o T° > 38.5°C',
        shouldVisit: false,
      };
    }

    // Dolor de cabeza
    if (message.includes('cabeza') || message.includes('migraña')) {
      return {
        response: 'El dolor de cabeza puede tener varias causas. Si es leve a moderado:\n\n• Toma paracetamol 500mg o ibuprofeno 400mg\n• Descansa en un lugar oscuro y silencioso\n• Mantente hidratado\n• Evita pantallas por un rato\n\nSi el dolor es muy intenso, súbito, o viene con vómitos/visión borrosa, visita el tópico de inmediato.',
        recommendation: 'Autocuidado con analgésicos. Visitar tópico si el dolor es intenso o inusual',
        shouldVisit: false,
      };
    }

    // Dolor de garganta
    if (message.includes('garganta') || message.includes('tragar')) {
      return {
        response: 'El dolor de garganta suele ser por infección viral o irritación. Te recomiendo:\n\n• Gárgaras con agua tibia y sal (3-4 veces al día)\n• Pastillas para chupar o miel con limón\n• Evita bebidas muy frías o muy calientes\n• Ibuprofeno 400mg si hay mucha molestia\n\nSi no mejora en 3 días o tienes fiebre alta, acude al tópico para descartar infección bacteriana.',
        recommendation: 'Autocuidado con gárgaras y analgésicos. Visitar tópico si no mejora en 3 días',
        shouldVisit: false,
      };
    }

    // Dolor de estómago
    if (message.includes('estómago') || message.includes('barriga') || message.includes('vientre') || message.includes('náusea')) {
      return {
        response: 'El malestar estomacal puede deberse a indigestión, gastritis o infección. Recomendaciones:\n\n• Dieta blanda (arroz, pollo hervido, manzana)\n• Evita grasas, picante y lácteos por ahora\n• Toma mucha agua en pequeños sorbos\n• Puedes tomar sales de rehidratación\n\nSi hay vómitos intensos, diarrea con sangre, o dolor muy fuerte, ve al tópico.',
        recommendation: 'Autocuidado con dieta blanda e hidratación. Visitar tópico si hay signos de alarma',
        shouldVisit: false,
      };
    }

    // Tos/resfriado
    if (message.includes('tos') || message.includes('resfr') || message.includes('gripe') || message.includes('mocos')) {
      return {
        response: 'Parece un cuadro respiratorio común (resfriado/gripe). Normalmente mejora solo en 5-7 días:\n\n• Descansa y duerme bien\n• Toma abundantes líquidos tibios\n• Paracetamol para molestias y fiebre\n• Vaporizaciones con agua caliente\n• Miel con limón para la tos\n\nVisita el tópico si: la fiebre dura +3 días, tienes dificultad para respirar, o dolor de pecho.',
        recommendation: 'Autocuidado con hidratación y analgésicos. Visitar si hay complicaciones',
        shouldVisit: false,
      };
    }

    // Respuesta genérica
    return {
      response: 'Gracias por compartir tus síntomas. Para darte una mejor orientación, ¿podrías ser más específico? Por ejemplo:\n\n• ¿Qué tipo de molestia sientes? (dolor, fiebre, náuseas, etc.)\n• ¿Desde cuándo lo tienes?\n• ¿Qué tan intenso es del 1 al 10?\n\nTambién puedes usar nuestro Test Rápido de 30 segundos para una evaluación más estructurada.',
      recommendation: 'Necesita más información para dar recomendación específica',
      shouldVisit: false,
    };
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simular tiempo de respuesta
    await new Promise(resolve => setTimeout(resolve, 1500));

    const { response, recommendation, shouldVisit } = analyzeSymptoms(input);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'bot',
      content: response,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);

    // Guardar en historial
    onAddConsultation({
      type: 'chat',
      symptoms: input.trim(),
      recommendation: recommendation,
      severity: shouldVisit ? 'grave' : 'leve',
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 p-4 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3>Chatbot Médico</h3>
              <p className="text-sm text-blue-100">Orientación médica inmediata</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === 'bot' ? 'bg-blue-100' : 'bg-green-100'
              }`}>
                {message.role === 'bot' ? (
                  <Bot className="w-5 h-5 text-blue-600" />
                ) : (
                  <User className="w-5 h-5 text-green-600" />
                )}
              </div>
              <div className={`max-w-[80%] ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block p-4 rounded-2xl ${
                  message.role === 'bot' 
                    ? 'bg-white border border-gray-200 text-gray-800' 
                    : 'bg-gradient-to-r from-blue-600 to-green-600 text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Bot className="w-5 h-5 text-blue-600" />
              </div>
              <div className="bg-white border border-gray-200 p-4 rounded-2xl">
                <Loader className="w-5 h-5 text-blue-600 animate-spin" />
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 p-4 bg-white">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe tus síntomas..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            💡 Tip: Sé específico sobre tus síntomas, duración e intensidad
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <p className="text-sm text-yellow-800">
          ⚠️ Este chatbot proporciona orientación general. No reemplaza una consulta médica profesional. 
          En caso de emergencia, acude inmediatamente al tópico o servicios de urgencia.
        </p>
      </div>
    </div>
  );
}
