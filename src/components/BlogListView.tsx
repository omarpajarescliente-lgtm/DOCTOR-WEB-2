import { useState, useEffect } from 'react';
import { ArrowRight, Stethoscope, Clock } from 'lucide-react';
import { ViewPath } from '../types';
import { blogPosts, BlogPost } from '../data/blogPosts';
import { siteConfig } from '../config';

interface BlogListViewProps {
  onNavigate: (view: ViewPath) => void;
  onOpenAppointmentModal?: (msg?: string) => void;
  onOpenAiTriage?: (topic?: string) => void;
}

export default function BlogListView({ onNavigate, onOpenAppointmentModal, onOpenAiTriage }: BlogListViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  // Limpiar el título al desmontar
  useEffect(() => {
    return () => {
      document.title = 'Dr. Omar Pajares | Especialista en Rodilla, Hernia Discal y Medicina Regenerativa';
    };
  }, []);

  const handleReadPost = (slug: string) => {
    setSelectedSlug(slug);
    const path = `/blog/${slug}` as ViewPath;
    onNavigate(path);
  };

  // Agrupar por categoría
  const categories = Array.from(new Set(blogPosts.map((p) => p.category)));

  const formatDate = (iso: string) => {
    const [y, m] = iso.split('-');
    const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    return `${parseInt(m, 10)} ${meses[parseInt(m, 10) - 1]} ${y}`;
  };

  const renderCard = (post: BlogPost) => {
    return (
      <article
        key={post.slug}
        className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[#00c3e6]/40 cursor-pointer"
        onClick={() => handleReadPost(post.slug)}
      >
        {/* Hero visual: foto real del artículo o gradiente de respaldo */}
        <div className="relative h-44 sm:h-52 overflow-hidden bg-gradient-to-br from-[#001424] via-[#00385d] to-[#00a8ca]">
          {post.heroImage ? (
            <img
              src={post.heroImage}
              alt={post.heroImageAlt ?? post.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <Stethoscope className="h-16 w-16 text-white/25 group-hover:scale-110 transition-transform duration-500" />
            </div>
          )}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#00385d] shadow-sm">
              {post.category}
            </span>
          </div>
          {/* SEO hidden: real publication date for crawlers, hidden from users (evergreen best practice) */}
          <time
            dateTime={post.datePublished}
            className="sr-only"
            aria-hidden="true"
          >
            Publicado el {formatDate(post.datePublished)}
          </time>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6 space-y-3">
          <h2 className="font-serif text-lg sm:text-xl font-black text-[#00243d] leading-snug group-hover:text-[#00a8ca] transition-colors">
            {post.title}
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#00c3e6] text-white border border-white shadow-sm">
                <img
                  src="/images/blog/autor-dr-omar-pajares.jpg"
                  alt={`Retrato del ${post.author.name}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="leading-tight">
                <p className="text-[11px] font-black text-slate-800">{post.author.name}</p>
                <p className="text-[10px] text-slate-500">Médico Fisiatra</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#00a8ca] group-hover:text-[#00243d] transition-colors">
              Leer
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Hero Header */}
        <header className="text-center space-y-4 pt-6 pb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#00c3e6]/10 border border-[#00c3e6]/30 rounded-full text-[#00385d] text-xs font-black uppercase tracking-widest">
            <Stethoscope className="h-3.5 w-3.5 text-[#00a8ca]" />
            <span>Educación para pacientes</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#00243d] tracking-tight">
            Artículos del <span className="text-[#00a8ca]">Dr. Omar Pajares</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Medicina regenerativa, tratamiento del dolor sin cirugía y casos clínicos reales del consultorio en Lima, Perú.
            Contenido escrito por el Dr. Omar Pajares Tequen, médico fisiatra (C.M.P. 39485 / R.N.E. 21084).
          </p>
        </header>

        {/* Listado por categoría */}
        {categories.map((category) => {
          const posts = blogPosts.filter((p) => p.category === category);
          return (
            <section key={category} className="space-y-5">
              <div className="flex items-center gap-3">
                <h2 className="font-serif text-xl sm:text-2xl font-black text-[#00243d] uppercase tracking-wider">
                  {category}
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-[#00c3e6]/40 to-transparent"></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {posts.length} {posts.length === 1 ? 'artículo' : 'artículos'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map(renderCard)}
              </div>
            </section>
          );
        })}

        {/* CTA inferior */}
        <section className="mt-10 rounded-3xl bg-gradient-to-br from-[#001424] via-[#00385d] to-[#00a8ca] p-8 sm:p-12 text-center text-white space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-black uppercase tracking-wider">
            ¿Tienes dolor de rodilla o columna?
          </h2>
          <p className="text-sm text-white/80 max-w-2xl mx-auto">
            Agenda una evaluación médica presencial con el Dr. Omar Pajares en Jesús María, Lima.
            Evaluación con ecografía articular in situ: S/ {siteConfig.consultaCosto}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('/reservar-cita')}
              className="inline-flex items-center gap-2 rounded-full bg-[#00c3e6] hover:bg-white hover:text-[#00243d] text-white px-7 py-3 text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
            >
              Agendar cita
              <ArrowRight className="h-4 w-4" />
            </button>
            {onOpenAiTriage && (
              <button
                onClick={() => onOpenAiTriage()}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white px-7 py-3 text-xs font-black uppercase tracking-wider border border-white/30 transition-all cursor-pointer"
              >
                <Stethoscope className="h-4 w-4" />
                Orientación médica online
              </button>
            )}
          </div>
        </section>

        {/* Pie sutil con datos del autor (E-E-A-T para SEO) */}
        <footer className="text-center pt-6 pb-2">
          <p className="text-[11px] text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Los artículos de esta sección son contenido médico original escrito por el Dr. Omar Pajares Tequen,
            médico fisiatra con C.M.P. 39485 / R.N.E. 21084, con consultorio en Jesús María, Lima, Perú.
            La información tiene fines educativos y no sustituye una consulta médica presencial.
          </p>
        </footer>
      </div>
    </div>
  );
}
