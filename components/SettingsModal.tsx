import React, { useState, useEffect } from 'react';
import { X, Save, BookOpen } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  policies: string;
  onSave: (policies: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, policies, onSave }) => {
  const [localPolicies, setLocalPolicies] = useState(policies);

  useEffect(() => {
    setLocalPolicies(policies);
  }, [policies, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#007d51]" />
            Configurações da Futgrife Brasil
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Políticas e Regras de Negócio (Memória do App)
          </label>
          <p className="text-sm text-gray-500 mb-4">
            As informações abaixo ficarão salvas e serão consultadas pela IA em <strong>todas</strong> as respostas geradas. Cole aqui as políticas da Futgrife Brasil.
          </p>
          <textarea
            value={localPolicies}
            onChange={(e) => setLocalPolicies(e.target.value)}
            className="w-full h-80 p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#007d51] focus:border-transparent resize-none bg-gray-50 text-sm leading-relaxed text-gray-800"
            placeholder="Exemplo para Futgrife Brasil:
- Trocas apenas por defeito de fabricação em produtos personalizados (nome/número).
- Prazo de devolução de 7 dias para produtos sem personalização.
- Envios via Correios com código de rastreio enviado em até 48h.
- Nosso tom é apaixonado por futebol, mas profissional e resolutivo.
- Em caso de atraso na entrega, oferecemos frete grátis na próxima compra."
          />
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-xl flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              onSave(localPolicies);
              onClose();
            }}
            className="px-4 py-2 bg-[#007d51] hover:bg-[#006642] text-white rounded-lg font-medium shadow-sm flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            Salvar Configurações
          </button>
        </div>
      </div>
    </div>
  );
};