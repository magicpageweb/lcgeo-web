import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'Início', href: '#inicio' },
    { name: 'Empresa', href: '#empresa' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Atuação', href: '#atuacao' },
    { name: 'Contato', href: '#contato' },
    { name: '📞 (51) 99733-8394', href: 'tel:+5551997338394' },
  ];

  return (
    <footer className="bg-navy border-t border-white/10 text-white/50 py-12 md:py-16 relative overflow-hidden" id="page-footer">
      {/* Structural background coordinates lines mimicking survey quadrants */}
      <div className="absolute right-10 bottom-10 font-mono text-[9px] text-white/5 opacity-50 select-none">
        GRID: SIRGAS2000_ZONE_22S
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start pb-12 border-b border-white/5">
          
          {/* Logo and Slogan descriptor Column */}
          <div className="md:col-span-5 space-y-4">
            <Logo className="h-10 md:h-12" isFooter={true} />
            <p className="text-white/80 font-bold font-display text-sm tracking-wide">
              Precisão técnica para transformar território em informação.
            </p>
            <p className="text-xs leading-relaxed max-w-sm">
              LCGEO Topografia e Georreferenciamento. Soluções completas sob rígida conformidade legal e tecnologia GNSS/RTK multibanda no Vale do Rio Pardo e em todo o Rio Grande do Sul.
            </p>
          </div>

          {/* Quick links indexes Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-white tracking-widest uppercase">Explore</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {links.map((ln) => (
                <a
                  key={ln.name}
                  href={ln.href}
                  className="text-white/50 hover:text-sky-300 transition-colors"
                >
                  {ln.name}
                </a>
              ))}
            </div>
          </div>

          {/* Core Credentials Column */}
          <div className="md:col-span-4 space-y-4 text-xs">
            <h4 className="text-xs font-mono font-bold text-white tracking-widest uppercase text-left">Homologações Técnicas</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>Profissionais com registro em conselho de classe</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>Credenciamento INCRA para Georreferenciamento</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>Responsabilidade Técnica (ART) emitida em campo</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copywrite legal layout block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px]">
          <p>© {currentYear} LCGEO. Todos os direitos reservados.</p>
          <div className="flex gap-4 items-center">
            <span>Santa Cruz do Sul - RS</span>
            <span className="text-white/20">|</span>
            <span>Mapeando com Rigor e Segurança</span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <a 
              href="https://www.magicpage.com.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/30 hover:text-white/70 transition-colors hidden sm:inline"
            >
              Desenvolvido por MagicPage Websites
            </a>
          </div>
          <a 
            href="https://www.magicpage.com.br" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white/70 transition-colors sm:hidden"
          >
            Desenvolvido por MagicPage Websites
          </a>
        </div>

      </div>
    </footer>
  );
}
