import React, { useState } from 'react';
import { Mail, MapPin, MessageSquare, Compass, Copy, Check } from 'lucide-react';

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  
  // Custom form state to pre-fill WhatsApp message
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    message: ''
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build pre-filled message for WhatsApp
    const message = `Olá LCGEO! Meu nome é ${formData.name}. Sou de ${formData.city}. Tenho interesse no seguinte projeto: ${formData.message}`;
    const uri = encodeURIComponent(message);
    window.open(`https://api.whatsapp.com/send?phone=5551997338394&text=${uri}`, '_blank');
  };

  const emails = [
    { label: 'Comercial & Geral', address: 'contato@lcgeo.com.br' },
    { label: 'Leandro - Diretor Técnico', address: 'leandro@lcgeo.com.br' },
    { label: 'Caio - Engenheiro', address: 'caio@lcgeo.com.br' },
    { label: 'Evandro - Projetos', address: 'evandro@lcgeo.com.br' }
  ];

  return (
    <section id="contato" className="py-24 bg-white relative overflow-hidden">
      {/* Blueprint grid layout */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#003F87_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title head */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 bg-[#003F87]/10 text-delrey font-mono text-xs uppercase px-3 py-1 rounded-full border border-delrey/10">
            Fale Conosco
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight font-display">
            Vamos iniciar o seu projeto hoje?
          </h2>
          <p className="text-darkgray/80 text-base md:text-lg font-light">
            Entre em contato direto com nossa equipe administrativa, agende uma reunião ou solicite uma visita técnica de levantamento de campo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact coordinates list (Left) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Address Card */}
            <div className="bg-lightbg border border-gray-200/60 p-6 rounded-2xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-medium text-white rounded-xl">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-navy text-base font-display">Sede Central da LCGEO</h4>
                <p className="text-sm text-darkgray leading-relaxed">
                  Rua São José, 57<br />
                  Sala 201<br />
                  Santa Cruz do Sul – RS<br />
                  CEP 96815-010
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-lightbg border border-gray-200/60 p-6 rounded-2xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-emerald-500 text-white rounded-xl">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="space-y-1 shrink-0 grow">
                <h4 className="font-bold text-navy text-base font-display">WhatsApp Corporativo</h4>
                <p className="text-lg font-mono font-bold text-darkgray">(51) 99733-8394</p>
                <button
                  onClick={() => handleCopy('51997338394')}
                  className="text-xs text-medium hover:text-delrey flex items-center gap-1 font-mono focus:outline-none"
                >
                  {copiedText === '51997338394' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" /> Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copiar Número
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Individual Emails Board */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest font-bold">Emails de Trabalho</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {emails.map((em) => (
                  <div key={em.address} className="p-4 bg-white border border-gray-150 rounded-xl hover:border-gray-300 transition-colors shadow-inner flex flex-col justify-between gap-2">
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{em.label}</p>
                      <a href={`mailto:${em.address}`} className="text-xs font-mono font-bold text-navy hover:text-medium break-all block mt-0.5 select-all">
                        {em.address}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopy(em.address)}
                      className="text-[9px] text-gray-400 hover:text-navy flex items-center gap-1 font-mono mt-1 w-fit self-end"
                    >
                      {copiedText === em.address ? (
                        <Check className="w-2.5 h-2.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-2.5 h-2.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sychronized Pre-fill Quick Form (Right) */}
          <div className="lg:col-span-7 bg-lightbg border border-gray-200/60 p-6 md:p-8 rounded-3xl shadow-sm relative">
            <div className="absolute top-4 right-4 font-mono text-[9px] text-gray-300">PRE_COMPOSE_MESSAGE_RTK</div>
            <h3 className="text-xl font-bold text-navy font-display mb-2">Simulação Rápida / Orçamento</h3>
            <p className="text-xs text-darkgray/80 font-light mb-6">Insira seus dados para encaminhar seu pedido de orçamento formatado diretamente para nossos agrimensores no WhatsApp.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="form-name" className="block text-xs font-mono font-semibold text-navy uppercase tracking-wider mb-1.5">Seu Nome / Razão Social</label>
                <input
                  type="text"
                  id="form-name"
                  required
                  placeholder="Ex: João da Silva / Agropecuária Santo André"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-medium focus:ring-1 focus:ring-medium transition-all"
                />
              </div>

              <div>
                <label htmlFor="form-city" className="block text-xs font-mono font-semibold text-navy uppercase tracking-wider mb-1.5">Cidade e Localidade do Imóvel</label>
                <input
                  type="text"
                  id="form-city"
                  required
                  placeholder="Ex: Vera Cruz / Distrito de Herveiras"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-medium focus:ring-1 focus:ring-medium transition-all"
                />
              </div>

              <div>
                <label htmlFor="form-message" className="block text-xs font-mono font-semibold text-navy uppercase tracking-wider mb-1.5">Descreva a Necessidade (Desmembramento, INCRA, APP, Medição)</label>
                <textarea
                  id="form-message"
                  required
                  rows={4}
                  placeholder="Ex: Preciso medir 25 hectares para desmembrar em herdeiros e registrar no cartório."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-medium focus:ring-1 focus:ring-medium transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm md:text-base py-3.5 px-6 rounded-xl transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                id="contact-form-submit"
              >
                <MessageSquare className="w-5 h-5" />
                Enviar Mensagem pelo WhatsApp
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
