import { useEffect, useMemo, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Stethoscope, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ViewPath } from '../types';
import { blogPosts, getPostBySlug, getRelatedPosts, type BlogPost, type BlogSection } from '../data/blogPosts';
import { siteConfig, getWhatsappLink, openWhatsappUrl } from '../config';

interface BlogArticleViewProps {
  slug: string;
  onNavigate: (view: ViewPath) => void;
  onOpenAppointmentModal?: (msg?: string) => void;
}

/**
 * Renderiza el body de una sección: soporta **bold** y listas con "- ".
 */
function renderBodyLine(line: string, key: number) {
  const trimmed = line.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('- ')) {
    const text = trimmed.slice(2);
    return (
      <li key={key} className="text-sm sm:text-base text-slate-700 leading-relaxed pl-1">
        {renderInline(text)}
      </li>
    );
  }

  return (
    <p key={key} className="text-sm sm:text-base text-slate-700 leading-relaxed mb-3">
      {renderInline(trimmed)}
    </p>
  );
}

function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-[#00243d]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderSection(section: BlogSection, index: number) {
  const lines = section.body;
  let paragraphs: string[] = [];
  let listItems: string[] = [];
  let inList = false;

  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith('- ')) {
      listItems.push(line);
      inList = true;
    } else if (inList && t === '') {
      continue;
    } else if (inList && !t.startsWith('- ')) {
      inList = false;
      paragraphs.push(line);
    } else {
      paragraphs.push(line);
    }
  }

  return (
    <section key={index} className="space-y-3 scroll-mt-24">
      <h2 className="font-serif text-xl sm:text-2xl font-black text-[#00243d] leading-snug pt-6 pb-2 border-b border-slate-100">
        {section.heading}
      </h2>
      <div className="space-y-1">
        {paragraphs.map((p, i) => renderBodyLine(p, i))}
      </div>
      {listItems.length > 0 && (
        <ul className="space-y-1.5 pl-5 my-3 list-disc marker:text-[#00c3e6] marker:text-lg">
          {listItems.map((li, i) => renderBodyLine(li, i))}
        </ul>
      )}
      {section.image && (
        <figure className="my-5">
          <img
            src={section.image.src}
            alt={section.image.alt}
            loading="lazy"
            className={
              section.image.portrait
                ? 'mx-auto max-h-[440px] w-auto rounded-2xl border border-slate-200 shadow-md'
                : 'w-full rounded-2xl border border-slate-200 shadow-md'
            }
          />
          {section.image.caption && (
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              {section.image.caption}
            </figcaption>
          )}
        </figure>
      )}
    </section>
  );
}

/**
 * Inyecta meta tags y schema JSON-LD en el <head> para SEO.
 */
function injectSeoMeta(post: BlogPost) {
  const canonical = `https://www.dromarpajares.com/blog/${post.slug}`;
  const ogImage = `${siteConfig.url}${post.heroImage ?? '/images/dr_omar_ecografia_real_v2.jpg'}`;

  document.title = `${post.shortTitle} | Dr. Omar Pajares`;

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', post.excerpt.slice(0, 155));

  let linkCanon = document.querySelector('link[rel="canonical"]');
  if (!linkCanon) {
    linkCanon = document.createElement('link');
    linkCanon.setAttribute('rel', 'canonical');
    document.head.appendChild(linkCanon);
  }
  linkCanon.setAttribute('href', canonical);

  const setOg = (property: string, content: string) => {
    let m = document.querySelector(`meta[property="${property}"]`);
    if (!m) {
      m = document.createElement('meta');
      m.setAttribute('property', property);
      document.head.appendChild(m);
    }
    m.setAttribute('content', content);
  };

  setOg('og:type', 'article');
  setOg('og:url', canonical);
  setOg('og:title', post.title);
  setOg('og:description', post.excerpt);
  setOg('og:locale', 'es_PE');
  setOg('og:site_name', 'Dr. Omar Pajares Tequen');
  setOg('og:image', ogImage);
  setOg('og:image:alt', post.heroImageAlt ?? post.title);
  setOg('article:published_time', new Date(post.datePublished).toISOString());
  setOg('article:author', post.author.name);
  setOg('article:section', post.category);

  const setTw = (name: string, content: string) => {
    let m = document.querySelector(`meta[name="${name}"]`);
    if (!m) {
      m = document.createElement('meta');
      m.setAttribute('name', name);
      document.head.appendChild(m);
    }
    m.setAttribute('content', content);
  };
  setTw('twitter:card', 'summary_large_image');
  setTw('twitter:title', post.title);
  setTw('twitter:description', post.excerpt);
  setTw('twitter:image', ogImage);
  setTw('twitter:image:alt', post.heroImageAlt ?? post.title);

  const jsonLid = document.createElement('script');
  jsonLid.type = 'application/ld+json';
  jsonLid.setAttribute('data-blog-seo', 'true');
  jsonLid.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': ['MedicalWebPage', 'Article'],
    headline: post.title,
    description: post.excerpt,
    image: [ogImage].concat(
      post.sections.filter((s) => s.image).map((s) => `${siteConfig.url}${s.image!.src}`)
    ),
    datePublished: new Date(post.datePublished).toISOString(),
    dateModified: post.dateModified ? new Date(post.dateModified).toISOString() : new Date(post.datePublished).toISOString(),
    inLanguage: 'es-PE',
    author: {
      '@type': 'Physician',
      name: post.author.name,
      url: post.author.url,
      medicalSpecialty: 'PhysicalMedicineAndRehabilitation',
      knowsAbout: post.keywords,
    },
    publisher: {
      '@type': 'MedicalBusiness',
      name: 'Dr. Omar Pajares Tequen - Medicina Regenerativa',
      url: 'https://www.dromarpajares.com/',
    },
    mainEntityOfPage: {
      '@type': 'MedicalWebPage',
      '@id': canonical,
    },
    about: post.keywords.map((k) => ({ '@type': 'MedicalCondition', name: k })),
    audience: {
      '@type': 'Patient',
      audienceType: 'Pacientes con dolor de rodilla, hernia discal o artrosis',
    },
  });
  document.head.appendChild(jsonLid);

  if (post.faqs && post.faqs.length > 0) {
    const faqJsonLid = document.createElement('script');
    faqJsonLid.type = 'application/ld+json';
    faqJsonLid.setAttribute('data-blog-seo', 'true');
    faqJsonLid.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
    document.head.appendChild(faqJsonLid);
  }

  const breadcrumbJsonLid = document.createElement('script');
  breadcrumbJsonLid.type = 'application/ld+json';
  breadcrumbJsonLid.setAttribute('data-blog-seo', 'true');
  breadcrumbJsonLid.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.dromarpajares.com/' },
      { '@type': 'ListItem', position: 2, name: 'Artículos', item: 'https://www.dromarpajares.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.shortTitle, item: canonical },
    ],
  });
  document.head.appendChild(breadcrumbJsonLid);
}

function cleanupSeoMeta() {
  document.title = 'Dr. Omar Pajares | Especialista en Rodilla, Hernia Discal y Medicina Regenerativa';
  let metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      'content',
      'Especialista en Medicina Física y Rehabilitación (C.M.P. 39485 / R.N.E. 21084) en Jesús María, Lima. Tratamiento regenerativo del dolor de rodilla, hernia discal, artrosis y columna sin cirugía (Células Madre, PRP, Proloterapia).'
    );
  }
  let linkCanon = document.querySelector('link[rel="canonical"]');
  if (linkCanon) linkCanon.setAttribute('href', 'https://www.dromarpajares.com/');

  document.querySelectorAll('script[data-blog-seo="true"]').forEach((el) => el.remove());

  const setOg = (property: string, content: string) => {
    const m = document.querySelector(`meta[property="${property}"]`);
    if (m) m.setAttribute('content', content);
  };
  setOg('og:type', 'website');
  setOg('og:url', 'https://www.dromarpajares.com/');
  setOg('og:title', 'Dr. Omar Pajares | Medicina Regenerativa y Tratamiento del Dolor sin Cirugía');
  setOg('og:description', 'Especialista en Fisiatría y Rehabilitación. Alivia el dolor de rodilla, hernia discal y desgaste articular sin pasar por quirófano en Jesús María, Lima.');
  setOg('og:image', `${siteConfig.url}/images/clinic_bg.jpg`);
  setOg('article:published_time', '');
  setOg('article:author', '');
  setOg('article:section', '');

  const setTw = (name: string, content: string) => {
    const m = document.querySelector(`meta[name="${name}"]`);
    if (m) m.setAttribute('content', content);
  };
  setTw('twitter:title', 'Dr. Omar Pajares | Tratamiento del Dolor sin Cirugía');
  setTw('twitter:description', 'Medicina Física, Rehabilitación y Biológicos de vanguardia para reparar articulaciones de raíz.');
}

export default function BlogArticleView({ slug, onNavigate, onOpenAppointmentModal }: BlogArticleViewProps) {
  const post = useMemo(() => getPostBySlug(slug), [slug]);

  useEffect(() => {
    if (post) {
      injectSeoMeta(post);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    return cleanupSeoMeta;
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 px-4 text-center">
        <div className="mx-auto max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-10 space-y-4">
          <AlertCircle className="h-12 w-12 text-rose-500 mx-auto" />
          <h1 className="font-serif text-2xl font-black text-[#00243d]">Artículo no encontrado</h1>
          <p className="text-sm text-slate-600">El artículo que buscas no existe o ha sido movido.</p>
          <button
            onClick={() => onNavigate('/blog')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00c3e6] hover:bg-[#0092ad] text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Artículos
          </button>
        </div>
      </div>
    );
  }

  const related = getRelatedPosts(post.slug, 2);
  const whatsappMsg = `Hola Dr. Omar Pajares, leí su artículo "${post.shortTitle}" en su página web y me gustaría agendar una evaluación.`;

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-3 flex items-center gap-1 text-xs text-slate-500">
          <button onClick={() => onNavigate('/')} className="hover:text-[#00a8ca] cursor-pointer font-medium">
            Inicio
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button onClick={() => onNavigate('/blog')} className="hover:text-[#00a8ca] cursor-pointer font-medium">
            Artículos
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-700 font-bold truncate">{post.shortTitle}</span>
        </div>
      </nav>

      <header className="relative bg-gradient-to-br from-[#001424] via-[#00385d] to-[#00a8ca] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Stethoscope className="h-72 w-72 absolute -right-10 -top-10 text-white" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16 space-y-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-[10px] font-black uppercase tracking-widest border border-white/20">
              {post.category}
            </span>
            <time dateTime={post.datePublished} className="sr-only">
              Publicado el {post.datePublished}
            </time>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-black leading-tight">
            {post.title}
          </h1>
          <p className="text-base text-white/85 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3 pt-4 border-t border-white/20">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#00c3e6] text-white border-2 border-white shadow-lg">
              <img
                src="/images/blog/autor-dr-omar-pajares.jpg"
                alt={`Retrato del ${post.author.name}, médico fisiatra`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-black">{post.author.name}</p>
              <p className="text-[11px] text-white/70">{post.author.credentials}</p>
            </div>
          </div>
        </div>
      </header>

      {post.heroImage && (
        <figure className="mx-auto max-w-4xl px-4 sm:px-6 pt-8">
          <img
            src={post.heroImage}
            alt={post.heroImageAlt ?? post.title}
            className="aspect-[16/10] w-full rounded-3xl border border-slate-200 object-cover shadow-lg"
          />
          {post.heroImageCaption && (
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              {post.heroImageCaption}
            </figcaption>
          )}
        </figure>
      )}

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-10 space-y-2">
        {post.sections.map((section, i) => renderSection(section, i))}

        {post.faqs && post.faqs.length > 0 && (
          <section className="pt-10 mt-8 border-t-2 border-slate-100">
            <h2 className="font-serif text-2xl font-black text-[#00243d] mb-5">
              Preguntas frecuentes
            </h2>
            <div className="space-y-4">
              {post.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-start justify-between gap-3 cursor-pointer list-none">
                    <h3 className="font-bold text-[#00243d] text-base leading-snug flex-1">
                      {faq.question}
                    </h3>
                    <span className="shrink-0 mt-0.5 text-[#00a8ca] group-open:rotate-180 transition-transform">
                      <ChevronRight className="h-5 w-5 rotate-90" />
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {post.closingCta && (
          <section className="mt-10 rounded-3xl bg-gradient-to-br from-slate-900 to-[#00385d] p-8 text-white space-y-4">
            <div className="flex items-center gap-2 text-[#00c3e6]">
              <Stethoscope className="h-5 w-5" />
              <span className="text-xs font-black uppercase tracking-widest">{post.closingCta.title}</span>
            </div>
            <p className="text-sm text-white/85 leading-relaxed">
              {post.closingCta.body}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('/reservar-cita')}
                className="inline-flex items-center gap-2 rounded-full bg-[#00c3e6] hover:bg-white hover:text-[#00243d] text-white px-6 py-3 text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                Agendar evaluación
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => openWhatsappUrl(getWhatsappLink(whatsappMsg))}
                className="inline-flex items-center gap-2 rounded-full bg-[#25d366] hover:bg-[#20ba5a] text-white px-6 py-3 text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                Escribir por WhatsApp
              </button>
            </div>
          </section>
        )}

        <section className="mt-6 rounded-2xl bg-amber-50 border border-amber-200 p-5 text-xs text-amber-900">
          <p className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
            <span className="leading-relaxed">
              <strong>Información importante:</strong> este artículo tiene fines educativos y no sustituye
              una consulta médica presencial. Los casos clínicos descritos corresponden a experiencias
              individuales y los resultados pueden variar según cada paciente. Para un diagnóstico y
              plan de tratamiento personalizado, agenda una evaluación con el Dr. Omar Pajares en
              Jesús María, Lima.
            </span>
          </p>
        </section>
      </article>

      {related.length > 0 && (
        <section className="bg-white border-t border-slate-200 py-10 px-4 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-serif text-xl font-black text-[#00243d] mb-5 uppercase tracking-wider">
              Artículos relacionados
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => onNavigate(`/blog/${p.slug}` as ViewPath)}
                  className="group text-left rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#00c3e6]/40 hover:shadow-lg transition-all p-5 cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center rounded-full bg-[#00c3e6]/10 text-[#00385d] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest">
                      {p.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-black text-[#00243d] leading-snug group-hover:text-[#00a8ca] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                    {p.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#00a8ca] mt-3">
                    Leer artículo
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => onNavigate('/blog')}
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00a8ca] hover:text-[#00243d] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Ver todos los artículos
              </button>
            </div>
          </div>
        </section>
      )}

      <footer className="bg-slate-100 border-t border-slate-200 py-6 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center space-y-1">
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Artículo médico escrito por <strong className="text-slate-700">{post.author.name}</strong>, {post.author.credentials}.
            Consultorio en {siteConfig.address}, {siteConfig.district}.
          </p>
          <p className="text-[10px] text-slate-400">
            © {new Date().getFullYear()} Dr. Omar Pajares Tequen — Medicina Regenerativa y Dolor · Lima, Perú
          </p>
        </div>
      </footer>
    </div>
  );
}
