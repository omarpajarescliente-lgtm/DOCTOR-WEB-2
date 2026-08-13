import { useState } from 'react';
import { 
  CheckCircle2, 
  GraduationCap, 
  User, 
  Star, 
  ArrowRight,
  Award,
  Globe,
  Maximize2,
  ExternalLink,
  X
} from 'lucide-react';
import { ViewPath } from '../types';
import { siteConfig } from '../config';

// Import real photos of Dr. Omar Pajares
import { 
  doctorDeskImg, 
  doctorEcografiaImg, 
  doctorCelulasMadreImg, 
  doctorCutoutCleanImg, 
  clinicBgImg,
  aaomCertificateImg
} from '../assets/imageData';

// Clean SVG USA Flag Component
const UsFlagImg = ({ className = "w-6 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 741 390" className={`${className} rounded-[2px] shadow-sm border border-white/40 inline-block align-middle shrink-0`}>
    <rect width="741" height="390" fill="#b22234"/>
    <path d="M0,30H741M0,90H741M0,150H741M0,210H741M0,270H741M0,330H741" stroke="#fff" strokeWidth="30"/>
    <rect width="296.4" height="210" fill="#3c3b6e"/>
    <g fill="#fff">
      <polygon points="24.7,15 28.2,25.8 39.5,25.8 30.3,32.4 33.8,43.2 24.7,36.6 15.5,43.2 19,32.4 9.8,25.8 21.1,25.8"/>
      <polygon points="74.1,15 77.6,25.8 88.9,25.8 79.7,32.4 83.2,43.2 74.1,36.6 64.9,43.2 68.4,32.4 59.2,25.8 70.5,25.8"/>
      <polygon points="123.5,15 127,25.8 138.3,25.8 129.1,32.4 132.6,43.2 123.5,36.6 114.3,43.2 117.8,32.4 108.6,25.8 119.9,25.8"/>
      <polygon points="172.9,15 176.4,25.8 187.7,25.8 178.5,32.4 182,43.2 172.9,36.6 163.7,43.2 167.2,32.4 158,25.8 169.3,25.8"/>
      <polygon points="222.3,15 225.8,25.8 237.1,25.8 227.9,32.4 231.4,43.2 222.3,36.6 213.1,43.2 216.6,32.4 207.4,25.8 218.7,25.8"/>
      <polygon points="271.7,15 275.2,25.8 286.5,25.8 277.3,32.4 280.8,43.2 271.7,36.6 262.5,43.2 266,32.4 256.8,25.8 268.1,25.8"/>

      <polygon points="49.4,50 52.9,60.8 64.2,60.8 55,67.4 58.5,78.2 49.4,71.6 40.2,78.2 43.7,67.4 34.5,60.8 45.8,60.8"/>
      <polygon points="98.8,50 102.3,60.8 113.6,60.8 104.4,67.4 107.9,78.2 98.8,71.6 89.6,78.2 93.1,67.4 83.9,60.8 95.2,60.8"/>
      <polygon points="148.2,50 151.7,60.8 163,60.8 153.8,67.4 157.3,78.2 148.2,71.6 139,78.2 142.5,67.4 133.3,60.8 144.6,60.8"/>
      <polygon points="197.6,50 201.1,60.8 212.4,60.8 203.2,67.4 206.7,78.2 197.6,71.6 188.4,78.2 191.9,67.4 182.7,60.8 194,60.8"/>
      <polygon points="247,50 250.5,60.8 261.8,60.8 252.6,67.4 256.1,78.2 247,71.6 237.8,78.2 241.3,67.4 232.1,60.8 243.4,60.8"/>

      <polygon points="24.7,85 28.2,95.8 39.5,95.8 30.3,102.4 33.8,113.2 24.7,106.6 15.5,113.2 19,102.4 9.8,95.8 21.1,95.8"/>
      <polygon points="74.1,85 77.6,95.8 88.9,95.8 79.7,102.4 83.2,113.2 74.1,106.6 64.9,113.2 68.4,102.4 59.2,95.8 70.5,95.8"/>
      <polygon points="123.5,85 127,95.8 138.3,95.8 129.1,102.4 132.6,113.2 123.5,106.6 114.3,113.2 117.8,102.4 108.6,95.8 119.9,95.8"/>
      <polygon points="172.9,85 176.4,95.8 187.7,95.8 178.5,102.4 182,113.2 172.9,106.6 163.7,113.2 167.2,102.4 158,95.8 169.3,95.8"/>
      <polygon points="222.3,85 225.8,95.8 237.1,95.8 227.9,102.4 231.4,113.2 222.3,106.6 213.1,113.2 216.6,102.4 207.4,95.8 218.7,95.8"/>
      <polygon points="271.7,85 275.2,95.8 286.5,95.8 277.3,102.4 280.8,113.2 271.7,106.6 262.5,113.2 266,102.4 256.8,95.8 268.1,95.8"/>
    </g>
  </svg>
);

interface DoctorViewProps {
  onNavigate: (view: ViewPath) => void;
  onOpenAppointmentModal?: (msg?: string) => void;
}

export default function DoctorView({ onNavigate, onOpenAppointmentModal }: DoctorViewProps) {
  const [showCertModal, setShowCertModal] = useState(false);

  const handleCtaClick = () => {
    if (onOpenAppointmentModal) {
      onOpenAppointmentModal('Hola Dr. Omar Pajares, me comunico desde la página web para agendar una cita médica especializada.');
    } else {
      onNavigate('/reservar-cita');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  const trajectoryItems = [
    "Médico Especialista en Medicina Física y Rehabilitación.",
    "Certificado Internacional por la AAOM (American Association of Orthopaedic Medicine, USA - IROM-C).",
    "Entrenamiento e Intervencionismo en Ecografía Musculoesquelética en Tiempo Real.",
    "Enfoque Avanzado en Medicina Regenerativa: Células Madre, PRP, Exosomas y Proloterapia."
  ];

  return (
    <div className="bg-white text-slate-900 overflow-x-hidden font-sans">
      
      {/* 1. HERO BANNER - Clinic Background Overlay & Piskulich Framed Doctor Image */}
      <section className="relative bg-[#00243d] text-white pt-4 sm:pt-6 md:pt-8 pb-0">
        {/* Background Clinic Image with Dark Teal Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={clinicBgImg} 
            alt="Consultorio médico Dr. Omar Pajares" 
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/images/dr_omar_consultorio_real_v2.jpg";
            }}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001c30]/95 via-[#002b47]/90 to-[#001a2e]/95 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12 items-center">
            
            {/* Title & Headline Left */}
            <div className="md:col-span-7 space-y-4 text-left z-10">
              <span className="inline-block bg-[#00c3e6] text-white text-xs font-black uppercase tracking-widest px-3.5 py-1.5 rounded-md font-mono shadow-sm">
                MEDICINA REGENERATIVA ECOGUIADA
              </span>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight leading-none drop-shadow-md">
                DR. OMAR<br />PAJARES
              </h1>
              
              <p className="text-lg md:text-xl font-bold text-cyan-300 tracking-wide pt-1">
                Médico Fisiatra — Esp. en Medicina Regenerativa
              </p>

              <p className="text-sm md:text-base text-slate-200 max-w-xl leading-relaxed pt-2 font-medium">
                Tratamiento especializado en <strong className="text-white">Rodilla (Artrosis y Meniscos Rotos) y Hernia Discal Lumbar</strong> mediante infiltraciones ecoguiadas de Plasma Rico en Plaquetas (PRP), Exosomas y Células Madre.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={handleCtaClick}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#00c3e6] hover:bg-white hover:text-[#00243d] text-white px-8 py-4 font-black uppercase tracking-wider text-xs md:text-sm transition-all duration-300 hover:scale-105 shadow-xl shadow-cyan-950/50"
                >
                  <span>AGENDAR CITA MÉDICA</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Doctor Hero Image Right (Large Cutout Image) */}
            <div className="md:col-span-5 relative flex flex-col items-center justify-end h-full pt-2 md:pt-0 z-20">
              <div className="relative w-full max-w-[340px] sm:max-w-[440px] md:max-w-[520px] lg:max-w-[620px] flex items-end justify-center">
                {/* Soft ambient cyan backlight radial glow behind doctor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-full bg-cyan-400/25 blur-3xl -z-10 pointer-events-none"></div>

                {/* Large Doctor Cutout Image */}
                <div className="relative w-full flex items-end justify-center pointer-events-none pb-0 translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20">
                  <img
                    src={doctorCutoutCleanImg}
                    alt="Dr. Omar Pajares Tequen"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/dr_omar_cutout_real_v2.png";
                    }}
                    className="w-auto h-[320px] sm:h-[420px] md:h-[500px] lg:h-[620px] xl:h-[680px] max-w-full object-contain object-bottom filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:scale-[1.01] pointer-events-auto"
                  />
                </div>

                {/* Floating Info Badge lowered on the doctor image */}
                <div className="absolute bottom-12 sm:bottom-16 md:bottom-20 left-0 sm:-left-2 bg-[#021827]/95 backdrop-blur-md border border-cyan-400/30 rounded-xl p-3 shadow-2xl text-white z-30 min-w-[200px] max-w-[240px]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">DR. OMAR PAJARES</span>
                  </div>
                  <p className="text-xs font-bold text-white leading-tight">Médico Fisiatra</p>
                  <p className="text-[11px] text-cyan-100/90 font-normal leading-snug mt-0.5">Especialista en Medicina Regenerativa</p>
                  <p className="text-[10px] text-cyan-300/80 font-medium mt-1.5 pt-1 border-t border-cyan-500/20">{siteConfig.cmp && siteConfig.rne ? `${siteConfig.cmp} · ${siteConfig.rne}` : 'Jesús María — Lima, Perú'}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Curved Wave Bottom Divider (Piskulich signature style) */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-30">
          <svg className="relative block w-full h-12 md:h-20 text-white fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,60 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* 2. SECTION 2: STATS & ¿QUIÉN SOY? (Piskulich Layout Clone) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Left Block: 3 Bullet Stats with Cyan Checks */}
            <div className="lg:col-span-4 space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00c3e6] text-white font-black shadow-md">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-extrabold text-slate-950">+45,000 Infiltraciones Ecoguiadas</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">Procedimientos guiados por ecografía in situ para máxima precisión y seguridad.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00c3e6] text-white font-black shadow-md">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-extrabold text-slate-950">+12,000 Pacientes Tratados</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">Casos con alta efectividad en alivio del dolor y recuperación de movilidad sin cirugías.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00c3e6] text-white font-black shadow-md">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-extrabold text-slate-950">+10 Años de Experiencia</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">Dedicados exclusivamente al tratamiento regenerativo de articulaciones y columna.</p>
                </div>
              </div>
            </div>

            {/* Center Block: Doctor Image Frame with Offset Deep Navy Border */}
            <div className="lg:col-span-4 flex justify-center my-6 lg:my-0">
              <div className="relative w-full max-w-[320px]">
                {/* Deep Steel Ocean Navy Background Card Frame */}
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-[#00385d]"></div>
                
                {/* Foreground Image Container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-slate-100 border-2 border-slate-200 shadow-xl group">
                  <img 
                    src={doctorDeskImg} 
                    alt="Dr. Omar Pajares Tequen - Médico Especialista"
                    className="h-full w-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-center">
                    <p className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider">Dr. Omar Pajares Tequen — Consultorio</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Block: ¿QUIÉN SOY? Card Box */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-[#f2f5f8] p-8 border border-slate-200/80 shadow-sm space-y-5">
                
                {/* Cyan Header Box with WHITE text as in original web */}
                <div className="inline-block bg-[#00c3e6] text-white font-black uppercase text-xl md:text-2xl px-6 py-2.5 rounded-lg shadow-sm font-serif">
                  ¿QUIÉN SOY?
                </div>

                <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium">
                  Soy el <strong className="text-slate-950 font-bold">Dr. Omar Pajares Tequen</strong>, médico especialista en Medicina Física y Rehabilitación, dedicado a abordar el dolor articular, tendinoso y muscular desde una perspectiva integral no quirúrgica.
                </p>

                <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium">
                  Mi práctica se basa en la aplicación precisa de <strong className="text-[#00a8ca] font-bold">Medicina Regenerativa Ecoguiada</strong> (PRP, Células Madre y Proloterapia), ayudando a mis pacientes a recuperar su autonomía, calidad de vida y bienestar sin necesidad de someterse a cirugías invasivas.
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SECTION 3: CONOCE MI HISTORIA (Personal vs Profesional) */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-t border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Left Column: Photo Frame with Gold Border (Order 2 on mobile, Order 1 on lg) */}
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1 pt-4 lg:pt-0">
              <div className="relative w-full max-w-[340px]">
                {/* Gold rounded frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border-4 border-amber-400 shadow-2xl bg-slate-900 group">
                  <img 
                    src={doctorEcografiaImg} 
                    alt="Dr. Omar Pajares Tequen - Evaluación Ecoguiada"
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00243d]/90 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                      Médico Fisiatra — Evaluación Ecoguiada
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 2 Cards (Personal & Profesional) (Order 1 on mobile, Order 2 on lg) */}
            <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2 order-1 lg:order-2">
              
              {/* Card 1: Personal */}
              <div className="rounded-3xl bg-white p-7 border border-slate-200 shadow-md flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-[#00a8ca] mb-4">
                    <User className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-extrabold text-slate-950">Personal</h3>
                  <p className="text-xs md:text-sm text-slate-600 mt-3 leading-relaxed">
                    Desde el inicio de mi formación sentí una profunda vocación por el alivio del dolor musculoesquelético. Entender el impacto limitante que genera la artrosis o una lesión articular en la vida cotidiana de una persona me motivó a buscar soluciones médicas efectivas y seguras.
                  </p>
                </div>
              </div>

              {/* Card 2: Profesional */}
              <div className="rounded-3xl bg-white p-7 border border-slate-200 shadow-md flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-[#00a8ca] mb-4">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-extrabold text-slate-950">Profesional</h3>
                  <p className="text-xs md:text-sm text-slate-600 mt-3 leading-relaxed">
                    Médico Especialista en Fisiatría. Me he especializado en el uso del ecógrafo de alta resolución para diagnósticos articular in situ y en la aplicación milimétrica de terapias biológicas (PRP, Células Madre y Proloterapia) en Jesús María, Lima.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>



      {/* 4. SECTION 4: TRAYECTORIA PROFESIONAL (Piskulich Vibrant Ocean Blue Banner with Oversized Floating Circle Photo) */}
      <section className="relative bg-[#0082ba] text-white py-20 md:py-28 overflow-visible">
        {/* Top Wave */}
        <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg className="relative block w-full h-10 md:h-16 text-[#f8fafc] fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,60 L1200,0 L0,0 Z"></path>
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif text-3xl font-black text-white md:text-4xl lg:text-5xl uppercase tracking-tight">
              TRAYECTORIA PROFESIONAL
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Left Side: 3 White Pill Boxes with Checkmarks */}
            <div className="lg:col-span-7 space-y-5">
              {trajectoryItems.map((text, idx) => (
                <div 
                  key={idx}
                  className="bg-white text-slate-900 rounded-2xl p-5 md:p-6 shadow-xl flex items-center gap-4 transition-transform hover:scale-[1.02]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00c3e6] text-white font-black shadow-sm">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <p className="font-serif text-xs md:text-sm font-bold text-slate-900 leading-snug">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Side: Oversized Circular Photo Frame */}
            <div className="lg:col-span-5 flex justify-center items-center my-6 lg:my-0">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[440px] lg:h-[440px] rounded-full border-[8px] sm:border-[10px] border-white/90 shadow-2xl overflow-hidden bg-slate-100 lg:-my-10 z-20 transition-transform duration-300 hover:scale-105">
                <img 
                  src={doctorCelulasMadreImg} 
                  alt={siteConfig.doctorName}
                  className="h-full w-full object-cover object-[center_35%]"
                />
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg className="relative block w-full h-10 md:h-16 text-white fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,60 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* 5. SECTION 5: PREMIOS Y RECONOCIMIENTOS & SOCIEDADES MÉDICAS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Part A: Premios y Reconocimientos */}
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="font-serif text-3xl font-black text-[#00c3e6] md:text-4xl lg:text-5xl uppercase tracking-tight">
                PREMIOS Y RECONOCIMIENTOS
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
              
              {/* Cyan Card */}
              <div className="bg-[#00c3e6] text-white rounded-2xl p-8 shadow-lg text-center flex flex-col items-center justify-center space-y-4">
                <Star className="h-16 w-16 text-white stroke-[1.5] fill-none" />
                <h3 className="font-serif text-lg md:text-xl font-black uppercase tracking-wide text-white">
                  EXCELENCIA EN INTERVENCIONISMO ECOGUIADO
                </h3>
                <p className="text-xs md:text-sm font-medium text-white/95 leading-relaxed max-w-md">
                  Reconocimiento a la aplicación precisa de biológicos articulares con ecógrafo de alta resolución en tiempo real.
                </p>
              </div>

              {/* Deep Steel Ocean Navy Card */}
              <div className="bg-[#00385d] text-white rounded-2xl p-8 shadow-lg text-center flex flex-col items-center justify-center space-y-4">
                <Star className="h-16 w-16 text-white stroke-[1.5] fill-none" />
                <h3 className="font-serif text-lg md:text-xl font-black uppercase tracking-wide text-white">
                  EFECTIVIDAD EN TRATAMIENTOS REGENERATIVOS
                </h3>
                <p className="text-xs md:text-sm text-white/90 leading-relaxed max-w-md">
                  Pionero en la aplicación de Plasma Rico en Plaquetas (PRP), Células Madre y Proloterapia para evitar cirugías invasivas.
                </p>
              </div>

            </div>
          </div>

          {/* Part A.2: CERTIFICACIÓN INTERNACIONAL AAOM (USA) */}
          <div className="pt-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#001c30] via-[#00385d] to-[#00243d] text-white p-8 sm:p-10 border-2 border-amber-400/60 shadow-2xl relative overflow-hidden max-w-5xl mx-auto">
              {/* Background ambient glow */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="grid gap-8 lg:grid-cols-12 items-center relative z-10">
                {/* Left Text Info */}
                <div className="lg:col-span-7 space-y-4 text-left">
                  <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/40 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider font-mono">
                    <UsFlagImg className="w-5 h-3.5" />
                    <span>CERTIFICACIÓN INTERNACIONAL EN ESTADOS UNIDOS</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white uppercase leading-snug">
                    AAOM — American Association of Orthopaedic Medicine
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                    Certificado en <strong className="text-amber-300 font-extrabold">Inyecciones Regenerativas Intervencionistas (IROM—C Certified)</strong> por la prestigiosa Asociación Americana de Medicina Ortopédica en Estados Unidos (Designación Oficial: <em className="not-italic text-cyan-300 font-mono">October 16, 2019</em>).
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setShowCertModal(true)}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 text-xs font-black uppercase tracking-wider transition-all duration-200 hover:scale-105 shadow-lg"
                    >
                      <Maximize2 className="h-4 w-4" />
                      <span>VER DIPLOMA</span>
                    </button>
                    <a
                      href="https://www.aaomed.org/find-a-doctor#!biz/id/63999d36782c7a380878b850"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:scale-105 shadow-lg"
                    >
                      <ExternalLink className="h-4 w-4 text-cyan-300" />
                      <span>VERIFICAR EN DIRECTORIO AAOM EE.UU.</span>
                    </a>
                  </div>
                </div>

                {/* Right Certificate Thumbnail Preview */}
                <div className="lg:col-span-5 flex justify-center">
                  <div 
                    onClick={() => setShowCertModal(true)}
                    className="relative w-full max-w-[320px] aspect-[4/3] rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-2xl bg-white cursor-pointer group hover:scale-105 transition-all duration-300"
                  >
                    <img 
                      src={aaomCertificateImg} 
                      alt="Certificado Oficial AAOM USA - Dr. Omar Pajares" 
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/aaom_diploma_official_real_v2.png";
                      }}
                      className="w-full h-full object-contain p-2 bg-white group-hover:brightness-105 transition-all"
                    />

                    {/* US Flag Overlay Badge */}
                    <div className="absolute top-3 right-3 z-10 bg-slate-950/90 backdrop-blur-md text-white border border-amber-400/80 px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1.5 pointer-events-none">
                      <UsFlagImg className="w-5 h-3.5" />
                      <span className="text-[10px] font-mono font-bold tracking-wider text-amber-300 uppercase">EE.UU. · AAOM</span>
                    </div>

                    <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                      <span className="bg-amber-400 text-slate-950 font-black text-xs px-4 py-2 rounded-full uppercase tracking-wider shadow-xl flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5" /> AMPLIAR CERTIFICADO
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. BOTTOM CTA BANNER */}
      <section className="relative bg-gradient-to-b from-white via-cyan-50/50 to-slate-100 text-slate-900 pt-16 pb-32 border-t border-slate-200 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl bg-white border-2 border-cyan-400/40 p-8 sm:p-10 shadow-2xl text-center space-y-4">
            <span className="inline-block rounded-md bg-[#00385d] px-3.5 py-1.5 text-xs font-black uppercase tracking-widest text-[#00c3e6] font-mono shadow-sm border border-cyan-500/30">
              CONSULTA MÉDICA ESPECIALIZADA (S/ 200)
            </span>
            <h2 className="font-serif text-2xl font-black text-[#00243d] md:text-3xl uppercase">
              Agenda tu Evaluación con el Dr. Omar Pajares
            </h2>
            <p className="mx-auto max-w-md text-slate-600 text-xs md:text-sm font-medium">
              Atención presencial con evaluación ecográfica in situ en el consultorio de Jesús María, Lima.
            </p>
            <div className="pt-3">
              <button
                onClick={handleCtaClick}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#00c3e6] hover:bg-[#0092ad] text-white px-9 py-4 font-black uppercase tracking-widest text-xs md:text-sm transition-transform duration-200 hover:scale-105 shadow-xl shadow-cyan-500/20"
              >
                <span>AGENDAR CITA PRESENCIAL</span>
                <ArrowRight className="h-4.5 w-4.5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AAOM CERTIFICATE ZOOM MODAL */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border-2 border-amber-400 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <div className="flex items-center gap-2.5">
                <UsFlagImg className="w-7 h-5" />
                <div>
                  <h3 className="font-serif font-black text-slate-900 text-sm sm:text-base uppercase">
                    American Association of Orthopaedic Medicine (AAOM - USA)
                  </h3>
                  <p className="text-xs text-[#00a8ca] font-bold font-mono">
                    IROM-C CERTIFIED · Interventional Regenerative Orthopedic Medicine
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setShowCertModal(false)}
                className="cursor-pointer p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                title="Cerrar modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-auto flex-1 flex items-center justify-center p-2 bg-slate-50 rounded-2xl relative">
              <div className="relative inline-block max-w-full">
                <img 
                  src={aaomCertificateImg} 
                  alt="Certificado AAOM Oficial Dr. Omar Pajares" 
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/aaom_diploma_official_real_v2.png";
                  }}
                  className="w-full h-auto max-h-[70vh] object-contain shadow-lg rounded-xl border border-slate-200"
                />
                {/* US Flag Overlay Badge */}
                <div className="absolute top-3 right-3 bg-slate-950/90 backdrop-blur-md text-white border border-amber-400 px-3 py-1.5 rounded-full shadow-2xl flex items-center gap-2 pointer-events-none">
                  <UsFlagImg className="w-6 h-4" />
                  <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-widest">AAOM EE.UU.</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-medium">
              <span>Doctor Omar Pajares Tequen, MD — October 16, 2019</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.aaomed.org/find-a-doctor#!biz/id/63999d36782c7a380878b850"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-4 py-2 rounded-full uppercase tracking-wider text-[11px] shadow-sm transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Verificar en AAOM.org</span>
                </a>
                <button
                  onClick={() => setShowCertModal(false)}
                  className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2 rounded-full uppercase tracking-wider text-[11px]"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}




