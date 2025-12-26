import React from 'react';
import { ResponseTone } from '../types';
import { AlignLeft, AlignJustify, AlignRight } from 'lucide-react';

interface ToneSelectorProps {
  selectedTone: ResponseTone;
  onChange: (tone: ResponseTone) => void;
  disabled?: boolean;
}

export const ToneSelector: React.FC<ToneSelectorProps> = ({ selectedTone, onChange, disabled }) => {
  const options = [
    {
      value: ResponseTone.SHORT,
      label: 'Curta',
      description: 'Direto ao ponto',
      icon: AlignLeft,
    },
    {
      value: ResponseTone.NORMAL,
      label: 'Normal',
      description: 'Equilibrada',
      icon: AlignJustify,
    },
    {
      value: ResponseTone.DETAILED,
      label: 'Detalhada',
      description: 'Explicativa e empática',
      icon: AlignRight,
    },
  ];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Tamanho e Estilo da Resposta
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedTone === option.value;
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              disabled={disabled}
              className={`
                relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 group
                ${isSelected 
                  ? 'border-[#007d51] bg-green-50 text-[#007d51]' 
                  : 'border-gray-200 bg-white text-gray-600 hover:border-[#9bcb3c] hover:bg-gray-50'}
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-[#007d51]' : 'text-gray-400 group-hover:text-[#9bcb3c]'}`} />
              <span className="font-semibold text-sm">{option.label}</span>
              <span className={`text-xs mt-1 ${isSelected ? 'text-[#007d51]/80' : 'text-gray-400'}`}>
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
