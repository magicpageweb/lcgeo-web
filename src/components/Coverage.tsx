import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Signal, ShieldAlert, CheckCircle } from 'lucide-react';

export default function Coverage() {
  const [selectedHub, setSelectedHub] = useState<string | null>("scs");

  const hubs = [
    {
      id: 'scs',
      name: 'Santa Cruz do Sul',
      type: 'Sede Central Administrativa',
      coordinates: '29°43\'0" S, 52°25\'37" W',
      desc: 'Centro principal de inteligência técnica fundiária e atendimento a proprietários, corretores e prefeituras do polo regional.',
      stat: 'Base RTK GNSS Ativa'
    },
    {
      id: 'herveiras',
      name: 'Herveiras',
      type: 'Posto Avançado de Operações',
      coordinates: '29°24\'14" S, 52°41\'42" W',
      desc: 'Suporte mobilizado integrado e desmembramentos rurais frequentes para as regiões agrícolas de tabaco e grãos.',
      stat: 'Móvel GPS Dual Ativo'
    },
    {
      id: 'vale',
      name: 'Vale do Rio Pardo',
      type: 'Cobertura Metropolitana',
      coordinates: 'Microregião Central do RS',
      desc: 'Solução completa para municípios vizinhos (Vera Cruz, Sinimbu, Venâncio Aires, Passo do Sobrado, Pantano Grande, Rio Pardo, etc).',
      stat: 'Mapeamento Local Integral'
    },
    {
      id: 'rs',
      name: 'Todo Estado do RS',
      type: 'Mobilização Estadual de Engenharia',
      coordinates: 'Cobertura Geral Intermunicipal',
      desc: 'Atendimento a cooperativas agrícolas, frentes rodoviárias e áreas florestais ou de mineração em qualquer quadrante gaúcho.',
      stat: 'Logística de Campo Full'
    }
  ];

  return (
    <section id="atuacao" className="py-24 bg-white relative overflow-hidden">
      {/* Visual background details resembling cartographic curves (curvas de nível) */}
      <div className="absolute top-1/2 left-0 w-1/4 h-1/2 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Context and Interactive Panel Selector */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 bg-[#003F87]/10 text-delrey font-mono text-xs uppercase px-3 py-1 rounded-full border border-delrey/10">
              Área de Atuação
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy font-display leading-tight">
              Levando altíssima precisão onde o seu projeto exigir
            </h2>
            
            <p className="text-darkgray/80 text-base leading-relaxed font-light">
              Desde nossa sede administrativa em Santa Cruz do Sul, mobilizamos equipes técnicas equipadas com frotas de campo preparadas para transpor barreiras geográficas em qualquer região do Rio Grande do Sul.
            </p>

            {/* Clickable quick locations cards */}
            <div className="flex flex-col gap-3 w-full">
              {hubs.map((hub) => (
                <button
                  key={hub.id}
                  onClick={() => setSelectedHub(hub.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 focus:outline-none ${
                    selectedHub === hub.id
                      ? 'bg-navy border-navy text-white shadow-md shadow-navy/10'
                      : 'bg-lightbg border-gray-200 text-darkgray hover:bg-gray-100 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-4- h-4 shrink-0 ${
                      selectedHub === hub.id ? 'text-sky-300' : 'text-medium'
                    }`} />
                    <div>
                      <h4 className="text-sm font-bold font-display">{hub.name}</h4>
                      <p className={`text-[10px] font-mono leading-none ${
                        selectedHub === hub.id ? 'text-white/60' : 'text-gray-400'
                      }`}>{hub.type}</p>
                    </div>
                  </div>
                  <Navigation className={`w-3.5 h-3.5 transition-transform ${
                    selectedHub === hub.id ? 'rotate-95 text-sky-400 translate-x-0.5' : 'text-gray-300'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: GIS style dynamic visualization layout */}
          <div className="lg:col-span-7 bg-navy p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden min-h-[460px] flex flex-col justify-between">
            {/* GIS styled grid backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(31,94,168,0.2)_1px,transparent_1px)] [background-size:20px_20px] opacity-60 pointer-events-none" />
            
            {/* Cartographic lines drawing (abstract representation of Rio Grande do Sul map context) */}
            <div className="absolute inset-x-8 inset-y-16 flex items-center justify-center opacity-10 pointer-events-none">
              <svg className="w-full h-full text-sky-400" viewBox="0 0 500 400" fill="none" stroke="currentColor" strokeWidth="1.5">
                {/* Abstract bounds of Rio Grande do Sul */}
                <path d="M120,50 L240,40 L350,90 L450,120 L480,240 L390,320 L270,360 L180,310 L80,290 L40,180 L80,100 Z" strokeDasharray="5,5" />
                {/* Concentric rings from Santa Cruz do Sul (center hub) */}
                <circle cx="260" cy="200" r="40" />
                <circle cx="260" cy="200" r="90" />
                <circle cx="260" cy="200" r="150" />
                {/* Radar lines */}
                <line x1="260" y1="200" x2="380" y2="90" />
                <line x1="260" y1="200" x2="160" y2="290" />
                {/* Target pointers */}
                <circle cx="260" cy="200" r="5" fill="currentColor" />
                <circle cx="220" cy="160" r="4" fill="currentColor" />
              </svg>
            </div>

            {/* Hub info Display Overlay Box */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Signal className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-white/50 tracking-wider">MÓDULO GIS COORDENADAS</span>
              </div>
              <span className="text-[10px] font-mono text-sky-300">GEO_ZONE: UT-22S</span>
            </div>

            <div className="my-8 relative z-10 space-y-6">
              {hubs.map((hub) => {
                if (hub.id !== selectedHub) return null;
                return (
                  <motion.div
                    key={hub.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <span className="inline-block bg-medium/20 border border-sky-400/20 text-sky-300 font-mono text-xs px-2.5 py-0.5 rounded">
                        Coordenadas: {hub.coordinates}
                      </span>
                      <h3 className="text-2xl font-bold font-display text-white">{hub.name}</h3>
                      <p className="text-xs text-sky-300 font-mono font-semibold">{hub.type}</p>
                    </div>

                    <p className="text-white/85 text-sm md:text-base leading-relaxed font-light capitalize-first">
                      {hub.desc}
                    </p>

                    <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-mono">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Status Operacional: {hub.stat}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick map telemetry stats footer */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4 justify-between font-mono text-[10px] text-white/40">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Base L1+L2 GLONASS/GPS Ativa</span>
              </div>
              <span>Deslocamento imediato sob agendamento técnico</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
