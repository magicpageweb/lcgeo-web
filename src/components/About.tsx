import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Compass, MapPin, Calendar, CheckSquare } from 'lucide-react';

export default function About() {
  const [activeStage, setActiveStage] = useState(4); // Default select the newest 'Hoje' stage

  const timelineEvents = [
    {
      year: '2007',
      title: 'Fundação da LCGEO',
      description: 'Lançamento da empresa em Santa Cruz do Sul, focada em atender proprietários locais com levantamentos topográficos.',
      icon: Calendar,
    },
    {
      year: '2010',
      title: 'Expansão Regional',
      description: 'Estruturação de nova equipe técnica e expansão dos serviços de topografia rural para o Vale do Rio Pardo.',
      icon: Compass,
    },
    {
      year: '2015',
      title: 'Credenciamento INCRA',
      description: 'Pleno credenciamento técnico de nossos profissionais junto ao INCRA para a realização de Georreferenciamentos sob a Lei 10.267/01.',
      icon: Award,
    },
    {
      year: '2020',
      title: 'Modernização Tecnológica',
      description: 'Adoção avançada de receptores de dupla frequência em tempo real (GPS RTK GNSS), sistemas com drones, mapeamentos e volumetria computadorizada.',
      icon: CheckSquare,
    },
    {
      year: 'Hoje',
      title: 'Atuação Estadual',
      description: 'Equipe de liderança setorial prestando serviços especializados para multinacionais, produtores de tabaco e grãos, e prefeituras em todo o RS.',
      icon: MapPin,
    },
  ];

  return (
    <section id="empresa" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative curves background */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-500/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-96 h-96 bg-medium/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text columns */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 bg-[#003F87]/10 text-delrey font-mono text-xs uppercase px-3 py-1 rounded-full border border-delrey/10">
              Sobre Nós
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy font-display leading-tight">
              Experiência que gera confiança técnica
            </h2>
            
            <div className="text-darkgray/80 space-y-4 text-base leading-relaxed">
              <p className="font-semibold text-navy">
                Desde 2007, a LCGEO se destaca como a principal empresa de topografia no Vale do Rio Pardo, entregando soluções técnicas de alta precisão para clientes públicos e privados.
              </p>
              <p>
                Com forte presença na região do Vale do Rio Pardo e atuação de destaque em todo o Rio Grande do Sul,
                desenvolvemos projetos que unem equipamentos certificados de última geração, conhecimento normativo profundo e segurança jurídica.
              </p>
              <p>
                Nosso foco está na regularização fundiária rural e urbana, transformando complexidades cadastrais e dados geométricos do território
                em informações confiáveis, prontas e seguras para o desenvolvimento dos negócios dos nossos parceiros.
              </p>
            </div>

            {/* Quick trust badges */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-150 w-full">
              <div>
                <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">Sede Central</p>
                <p className="text-sm font-bold text-navy">Santa Cruz do Sul – RS</p>
              </div>
              <div>
                <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">Responsabilidade</p>
                <p className="text-sm font-bold text-navy">Segurança Fundiária Integral</p>
              </div>
            </div>
          </div>

          {/* Timeline columns */}
          <div className="lg:col-span-7 flex flex-col gap-8 bg-lightbg/60 p-6 md:p-8 rounded-3xl border border-gray-200/50 shadow-sm relative">
            <div>
              <p className="text-xs font-mono text-medium uppercase tracking-widest font-bold">Desenvolvimento Histórico</p>
              <p className="text-xl font-bold text-navy font-display mt-0.5">Nossa Cronologia de Evolução</p>
            </div>

            {/* Timeline Track Nodes clickable controllers */}
            <div className="relative pt-2 pb-2">
              {/* Connecting line */}
              <div className="absolute top-8 left-6 right-6 h-1.5 bg-gray-200 rounded-full pointer-events-none">
                <div
                  className="h-full bg-medium rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${(activeStage / (timelineEvents.length - 1)) * 100}%` }}
                />
              </div>

              {/* Clickable years milestones */}
              <div className="flex justify-between relative z-10">
                {timelineEvents.map((evt, idx) => {
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={evt.year}
                      onClick={() => setActiveStage(idx)}
                      className="flex flex-col items-center gap-2 group focus:outline-none"
                    >
                      {/* Interactive round dot indicator */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-mono text-sm font-bold border-2 transition-all duration-300 ${
                          isActive
                            ? 'bg-medium text-white border-medium shadow-md scale-110'
                            : 'bg-white text-gray-400 border-gray-200 group-hover:border-gray-300 group-hover:text-navy hover:scale-105'
                        }`}
                      >
                        {evt.year === 'Hoje' ? '★' : evt.year.substring(2)}
                      </div>
                      <span
                        className={`text-xs font-bold font-mono tracking-wider transition-colors duration-200 ${
                          isActive ? 'text-medium font-extrabold' : 'text-gray-400'
                        }`}
                      >
                        {evt.year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Interactive Stage Display Cards */}
            <div className="min-h-[160px] bg-white p-6 rounded-2xl border border-gray-150 shadow-inner relative overflow-hidden flex flex-col justify-center">
              {/* Topographic faint contour inside card */}
              <div className="absolute -right-16 -bottom-16 w-44 h-44 rounded-full border border-gray-100 flex items-center justify-center pointer-events-none">
                <div className="w-32 h-32 rounded-full border border-gray-100" />
                <div className="w-20 h-20 rounded-full border border-gray-100" />
              </div>

              {timelineEvents.map((evt, idx) => {
                if (idx !== activeStage) return null;
                const IconComponent = evt.icon;
                return (
                  <motion.div
                    key={evt.year}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col md:flex-row gap-4 items-start relative z-10"
                  >
                    <div className="p-3 bg-delrey text-white rounded-xl shadow-md min-w-[48px] flex items-center justify-center">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <span className="inline-block bg-medium/10 text-medium font-mono text-xs font-bold px-2.5 py-0.5 rounded">
                        Ano: {evt.year}
                      </span>
                      <h4 className="text-lg font-bold text-navy leading-tight">{evt.title}</h4>
                      <p className="text-sm text-darkgray/80 leading-relaxed capitalize-first">
                        {evt.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
