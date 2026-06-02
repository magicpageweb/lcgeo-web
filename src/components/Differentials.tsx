import { motion } from 'motion/react';
import { CalendarRange, Award, Cpu, Scale, Map, HelpCircle, Shield, ChevronRight } from 'lucide-react';

export default function Differentials() {
  const diffs = [
    {
      id: 'years',
      title: 'Desde 2007',
      desc: 'Mais de 18 anos de atuação ininterrupta, garantindo experiência acumulada e domínio completo das complexidades fundiárias regionais.',
      icon: CalendarRange,
      color: 'text-sky-500',
      bg: 'bg-sky-50',
    },
    {
      id: 'team',
      title: 'Equipe Especializada',
      desc: 'Profissionais altamente capacitados, credenciados junto ao conselho profissional correspondente e atestados pelo INCRA para certificações.',
      icon: Award,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      id: 'tech',
      title: 'Tecnologia de Precisão',
      desc: 'Utilização intensiva de GPS RTK GNSS multibanda, Estação Total de alta leitura angular e ferramentas geotecnológicas modernas.',
      icon: Cpu,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
    },
    {
      id: 'legal',
      title: 'Segurança Jurídica',
      desc: 'Projetos desenhados e executados em total conformidade com a legislação federal, normas estaduais e especificações notariais.',
      icon: Scale,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
    },
    {
      id: 'region',
      title: 'Atendimento Amplo',
      desc: 'Forte atuação no Vale do Rio Pardo, com equipes móveis preparadas para cobrir todo o Rio Grande do Sul e outros estados produtores.',
      icon: Map,
      color: 'text-indigo-500',
      bg: 'bg-indigo-50',
    }
  ];

  return (
    <section id="diferenciais" className="py-24 bg-lightbg relative overflow-hidden">
      {/* Blueprint topo lines in background overlay */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#003F87_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Circle decorations representing GPS Satellites */}
      <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-medium animate-ping pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-2 h-2 rounded-full bg-red-500 animate-ping pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#003F87]/10 text-delrey font-mono text-xs uppercase px-3 py-1 rounded-full border border-delrey/10">
              Nossos Pilares
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy font-display leading-tight">
              Diferenciais que consolidam nossa liderança
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-darkgray/80 text-sm md:text-base leading-relaxed font-light">
              Unimos o rigor científico da engenharia à agilidade procedimental para que seu imóvel rural ou urbano se mantenha protegido, regular e valorizado.
            </p>
          </div>
        </div>

        {/* Bento Box Layout / 5-Column Flex-Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {diffs.map((diff, index) => {
            const IconComponent = diff.icon;
            
            return (
              <div
                key={diff.id}
                className={`bg-white border border-gray-200/60 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300 group ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex flex-col gap-5 justify-between h-full">
                  <div className="space-y-4">
                    {/* Circle icon with colored background */}
                    <div className={`p-4 rounded-xl inline-flex ${diff.bg} ${diff.color} transition-transform duration-300 group-hover:scale-105`}>
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-navy font-display tracking-tight flex items-center gap-1">
                      {diff.title}
                    </h3>
                    
                    <p className="text-sm text-darkgray/80 leading-relaxed capitalize-first">
                      {diff.desc}
                    </p>
                  </div>

                  {/* Aesthetic technical detail lines */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between font-mono text-[9px] text-gray-400">
                    <span>PILAR_ST_0{index + 1}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-medium transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fast CTA box inside differentials section */}
        <div className="mt-12 bg-navy rounded-2xl p-6 md:p-8 border border-white/15 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* Blueprint radar sweep decoration back in this mini card */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-sky-400/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="space-y-2 relative z-10 text-center md:text-left">
            <h4 className="text-lg font-bold text-white font-display">Deseja uma análise cadastral preliminar de sua área?</h4>
            <p className="text-xs text-white/70 font-light max-w-xl">Divida suas dúvidas com nossos engenheiros credenciados. Prestamos assessoria prévia para loteamentos, INCRA, e projetos rurais.</p>
          </div>

          <a
            href="https://api.whatsapp.com/send?phone=5551997338394"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-medium hover:bg-sky-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors relative z-10 shrink-0"
          >
            Falar com Engenheiro RJ-GNSS
          </a>
        </div>

      </div>
    </section>
  );
}
