import { useState, useEffect } from 'react';
import { Menu, X, MessageSquare } from 'lucide-react';
import Logo from './Logo';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Início', href: '#inicio' },
    { name: 'Empresa', href: '#empresa' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Atuação', href: '#atuacao' },
    { name: 'Contato', href: '#contato' },
  ];

  const whatsappUrl = "https://api.whatsapp.com/send?phone=5551997338394";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-navy/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo element */}
          <a href="#inicio" className="flex items-center" id="header-logo-link">
            <Logo className="h-10 md:h-12" light={true} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium tracking-wide text-white/80 hover:text-white transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-400 transition-all duration-350 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Budget Button */}
          <div className="hidden lg:block">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-medium hover:bg-delrey text-white font-medium text-sm px-5 py-2.5 rounded-full shadow-md shadow-black/20 hover:shadow-sky-500/10 border border-white/10 transition-all duration-300 transform hover:-translate-y-0.5"
              id="header-budget-btn"
            >
              <MessageSquare className="w-4 h-4 text-sky-300" />
              Solicitar Orçamento
            </a>
          </div>

          {/* Mobile hamburger icon */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-1 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Abrir Menu"
              id="header-mobile-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed inset-0 top-[64px] bg-navy/98 backdrop-blur-lg z-40 transition-transform duration-350 md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col p-6 space-y-4">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white/90 border-b border-white/5 pb-3 hover:text-sky-300 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-medium text-white p-3.5 rounded-xl font-semibold shadow-lg shadow-sky-500/5 hover:bg-sky-500 transition-colors"
          >
            <MessageSquare className="w-5 h-5 text-sky-200" />
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </header>
  );
}
