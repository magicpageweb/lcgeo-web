import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Globe, Leaf, FileCheck, ArrowUpRight, Scale, Milestone, TreePine } from 'lucide-react';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>("topografia");

  const servicesData = [
    {
      id: 'topografia',
      title: 'Topografia de Alta Precisão',
      icon: Compass,
      shortDesc: 'Levantamentos planimétricos e planialtimétricos de alta qualidade com Estação Total e GPS Geodésico RTK.',
      longDesc: 'Realizamos mapeamentos físicos e altimétricos completos para fins urbanos, rurais, industriais e ambientais. Nosso maquinário de dupla frequência garante exatidão milimétrica para as etapas de projeto, nivelamento estrutural e demarcação.',
      badge: 'Estação Total & RTK',
      subServices: [
        'Levantamentos topográficos cadastrais',
        'Geração informatizada de curvas de nível',
        'Perfis longitudinais e seções transversais',
        'Cálculo de volume para corte e aterro',
        'Loteamentos e desmembramentos urbanos',
        'Implantação de marcos em canteiros de obras',
        'Locação para mineração e cavas industriais',
      ],
    },
    {
      id: 'georreferenciamento',
      title: 'Georreferenciamento INCRA',
      icon: Globe,
      shortDesc: 'Georreferenciamento e certificação de imóveis rurais credenciados diretamente junto ao INCRA.',
      longDesc: 'Procedimento legal obrigatório para transferência bancária, desmembramento e venda de imóveis rurais, executado em estrita conformidade com as normas técnicas vigentes e credenciais institucionais autorizadas.',
      badge: 'Lei Federal 10.267/2001',
      legalHighlight: 'Obrigatório pela Lei Federal 10.267/2001',
      subServices: [
        'Georreferenciamento de imóveis rurais',
        'Certificação junto ao SIGEF / INCRA',
        'Elaboração de memoriais descritivos técnicos',
        'Apoio técnico para retificação de área registral',
        'Demarcação física de limites e confrontações',
        'Atualização de cadastros imobiliários rurais',
      ],
    },
    {
      id: 'ambiental',
      title: 'Licenciamento & Projetos Ambientais',
      icon: Leaf,
      shortDesc: 'Soluções ambientais integradas voltadas à conservação legal e produtividade rural.',
      longDesc: 'Garantimos a regularidade ambiental de sua propriedade rural ou urbana através de assessoria técnica, estudos florestais e cadastros exigidos por órgãos de fiscalização do RS.',
      badge: 'CAR & Preservação',
      subServices: [
        'Inscrição e retificação no Cadastro Ambiental Rural (CAR)',
        'Delimitação técnica de Área de Preservação Permanente (APP)',
        'Demarcação de áreas de Reserva Legal',
        'Projetos técnicos de compensação ambiental',
        'Planos de Recuperação de Áreas Degradadas (PRAD)',
        'Manejo florestal e inventários de vegetação nativa',
      ],
    },
    {
      id: 'regularizacao',
      title: 'Regularização Fundiária',
      icon: FileCheck,
      shortDesc: 'Assessoria técnica especializada para regularização de imóveis e escrituras.',
      longDesc: 'Auxílio estratégico e agrimensura profissional para desembaraçar matrículas, usucapiões, desdobros ou unificações, prestando serviços sincronizados com advogados e cartórios de registro.',
      badge: 'Segurança Notarial',
      subServices: [
        'Instrução especializada para Usucapião Extrajudicial',
        'Projetos de Desmembramento e Remembramento',
        'Divisão e fusão amigável de glebas de terras',
        'Averbação técnica de construções e benfeitorias',
        'Retificação de medidas de divisas administrativas',
        'Organização de permissões e loteamentos populares',
      ],
    },
    {
      id: 'financiamento',
      title: 'Projetos de Financiamento Rural',
      icon: TreePine,
      shortDesc: 'Desenvolvimento de laudos e projetos agronômicos para fomento e crédito agropecuário.',
      longDesc: 'Estruturação técnica de investimentos agrícolas, projetos de drenagem, barragens e reflorestamento para obtenção de recursos de custeio bancário em todo o Vale do Rio Pardo.',
      badge: 'Crédito Agrícola',
      subServices: [
        'Projetos de Crédito Rural e custeio agropecuário',
        'Projetos técnicos de irrigação sustentável',
        'Licenciamento e dimensionamento de açudes',
        'Apoio técnico para barragens e reservatórios',
        'Estudos para fumicultura e plantios de tabaco',
        'Planejamento florestal e reflorestamento comercial',
      ],
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-navy relative overflow-hidden">
      {/* Background geographic abstract details to convey modern precision engineering */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/40 via-navy to-navy pointer-events-none" />
      
      {/* Dynamic line wave graphic in background */}
      <div className="absolute top-10 left-10 w-80 h-80 rounded-full border border-sky-400/5 flex items-center justify-center animate-[pulse_4s_infinite]">
        <div className="w-60 h-60 rounded-full border border-sky-400/5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 bg-white/5 text-sky-400 font-mono text-xs uppercase px-3 py-1 rounded-full border border-white/10 shadow-inner">
            Nosso Portfólio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Serviços Especializados de Alta Precisão
          </h2>
          <p className="text-white/70 text-base md:text-lg font-light">
            Soluções completas com apoio metodológico SIRGAS2000, equipamentos RTK GNSS e profissionais habilitados junto aos conselhos profissionais e ao INCRA.
          </p>
        </div>

        {/* 2-Column layout: Tabs/Cards on Left, Details on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Service selectors selector list */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {servicesData.map((category) => {
              const IconComp = category.icon;
              const isSelected = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 focus:outline-none relative overflow-hidden ${
                    isSelected
                      ? 'bg-medium border-sky-400 text-white shadow-lg shadow-sky-500/10 scale-[1.01]'
                      : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <div className={`p-3 rounded-xl transition-all ${
                    isSelected ? 'bg-white text-navy' : 'bg-white/5 text-sky-400'
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="grow space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-mono tracking-wider px-2 py-0.5 rounded uppercase font-bold ${
                        isSelected ? 'bg-white/15 text-white' : 'bg-sky-400/10 text-sky-300'
                      }`}>
                        {category.badge}
                      </span>
                      <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${
                        isSelected ? 'translate-x-0.5 -translate-y-0.5 text-white' : 'text-white/30'
                      }`} />
                    </div>
                    <h3 className="text-lg font-bold font-display">{category.title}</h3>
                    <p className={`text-xs leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-white/90 font-light' : 'text-white/60'
                    }`}>
                      {category.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Expand Box representing selected category details */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden min-h-[460px] flex flex-col justify-between shadow-2xl">
            {/* Background design coordinates */}
            <div className="absolute top-4 right-4 font-mono text-[9px] text-white/10">SIRGAS_ID: G800-LCGEO</div>
            
            <AnimatePresence mode="wait">
              {servicesData.map((category) => {
                if (category.id !== selectedCategory) return null;
                const IconComp = category.icon;
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 h-full flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Badge and Icon */}
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-medium text-white rounded-2xl shadow-md">
                          <IconComp className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold text-sky-400 tracking-widest uppercase">{category.badge}</span>
                          <h4 className="text-2xl font-bold text-white font-display leading-tight">{category.title}</h4>
                        </div>
                      </div>

                      {/* Legislative Highlight for Georeferenciamento */}
                      {category.legalHighlight && (
                        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-300 px-4 py-2 rounded-xl text-xs font-semibold animate-pulse">
                          <span className="w-2 h-2 rounded-full bg-red-400" />
                          {category.legalHighlight}
                        </div>
                      )}

                      {/* Main full long description */}
                      <p className="text-white/80 text-sm md:text-base leading-relaxed font-light">
                        {category.longDesc}
                      </p>

                      {/* Detailed Checklists */}
                      <div className="space-y-3 pt-4">
                        <p className="text-xs font-mono text-sky-300/80 tracking-widest uppercase font-bold">Atividades inclusas no projeto:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {category.subServices.map((sub, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2.5 text-xs text-white/95">
                              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                              <span className="leading-normal">{sub}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Quick call response connection button */}
                    <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4 justify-between">
                      <span className="text-xs text-white/50 font-mono">Precisão em cada etapa, com responsabilidade técnica (ART).</span>
                      <a
                        href="https://api.whatsapp.com/send?phone=5551997338394"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-medium hover:bg-sky-500 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors shrink-0"
                      >
                        Agendar Levantamento Técnico
                        <ArrowUpRight className="w-4 h-4 text-sky-200" />
                      </a>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
            
          </div>

        </div>

      </div>
    </section>
  );
}
