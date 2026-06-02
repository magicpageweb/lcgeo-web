import { useState } from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "h-12", light = false }: LogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/LC_GEO_logo12.png"
        alt="LCGEO Topografia e Georreferenciamento"
        className={`${className} object-contain transition-all duration-300`}
        onError={() => setImgFailed(true)}
        referrerPolicy="no-referrer"
      />
    );
  }

  // Fallback high-end SVG Logo following the exact description of the user logo:
  // "LC GEO" where the "O" is a globe with a satellite pointing beams onto it.
  return (
    <div className={`flex items-center gap-1.5 select-none font-display ${light ? 'text-white' : 'text-navy'} ${className}`}>
      <span className="text-3xl font-extrabold tracking-tight">LC</span>
      <span className={`text-3xl font-bold tracking-tight ${light ? 'text-sky-300' : 'text-medium'}`}>Ge</span>
      {/* Globe animated container for the "O" */}
      <div className="relative w-8 h-8 flex items-center justify-center">
        {/* The Orbiting Satellite */}
        <svg
          className="absolute -top-3.5 -right-3.5 w-7 h-7 text-red-500 animate-[pulse_2s_infinite] drop-shadow-[0_0_4px_rgba(239,68,68,0.7)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          {/* Satellite body and panels */}
          <rect x="8" y="8" width="8" height="8" rx="1.5" fill={light ? "#003F87" : "#0B2341"} />
          <path d="M4 10h4M16 10h4" strokeWidth="2" />
          <rect x="2" y="8" width="2" height="4" rx="0.5" fill="#1F5EA8" />
          <rect x="20" y="8" width="2" height="4" rx="0.5" fill="#1F5EA8" />
          {/* Antennas */}
          <path d="M12 8V5M10 5h4" />
          {/* Red signal beam line to the center */}
          <line x1="8" y1="16" x2="2" y2="24" stroke="red" strokeWidth="1" strokeDasharray="2,2" />
        </svg>

        {/* Globe Structure for the letter "O" */}
        <div className={`w-6 h-6 rounded-full border-2 ${light ? 'border-sky-300' : 'border-medium'} relative overflow-hidden flex items-center justify-center shadow-inner`}>
          {/* Meridians and equator */}
          <div className={`absolute inset-0 border-r border-l border-dashed opacity-50 ${light ? 'border-sky-200' : 'border-medium'}`} />
          <div className={`absolute w-full h-0 border-t opacity-50 ${light ? 'border-sky-200' : 'border-medium'}`} />
          {/* Continents inside the globe */}
          <svg className={`w-full h-full p-0.5 fill-current opacity-75 ${light ? 'text-sky-400' : 'text-delrey'}`} viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
