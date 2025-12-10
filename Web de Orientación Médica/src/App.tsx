import { useState } from 'react';
import { Home } from './components/Home';
import { ChatBot } from './components/ChatBot';
import { QuickTest } from './components/QuickTest';
import { MedicationGuide } from './components/MedicationGuide';
import { TopicoInfo } from './components/TopicoInfo';
import { History } from './components/History';
import { MessageSquare, Home as HomeIcon, Timer, Pill, MapPin, History as HistoryIcon } from 'lucide-react';

export type Consultation = {
  id: string;
  date: Date;
  type: 'chat' | 'test';
  symptoms: string;
  recommendation: string;
  severity?: 'leve' | 'moderado' | 'grave';
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'chat' | 'test' | 'medication' | 'info' | 'history'>('home');
  const [consultations, setConsultations] = useState<Consultation[]>([]);

  const addConsultation = (consultation: Omit<Consultation, 'id' | 'date'>) => {
    const newConsultation: Consultation = {
      ...consultation,
      id: Date.now().toString(),
      date: new Date(),
    };
    setConsultations(prev => [newConsultation, ...prev]);
  };

  const navigation = [
    { id: 'home', label: 'Inicio', icon: HomeIcon },
    { id: 'chat', label: 'Chatbot', icon: MessageSquare },
    { id: 'test', label: 'Test 30s', icon: Timer },
    { id: 'medication', label: 'Medicación', icon: Pill },
    { id: 'info', label: 'Tópico', icon: MapPin },
    { id: 'history', label: 'Historial', icon: HistoryIcon },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">+</span>
            </div>
            <div>
              <h1 className="text-blue-900">MiTópico UTP</h1>
              <p className="text-sm text-gray-600">Orientación médica inmediata 24/7</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentPage === 'home' && <Home onNavigate={setCurrentPage} consultationsCount={consultations.length} />}
        {currentPage === 'chat' && <ChatBot onAddConsultation={addConsultation} />}
        {currentPage === 'test' && <QuickTest onAddConsultation={addConsultation} />}
        {currentPage === 'medication' && <MedicationGuide />}
        {currentPage === 'info' && <TopicoInfo />}
        {currentPage === 'history' && <History consultations={consultations} />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>MiTópico UTP - Plataforma de orientación médica para estudiantes</p>
          <p className="mt-1">⚠️ Esta plataforma no reemplaza la consulta médica presencial</p>
        </div>
      </footer>
    </div>
  );
}
