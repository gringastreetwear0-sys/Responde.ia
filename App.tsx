import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ToneSelector } from './components/ToneSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { SettingsModal } from './components/SettingsModal';
import { generateCustomerResponse } from './services/geminiService';
import { ResponseTone } from './types';
import { AlertCircle, User, Building2, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [complaint, setComplaint] = useState('');
  const [internalNotes, setInternalNotes] = useState('');
  // Initialize from localStorage if available
  const [storePolicies, setStorePolicies] = useState(() => {
    return localStorage.getItem('respondeai_policies') || '';
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [tone, setTone] = useState<ResponseTone>(ResponseTone.NORMAL);
  const [generatedResponse, setGeneratedResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Save to localStorage whenever policies change
  useEffect(() => {
    localStorage.setItem('respondeai_policies', storePolicies);
  }, [storePolicies]);

  const handleGenerate = async () => {
    if (!complaint.trim() || !internalNotes.trim()) {
      setError('Por favor, preencha a reclamação do cliente e a resolução.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await generateCustomerResponse({
        customerComplaint: complaint,
        internalNotes: internalNotes,
        storePolicies: storePolicies,
        tone: tone,
      });
      setGeneratedResponse(response);
    } catch (err) {
      setError('Ocorreu um erro ao gerar a resposta. Verifique sua conexão e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        policies={storePolicies}
        onSave={setStorePolicies}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          
          {/* Left Column: Inputs */}
          <div className="space-y-6 flex flex-col">
            
            {/* Tone Selector */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <ToneSelector selectedTone={tone} onChange={setTone} disabled={loading} />
            </div>

            {/* Input Forms */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex-1 flex flex-col space-y-6">
              
              {/* Store Policies Status Indicator (Visual Feedback) */}
              <div 
                onClick={() => setIsSettingsOpen(true)}
                className={`text-xs px-3 py-2 rounded-lg border flex items-center justify-between cursor-pointer transition-colors ${
                  storePolicies 
                  ? 'bg-green-50 border-green-100 text-[#007d51] hover:bg-green-100' 
                  : 'bg-yellow-50 border-yellow-100 text-yellow-700 hover:bg-yellow-100'
                }`}
              >
                <span className="font-medium">
                  {storePolicies 
                    ? '✓ Políticas da loja carregadas e ativas' 
                    : '⚠ Nenhuma política configurada. Clique para adicionar.'}
                </span>
                <span className="underline">Editar</span>
              </div>

              {/* Client Complaint */}
              <div className="space-y-2 flex-1 flex flex-col">
                <label htmlFor="complaint" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <User className="w-4 h-4 text-[#9bcb3c]" />
                  Reclamação do Cliente (Original)
                </label>
                <textarea
                  id="complaint"
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  placeholder="Cole aqui exatamente o que o cliente mandou..."
                  className="w-full flex-1 min-h-[140px] p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#007d51] focus:border-transparent resize-none bg-gray-50 text-gray-800 placeholder-gray-400 transition-all text-sm leading-relaxed"
                  disabled={loading}
                />
              </div>

              {/* Internal Context */}
              <div className="space-y-2 flex-1 flex flex-col">
                <label htmlFor="internal" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Building2 className="w-4 h-4 text-[#007d51]" />
                  Nossa Versão e Solução
                </label>
                <textarea
                  id="internal"
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Explique tecnicamente o que houve e o que vamos fazer para resolver..."
                  className="w-full flex-1 min-h-[140px] p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#007d51] focus:border-transparent resize-none bg-gray-50 text-gray-800 placeholder-gray-400 transition-all text-sm leading-relaxed"
                  disabled={loading}
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* Action Button */}
              <button
                onClick={handleGenerate}
                disabled={loading || !complaint.trim() || !internalNotes.trim()}
                className="w-full py-3 px-4 bg-[#007d51] hover:bg-[#006642] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Gerando...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Gerar Resposta Formal
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="h-full min-h-[500px] lg:min-h-0">
             <ResultDisplay 
               result={generatedResponse} 
               isGenerating={loading} 
               onRegenerate={handleGenerate}
             />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
