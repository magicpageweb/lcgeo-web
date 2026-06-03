import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, MapPin, Building, MessageSquare } from 'lucide-react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  const phoneNumber = "5551997338394";
  const message = "Olá! Visitei o site da LCGEO Topografia e Georreferenciamento e gostaria de solicitar informações sobre os serviços.";
  const waUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

  // Close on ESC or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node) && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // WhatsApp SVG Icon
  const WhatsAppIcon = ({ className = "w-6 h-6" }) => (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.38c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end" ref={widgetRef}>
      
      {/* Floating Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-x-4 bottom-24 sm:static sm:bottom-auto sm:inset-x-auto sm:mb-4 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden sm:w-[380px] origin-bottom-right"
          >
            {/* Header */}
            <div className="bg-navy p-6 relative">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors p-1"
                aria-label="Fechar painel"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-white/10 p-2 rounded-xl">
                  <MessageSquare className="w-5 h-5 text-sky-400" />
                </div>
                <h3 className="text-xl font-display font-bold text-white tracking-tight">Atendimento Comercial</h3>
              </div>
              <p className="text-sm text-white/80 font-light leading-relaxed">
                Equipe especializada em Topografia, Georreferenciamento e Regularização Fundiária.
              </p>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6">
              <p className="text-sm text-navy font-medium leading-relaxed">
                Solicite um orçamento ou tire suas dúvidas com nossa equipe técnica.
              </p>

              {/* Badges/Highlights */}
              <div className="grid grid-cols-1 gap-2.5">
                {[
                  "Atendimento Comercial",
                  "Resposta rápida",
                  "Orçamentos",
                  "Suporte técnico especializado"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                    <span className="text-xs font-semibold text-darkgray uppercase tracking-wider font-mono">{item}</span>
                  </div>
                ))}
              </div>

              {/* Company Info Box */}
              <div className="bg-lightbg rounded-xl p-4 border border-gray-100 space-y-3">
                <div className="flex items-center gap-2 text-navy font-bold font-display">
                  <Building className="w-4 h-4 text-medium" />
                  LCGEO Topografia e Georreferenciamento
                </div>
                <div className="flex flex-col gap-1.5 text-xs text-darkgray/80">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    Santa Cruz do Sul • RS
                  </div>
                  <div className="flex items-center gap-2 text-medium font-medium">
                    Atendimento em todo o Rio Grande do Sul
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-[#25D366]/25 transition-all transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Iniciar Conversa no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button Trigger */}
      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full shadow-xl shadow-[#25D366]/30 hover:shadow-2xl hover:shadow-[#25D366]/40 hover:-translate-y-1 transition-all focus:outline-none focus:ring-4 focus:ring-[#25D366]/50"
        aria-label="Abrir atendimento por WhatsApp"
      >
        {/* Subtle continuous pulse animation using standard Tailwind animate-ping or custom */}
        <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-50" />
        
        {isOpen ? (
          <X className="w-6 h-6 sm:w-7 sm:h-7 transition-transform rotate-90" />
        ) : (
          <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 transition-transform group-hover:scale-110" />
        )}
      </motion.button>

    </div>
  );
}
