import React, { useState } from 'react';
import { Copy, Check, RefreshCw, Wand2 } from 'lucide-react';

interface ResultDisplayProps {
  result: string;
  onRegenerate: () => void;
  isGenerating: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onRegenerate, isGenerating }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!result && !isGenerating) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 min-h-[400px]">
        <div className="bg-white p-4 rounded-full shadow-sm mb-4">
          <Wand2 className="w-8 h-8 text-[#9bcb3c]" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">Aguardando dados</h3>
        <p className="max-w-xs mt-2">
          Preencha a reclamação e o contexto ao lado para gerar uma resposta profissional.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
        <h2 className="font-semibold text-gray-800 flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-[#007d51]" />
          Resposta Sugerida
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onRegenerate}
            disabled={isGenerating}
            className="p-2 text-gray-500 hover:text-[#007d51] hover:bg-white rounded-lg transition-colors disabled:opacity-50"
            title="Regerar resposta"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              copied
                ? 'bg-green-100 text-green-700'
                : 'bg-[#007d51] text-white hover:bg-[#006642] shadow-sm'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copiar
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto relative">
        {isGenerating ? (
           <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#007d51] mb-4"></div>
             <p className="text-[#007d51] font-medium animate-pulse">Escrevendo resposta...</p>
           </div>
        ) : null}
        
        <div className="prose prose-slate max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
          {result}
        </div>
      </div>
    </div>
  );
};
