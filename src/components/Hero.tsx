import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Users, MapPin, ChevronDown, CheckCircle, RefreshCw } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [coordinates, setCoordinates] = useState({ lat: '-29.7182', lng: '-52.4275' }); // Santa Cruz do Sul coordinates

  // Generate dynamic-looking GPS coordinates occasionally to simulate live geospatial tracking
  useEffect(() => {
    const interval = setInterval(() => {
      const latOffset = (Math.random() - 0.5) * 0.01;
      const lngOffset = (Math.random() - 0.5) * 0.01;
      setCoordinates({
        lat: (-29.7182 + latOffset).toFixed(5),
        lng: (-52.4275 + lngOffset).toFixed(5),
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // HTML5 Canvas animation representing topographic waves, geodetic grid, and orbital satellite
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    let angle = 0;
    const dots: { x: number; y: number; size: number; alpha: number }[] = [];

    // Initialize starry constellation background
    for (let i = 0; i < 60; i++) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep Blue Space Gradient
      const spaceGrad = ctx.createLinearGradient(0, 0, 0, height);
      spaceGrad.addColorStop(0, '#020C1F'); // extremely dark space blue
      spaceGrad.addColorStop(0.5, '#0B2341'); // navy
      spaceGrad.addColorStop(1, '#001E3D'); // deep indigo
      ctx.fillStyle = spaceGrad;
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Constellation Stars
      dots.forEach((dot) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${dot.alpha + Math.sin(angle + dot.x) * 0.15})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw Geodetic Coordinate Grid Line System
      ctx.strokeStyle = 'rgba(31, 94, 168, 0.12)';
      ctx.lineWidth = 1;
      const gridSize = 100;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 3. Draw Radar concentric range finder vector circle (in the background right-hand)
      const radarX = width * 0.75;
      const radarY = height * 0.45;
      const maxRadius = Math.min(width, height) * 0.35;

      ctx.strokeStyle = 'rgba(31, 94, 168, 0.13)';
      ctx.lineWidth = 1;
      for (let r = 80; r < maxRadius; r += 80) {
        ctx.beginPath();
        ctx.arc(radarX, radarY, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw radar scanning sweep hand
      angle += 0.005;
      ctx.strokeStyle = 'rgba(31, 94, 168, 0.18)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(radarX, radarY);
      ctx.lineTo(
        radarX + Math.cos(angle) * maxRadius,
        radarY + Math.sin(angle) * maxRadius
      );
      ctx.stroke();

      // Axis label coordinates
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.font = '9px var(--font-mono)';
      ctx.fillText(`RANGE: ${(maxRadius * 5.4).toFixed(0)}m FWD`, radarX + 15, radarY - 15);

      // 4. Draw Topographic Wireframe Hills
      ctx.strokeStyle = 'rgba(31, 94, 168, 0.25)';
      ctx.lineWidth = 1.2;
      const lines = 12;
      const points = 45;

      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        const lineOffsetMultiplier = l / lines;
        const lineY = height - 120 + lineOffsetMultiplier * 100; // stagger downwards

        // Adjust opacity: front wave lines are clearer
        ctx.strokeStyle = `rgba(31, 94, 168, ${0.1 + lineOffsetMultiplier * 0.32})`;

        for (let p = 0; p <= points; p++) {
          const ratio = p / points;
          const mapX = ratio * width;

          // Trigonometric wave with interference patterns to look like natural valley curves
          const waveElevation =
            Math.sin(ratio * Math.PI * 2.5 + angle * 0.4) * 35 * (1 - lineOffsetMultiplier * 0.5) +
            Math.cos(ratio * Math.PI * 4.5 - angle * 0.2) * 15 +
            Math.sin(ratio * Math.PI * 9.0) * 4 * lineOffsetMultiplier;

          // Introduce a valley dip in the center-left to isolate copy space
          const cleanCenterCorrection = Math.sin(ratio * Math.PI) * 50;
          const topographyY = lineY - waveElevation - cleanCenterCorrection * (1.1 - lineOffsetMultiplier);

          if (p === 0) {
            ctx.moveTo(mapX, topographyY);
          } else {
            ctx.lineTo(mapX, topographyY);
          }
        }
        ctx.stroke();
      }

      // 5. Orbiting geostationary satellite sending laser telemetry points to earth
      const satOrbitR = maxRadius - 20;
      const satAngle = angle * 0.6; // slightly slower
      const satX = radarX + Math.cos(satAngle) * satOrbitR;
      const satY = radarY + Math.sin(satAngle) * satOrbitR;

      // Draw connection lines representing geocentric positioning to earth point
      // Target pointing to an arbitrary center intersection
      const targetPointX = radarX - 40;
      const targetPointY = height - 120;

      ctx.strokeStyle = 'rgba(239, 68, 68, 0.33)'; // translucent red laserbeams
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(satX, satY);
      ctx.lineTo(targetPointX, targetPointY);
      ctx.stroke();

      // Satellite body point
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(satX, satY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Laser signal target point ring
      ctx.strokeStyle = '#EF4444';
      ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
      ctx.beginPath();
      ctx.arc(targetPointX, targetPointY, 6 + Math.sin(angle * 7) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fill();

      // Draw dynamic RTK GPS bubble
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.font = '8px var(--font-mono)';
      ctx.fillText("SAT-LINK_OK", satX + 10, satY + 3);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Dynamic Animated Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

      {/* Grid Overlay Mask */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent pointer-events-none" />

      {/* Floating GPS HUD Indicators */}
      <div className="absolute top-28 right-6 md:right-12 z-10 font-mono text-xs text-sky-300/80 bg-navy/80 backdrop-blur-md px-4 py-2.5 rounded-lg border border-white/10 shadow-lg tracking-wider hidden sm:flex items-center gap-2">
        <Compass className="w-4 h-4 text-sky-400 rotate-12 animate-pulse" />
        <div>
          <p className="text-[10px] text-white/50 uppercase">RTK GPS Georreferenciado</p>
          <p className="text-white">Lat: {coordinates.lat} | Lng: {coordinates.lng}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Typography */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-medium/15 text-sky-300 font-mono text-xs uppercase px-4 py-1.5 rounded-full border border-sky-500/20 shadow-inner"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
              Engenharia & Geotecnologia
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.1]"
            >
              Topografia e Georreferenciamento com <span className="text-sky-400">Precisão</span> e Segurança
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white/80 text-base md:text-lg leading-relaxed max-w-2xl font-light"
            >
              Atendemos empresas, produtores e proprietários com soluções completas de topografia em Santa Cruz do Sul e região. Realizamos levantamentos topográficos com GPS RTK de alta precisão e georreferenciamento INCRA no Rio Grande do Sul.
            </motion.p>

            {/* CTA action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4"
            >
              <a
                href="https://api.whatsapp.com/send?phone=5551997338394"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-medium hover:bg-sky-500 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-sky-500/10 active:scale-95 transition-all text-center group border border-white/10"
              >
                Solicitar Orçamento
                <Compass className="w-4 h-4 text-sky-200 transition-transform duration-350 group-hover:rotate-180" />
              </a>
              <a
                href="#servicos"
                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium text-base px-8 py-4 rounded-xl backdrop-blur-sm border border-white/15 transition-colors text-center"
              >
                Conhecer Serviços
              </a>
            </motion.div>
          </div>

          {/* Interactive HUD Bento Box Panel on Right */}
          <div className="lg:col-span-5 relative w-full h-full flex items-center justify-center">
            {/* Visual satellite/RTK geodetic target circles */}
            <div className="relative w-full max-w-[380px] aspect-square rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
              {/* Corner markings like a blueprint map element */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-sky-400" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-sky-400" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-sky-400" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-sky-400" />

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">CONEXÃO SATÉLITE</span>
                <span className="inline-flex items-center gap-1.5 bg-green-500/10 text-green-400 font-mono text-[9px] px-2 py-0.5 rounded-full border border-green-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  LIVE COMPASS ACTIVE
                </span>
              </div>

              {/* Vector grid compass container */}
              <div className="relative my-4 flex items-center justify-center w-full grow">
                <div className="w-40 h-40 rounded-full border border-white/10 flex items-center justify-center relative bg-navy/40">
                  {/* Axis lines */}
                  <div className="absolute w-full h-0 border-t border-white/5" />
                  <div className="absolute h-full w-0 border-l border-white/5" />
                  <div className="text-[9px] font-mono absolute top-2 text-white/30">N</div>
                  <div className="text-[9px] font-mono absolute bottom-2 text-white/30">S</div>
                  <div className="text-[9px] font-mono absolute left-2 text-white/30">W</div>
                  <div className="text-[9px] font-mono absolute right-2 text-white/30 font-bold">E</div>

                  {/* Rotating grid line */}
                  <div className="w-36 h-36 border border-sky-500/10 rounded-full flex items-center justify-center rotate-45 border-dashed" />
                  <div className="w-24 h-24 border border-sky-500/30 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                    <div className="w-2.5 h-2.5 rounded-full bg-sky-400 absolute top-0 -left-1" />
                  </div>
                  <div className="absolute text-center bg-navy/90 p-2.5 rounded-xl border border-white/5 shadow-md">
                    <span className="block text-[8px] font-mono text-white/40 uppercase">ELEVATION</span>
                    <span className="text-lg font-mono text-white font-bold tracking-tight">138.4m</span>
                  </div>
                </div>
              </div>

              {/* Base technical footer */}
              <div className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center justify-between font-mono text-[10px] text-white/60">
                <div className="flex items-center gap-1.5">
                  <RefreshCw className="w-3 h-3 text-sky-400 animate-spin" />
                  <span>REF_SYSTEM: SIRGAS2000</span>
                </div>
                <span className="font-bold text-sky-300">RS_GRID-ST2</span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic numerical counter metrics ribbon */}
        <div className="mt-16 md:mt-24 pt-8 md:pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          <div className="flex items-start gap-4 justify-center md:justify-start">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-sky-400">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-white font-display">+18 anos</p>
              <p className="text-white/60 text-sm tracking-wide">De sólida experiência</p>
            </div>
          </div>

          <div className="flex items-start gap-4 justify-center md:justify-start">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-sky-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-white font-display">+500 projetos</p>
              <p className="text-white/60 text-sm tracking-wide">Realizados com alta precisão</p>
            </div>
          </div>

          <div className="flex items-start gap-4 justify-center md:justify-start">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-sky-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-white font-display">Todo o RS</p>
              <p className="text-white/60 text-sm tracking-wide">Atendimento intermunicipal e estadual</p>
            </div>
          </div>

        </div>

        {/* Down Arrow Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/40 flex flex-col items-center gap-1.5 cursor-pointer hover:text-white transition-colors">
          <a href="#empresa" className="flex flex-col items-center">
            <span className="text-[9px] font-mono uppercase tracking-widest">DESCOBRIR</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
