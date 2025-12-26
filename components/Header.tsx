import React from 'react';
import { Settings } from 'lucide-react';

interface HeaderProps {
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSettings }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Geometric RA Logo */}
          <div className="h-10 w-auto relative flex-shrink-0">
            <svg viewBox="0 0 110 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto drop-shadow-sm">
              {/* R Shape - Lime Green */}
              <path 
                fillRule="evenodd" 
                clipRule="evenodd" 
                d="M10 10H50C70 10 70 50 50 50H32L55 90H35L15 55H10V90H0V10ZM10 20V40H40C50 40 50 20 40 20H10Z" 
                fill="#9BCB3C"
              />
              {/* A Shape - Dark Green */}
              <path 
                fillRule="evenodd" 
                clipRule="evenodd" 
                d="M60 90L80 10H90L110 90H100L95 70H75L70 90H60ZM85 30L78 60H92L85 30Z" 
                fill="#007D51"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight flex items-baseline gap-0.5">
            responde<span className="text-[#007d51]">.ai</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-500 hidden md:block">
            Assistente de Atendimento ao Cliente
          </div>
          <button 
            onClick={onOpenSettings}
            className="p-2 text-gray-400 hover:text-[#007d51] hover:bg-green-50 rounded-lg transition-all"
            title="Configurações da Loja"
          >
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
