import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Map, Compass, Cpu, FileCheck, ArrowRight, Layers } from 'lucide-react';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Levantamento Técnico',
      icon: Search,
      desc: 'Primeira análise documental. Verificamos as matrículas registradas, mapas históricos da área, caraterísticas geográficas de vizinhos, memoriais descritivos averbados e histórico no INCRA/SIGEF.',
      details: ['Análise documental de escrituras', 'Verificação cadastral no INCRA', 'Definição do escopo geodésico', 'Coleta de dados lindeiros preexistentes']
    },
    {
      num: '02',
      title: 'Análise e Planejamento',
      icon: Map,
      desc: 'Estruturação da logística de campo. Nossos engenheiros calculam as coordenadas aproximadas, preparam os equipamentos receptores GNSS para as bandas adequadas, calibram bases RTK e planejam trajetórias em campo.',
      details: ['Planejamento logístico de campo', 'Prémontagem de marcos físicos', 'Calibração instrumental (SIRGAS2000)', 'Definição de linhas de visada local']
    },
    {
      num: '03',
      title: 'Execução em Campo',
      icon: Compass,
      desc: 'O trabalho físico de agrimensura. Equipes técnicas equipadas com Estação Total de reflexão direta e receptores GPS RTK colhem de forma rigorosa as coordenadas milimétricas de cada marco, cerca, vértice e córrego d\'água.',
      details: ['Implantação física de marcos de concreto', 'Rastreamento satélite GNSS de alta frequência', 'Medição planialtimétrica detalhada', 'Coleta de assinaturas de confrontantes']
    },
    {
      num: '04',
      title: 'Processamento de Dados',
      icon: Cpu,
      desc: 'Escritório técnico. Descarregamos as coordenadas brutas nos softwares geodésicos autorizados, fazemos o pós-processamento, ajustamos poligonais de erro, geramos as curvas de nível técnicas e montamos as plantas cadastrais.',
      details: ['Pós-processamento de dados satélite', 'Geração de plantas e desenhos CAD', 'Desenho de curvas de nível milimétricas', 'Montagem de memoriais descritivos oficiais']
    },
    {
      num: '05',
      title: 'Entrega Técnica',
      icon: FileCheck,
      desc: 'A conclusão de excelência. Entregamos a planta assinada pelo engenheiro com ART (Anotação de Responsabilidade Técnica), Certificação no INCRA (SIGEF) cadastrada, e arquivos prontos para averbação no Cartório de Registro de Imóveis.',
      details: ['Assinatura técnica com emissão de ART', 'Certificação ativa no portal INCRA', 'Entrega de vias físicas e digitais', 'Suporte pós-comercial para cartórios']
    }
  ];

  return (
    <section className="py-24 bg-lightbg relative overflow-hidden" id="processo">
      {/* Dynamic faint lines overlay */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full border border-delrey/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 bg-[#003F87]/10 text-delrey font-mono text-xs uppercase px-3 py-1 rounded-full border border-delrey/10">
            Fluxo de Trabalho
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight font-display">
            Do primeiro contato à entrega jurídica
          </h2>
          <p className="text-darkgray/80 text-base md:text-lg font-light">
            Seguimos uma metodologia estrita, normatizada e transparente de 5 etapas para que seu projeto avance sem imprevistos documentais ou erros de campo.
          </p>
        </div>

        {/* Step Numbers Track - Desktop */}
        <div className="hidden lg:flex items-center justify-between mb-12 relative px-12">
          {/* Continuous progress track connection bar */}
          <div className="absolute top-8 left-20 right-20 h-1 bg-gray-200 rounded-full pointer-events-none">
            <div
              className="h-full bg-medium rounded-full transition-all duration-500"
              style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {steps.map((st, idx) => {
            const IconComp = st.icon;
            const isActive = idx === activeStep;
            
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center gap-3 group relative z-10 focus:outline-none"
              >
                {/* Round active bubble button controller */}
                <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-medium text-white border-white shadow-xl scale-110'
                    : 'bg-white text-gray-400 border-gray-100 group-hover:border-gray-200 group-hover:text-navy hover:scale-105'
                }`}>
                  <span className="font-mono text-lg font-extrabold">{st.num}</span>
                </div>
                <span className={`text-sm font-bold transition-all duration-200 font-display ${
                  isActive ? 'text-medium font-extrabold scale-105' : 'text-gray-400'
                }`}>
                  {st.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile quick list selector */}
        <div className="lg:hidden flex overflow-x-auto gap-3 pb-4 mb-8 scrollbar-hide">
          {steps.map((st, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`px-4 py-2.5 rounded-full border text-xs font-bold font-display shrink-0 transition-colors ${
                  isActive
                    ? 'bg-medium border-medium text-white shadow-md'
                    : 'bg-white border-gray-200 text-gray-500'
                }`}
              >
                {st.num}. {st.title}
              </button>
            );
          })}
        </div>

        {/* Selected Step Description Card Box */}
        <div className="bg-white border border-gray-200/60 rounded-3xl p-6 md:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-4 right-4 font-mono text-[9px] text-gray-300">PROCESS_TRACK_NODE</div>
          
          <AnimatePresence mode="wait">
            {steps.map((st, idx) => {
              if (idx !== activeStep) return null;
              const IconComp = st.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                >
                  <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left gap-4">
                    <div className="p-5 bg-medium/10 text-medium rounded-2xl inline-flex shadow-sm">
                      <IconComp className="w-10 h-10 stroke-[1.5]" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono font-bold text-medium tracking-widest uppercase">FASE {st.num} / 05</span>
                      <h4 className="text-2xl font-extrabold text-navy font-display">{st.title}</h4>
                    </div>
                  </div>

                  <div className="md:col-span-8 space-y-6">
                    <p className="text-darkgray/90 text-sm md:text-base leading-relaxed font-light">
                      {st.desc}
                    </p>

                    <div className="bg-lightbg/60 p-5 rounded-2xl border border-gray-200/50 space-y-3">
                      <p className="text-xs font-mono text-medium font-bold uppercase tracking-widest flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-medium" />
                        Atividades operacionais específicas:
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {st.details.map((dt, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-xs text-darkgray">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                            <span>{dt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
