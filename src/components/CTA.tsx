import { motion } from 'motion/react';
import { MessageSquare, ShieldAlert, Compass } from 'lucide-react';

export default function CTA() {
  const whatsappUrl = "https://api.whatsapp.com/send?phone=5551997338394";

  return (
    <section className="bg-navy py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex items-center justify-center">
      {/* Visual background accents to mirror satellite orbits */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/60 via-navy to-navy pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full border border-sky-400/5 animate-[pulse_5s_infinite] pointer-events-none" />
      <div className="absolute -top-16 -left-16 w-80 h-80 rounded-full border border-sky-400/5 animate-[pulse_6s_infinite] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
        
        <div className="flex justify-center">
          <div className="p-3 bg-medium/20 text-sky-400 rounded-full border border-sky-400/20 shadow-inner flex items-center justify-center">
            <Compass className="w-8 h-8 text-sky-300 animate-[spin_10s_linear_infinite]" />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Seu projeto precisa de precisão técnica?
          </h2>
          <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Fale com a equipe da LCGEO e receba uma avaliação especializada de sua área rural ou urbana.
            Nossos engenheiros credenciados estão prontos para ajudar com segurança jurídica.
          </p>
        </div>

        {/* Highlighted large button call wrapper */}
        <div className="flex flex-col items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-base md:text-lg px-8 py-4.5 rounded-xl shadow-lg shadow-emerald-500/25 active:scale-95 hover:scale-[1.02] transition-all transform border border-emerald-400/20 tracking-wide"
            id="cta-whatsapp-btn"
          >
            <MessageSquare className="w-5.5 h-5.5 text-white fill-current shrink-0 animate-[pulse_1.5s_infinite]" />
            Solicitar Orçamento pelo WhatsApp
          </a>
          
          <div className="flex items-center gap-1.5 text-white/50 text-[10px] font-mono justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Retorno rápido durante horário comercial</span>
          </div>
        </div>

      </div>
    </section>
  );
}
