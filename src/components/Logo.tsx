import { useState } from 'react';

interface LogoProps {
  className?: string;
  isFooter?: boolean;
}

export default function Logo({ className = "h-12", isFooter = false }: LogoProps) {
  // O usuário solicitou usar a mesma logo do footer também no topo
  const logoSrc = "/lcgeo-logo-footer.png";
  
  return (
    <img
      src={logoSrc}
      alt="LCGEO Topografia e Georreferenciamento"
      className={`${className} object-contain transition-all duration-300`}
      referrerPolicy="no-referrer"
    />
  );
}
