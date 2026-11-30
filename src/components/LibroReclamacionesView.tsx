import { useState, type FormEvent } from 'react';
import { ArrowLeft, FileText, ShieldCheck, Printer, MessageCircle, CheckCircle2, Building2, User, CreditCard, AlertCircle } from 'lucide-react';
import { ViewPath } from '../types';
import { siteConfig, getWhatsappLink, openWhatsappUrl } from '../config';

interface LibroReclamacionesViewProps {
  onNavigate: (view: ViewPath) => void;
}

interface FormState {
  nombre: string;
  documentoTipo: 'DNI' | 'Carnet de Extranjería' | 'Pasaporte' | 'RUC';
  documentoNumero: string;
  domicilio: string;
  distrito: string;
  provincia: string;
  departamento: string;
  telefono: string;
  email: string;
  bienTipo: 'Bien' | 'Servicio';
  bienMonto: string;
  bienDescripcion: string;
  reclamacionTipo: 'Queja' | 'Reclamo';
  reclamacionDetalle: string;
}

const INITIAL_STATE: FormState = {
  nombre: '',
  documentoTipo: 'DNI',
  documentoNumero: '',
  domicilio: '',
  distrito: '',
  provincia: 'Lima',
  departamento: 'Lima',
  telefono: '',
  email: '',
  bienTipo: 'Servicio',
  bienMonto: '',
  bienDescripcion: '',
  reclamacionTipo: 'Reclamo',
  reclamacionDetalle: '',
};

export default function LibroReclamacionesView({ onNavigate }: LibroReclamacionesViewProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [hoja, setHoja] = useState<{ numero: string; fecha: string } | null>(null);

  const update = (field: keyof FormState, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!form.documentoNumero.trim()) newErrors.documentoNumero = 'El documento es obligatorio';
    if (!form.domicilio.trim()) newErrors.domicilio = 'El domicilio es obligatorio';
    if (!form.distrito.trim()) newErrors.distrito = 'El distrito es obligatorio';
    if (!form.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio';
    if (!form.email.trim()) newErrors.email = 'El email es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Email inválido';
    if (!form.bienDescripcion.trim()) newErrors.bienDescripcion = 'La descripción es obligatoria';
    if (!form.reclamacionDetalle.trim()) newErrors.reclamacionDetalle = 'El detalle es obligatorio';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generarNumeroHoja = (): string => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const fecha = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const hora = `${pad(now.getHours())}${pad(now.getMinutes())}`;
    return `LR-${fecha}-${hora}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const numero = generarNumeroHoja();
    const fecha = new Date().toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' });
    setHoja({ numero, fecha });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setErrors({});
    setHoja(null);
  };

  const generarMensajeWhatsApp = (): string => {
    return `*HOJA DE RECLAMACIÓN ${hoja?.numero}*

*PROVEEDOR:*
Razón Social: Proloterapia Peru Eirl
RUC: 20604142700
Responsable: Dr. Omar Pajares Tequen (C.M.P. 39485 / R.N.E. 21084)
Dirección: ${siteConfig.address}, ${siteConfig.district}

*CONSUMIDOR:*
Nombre: ${form.nombre}
${form.documentoTipo}: ${form.documentoNumero}
Domicilio: ${form.domicilio}, ${form.distrito}, ${form.provincia}, ${form.departamento}
Teléfono: ${form.telefono}
Email: ${form.email}

*BIEN/SERVICIO CONTRATADO:*
Tipo: ${form.bienTipo}
Monto: ${form.bienMonto ? `S/ ${form.bienMonto}` : 'No declarado'}
Descripción: ${form.bienDescripcion}

*RECLAMACIÓN:*
Tipo: ${form.reclamacionTipo}
Detalle: ${form.reclamacionDetalle}

Fecha: ${hoja?.fecha}

De conformidad con el Código de Protección y Defensa del Consumidor (Ley N° 29571), solicito respuesta en un plazo de 15 días hábiles.`;
  };

  const enviarWhatsApp = () => {
    const msg = generarMensajeWhatsApp();
    const url = getWhatsappLink(msg);
    openWhatsappUrl(url);
  };

  const imprimirHoja = () => {
    window.print();
  };

  // Render: Hoja generada (vista de confirmación imprimible)
  if (hoja) {
    return (
      <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Botones de acción (no se imprimen) */}
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <button
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Volver al Inicio</span>
            </button>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={imprimirHoja}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00c3e6] hover:bg-[#0092ad] text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>Imprimir / Guardar PDF</span>
              </button>
              <button
                onClick={enviarWhatsApp}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25d366] hover:bg-[#20ba5a] text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enviar por WhatsApp</span>
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>Nueva Reclamación</span>
              </button>
            </div>
          </div>

          {/* Aviso de éxito */}
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5 flex items-start gap-3 print:hidden">
            <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-black text-emerald-800">Hoja de Reclamación generada correctamente</p>
              <p className="text-xs text-emerald-700">
                N° <strong>{hoja.numero}</strong> — Guarda o imprime esta hoja para tu seguimiento. El proveedor tiene
                <strong> 15 días hábiles</strong> para responder. También puedes enviarla al consultorio por WhatsApp.
              </p>
            </div>
          </div>

          {/* Hoja imprimible */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 sm:p-12 text-slate-800 print:shadow-none print:border-0 print:rounded-none">
            {/* Encabezado */}
            <div className="border-b-2 border-slate-800 pb-4 mb-6 text-center">
              <h1 className="font-serif text-2xl sm:text-3xl font-black uppercase tracking-wider text-slate-900">
                Libro de Reclamaciones
              </h1>
              <p className="text-sm font-bold text-slate-600 mt-1">
                Hoja de Reclamación N° <strong>{hoja.numero}</strong>
              </p>
              <p className="text-xs text-slate-500">Fecha: {hoja.fecha}</p>
              <p className="text-[10px] text-slate-400 mt-1">
                Conforme al Código de Protección y Defensa del Consumidor — Ley N° 29571, Art. 150 y 151
              </p>
            </div>

            {/* Datos del proveedor */}
            <section className="mb-6">
              <h2 className="font-serif text-base font-black text-[#00243d] uppercase border-b border-slate-300 pb-1 mb-3 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#00a8ca]" />
                Datos del Proveedor
              </h2>
              <div className="text-xs space-y-1 text-slate-700">
                <p><strong>Razón Social:</strong> Proloterapia Peru Eirl</p>
                <p><strong>RUC:</strong> 20604142700</p>
                <p><strong>Responsable:</strong> Dr. Omar Pajares Tequen — C.M.P. 39485 / R.N.E. 21084</p>
                <p><strong>Dirección:</strong> {siteConfig.address}, {siteConfig.district}</p>
                <p><strong>Teléfono / WhatsApp:</strong> +51 {siteConfig.whatsappNumber}</p>
                <p><strong>Email:</strong> {siteConfig.email}</p>
              </div>
            </section>

            {/* Datos del consumidor */}
            <section className="mb-6">
              <h2 className="font-serif text-base font-black text-[#00243d] uppercase border-b border-slate-300 pb-1 mb-3 flex items-center gap-2">
                <User className="h-4 w-4 text-[#00a8ca]" />
                Datos del Consumidor (Reclamante)
              </h2>
              <div className="text-xs space-y-1 text-slate-700">
                <p><strong>Nombre completo:</strong> {form.nombre}</p>
                <p><strong>{form.documentoTipo}:</strong> {form.documentoNumero}</p>
                <p><strong>Domicilio:</strong> {form.domicilio}</p>
                <p><strong>Distrito / Provincia / Departamento:</strong> {form.distrito} / {form.provincia} / {form.departamento}</p>
                <p><strong>Teléfono:</strong> {form.telefono}</p>
                <p><strong>Email:</strong> {form.email}</p>
              </div>
            </section>

            {/* Datos del bien/servicio */}
            <section className="mb-6">
              <h2 className="font-serif text-base font-black text-[#00243d] uppercase border-b border-slate-300 pb-1 mb-3 flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-[#00a8ca]" />
                Datos del Bien o Servicio Contratado
              </h2>
              <div className="text-xs space-y-1 text-slate-700">
                <p><strong>Tipo:</strong> {form.bienTipo}</p>
                <p><strong>Monto:</strong> {form.bienMonto ? `S/ ${form.bienMonto}` : 'No declarado'}</p>
                <p><strong>Descripción:</strong> {form.bienDescripcion}</p>
              </div>
            </section>

            {/* Detalle de la reclamación */}
            <section className="mb-6">
              <h2 className="font-serif text-base font-black text-[#00243d] uppercase border-b border-slate-300 pb-1 mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[#00a8ca]" />
                Detalle de la Reclamación
              </h2>
              <div className="text-xs space-y-1 text-slate-700">
                <p><strong>Tipo de reclamación:</strong> {form.reclamacionTipo}</p>
                <p className="whitespace-pre-wrap"><strong>Detalle:</strong> {form.reclamacionDetalle}</p>
              </div>
            </section>

            {/* Aviso legal */}
            <section className="mt-8 pt-4 border-t border-slate-300">
              <p className="text-[10px] text-slate-500 leading-relaxed">
                El proveedor tiene un plazo de <strong>15 días hábiles no prorrogables</strong> para atender esta
                reclamación. Su atención no debe estar condicionada a ningún pago. El consumidor puede solicitar
                copia de esta hoja y, en caso de no recibir respuesta, recurrir a INDECOPI
                (sacreclamo@indecopi.gob.pe).
              </p>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // Render: Formulario
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-10 text-slate-800 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
          <button
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al Inicio</span>
          </button>

          <div className="flex items-center gap-2 text-[#00385d] bg-[#00c3e6]/10 px-3 py-1.5 rounded-full text-xs font-bold border border-[#00c3e6]/30">
            <ShieldCheck className="h-4 w-4 text-[#00a8ca]" />
            <span>Ley N° 29571 — INDECOPI</span>
          </div>
        </div>

        {/* Document Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#00c3e6]/10 border border-[#00c3e6]/30 rounded-full text-[#00385d] text-xs font-black uppercase tracking-widest">
            <FileText className="h-3.5 w-3.5 text-[#00a8ca]" />
            <span>Atención al Consumidor</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#00243d]">
            LIBRO DE RECLAMACIONES
          </h1>
          <p className="text-xs text-slate-500 font-medium max-w-2xl mx-auto">
            Conforme al Código de Protección y Defensa del Consumidor (Ley N° 29571, Art. 150 y 151)
            y la normativa de INDECOPI. El proveedor tiene un plazo de 15 días hábiles para responder.
          </p>
        </div>

        {/* Datos del proveedor pre-filled */}
        <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-2">
          <div className="flex items-center gap-2 font-bold text-xs text-[#00c3e6]">
            <Building2 className="h-4 w-4" />
            <span>DATOS DEL PROVEEDOR</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            • <strong>Razón Social:</strong> Proloterapia Peru Eirl<br />
            • <strong>RUC:</strong> 20604142700<br />
            • <strong>Responsable:</strong> Dr. Omar Pajares Tequen — C.M.P. 39485 / R.N.E. 21084<br />
            • <strong>Dirección:</strong> {siteConfig.address}, {siteConfig.district}<br />
            • <strong>Teléfono / WhatsApp:</strong> +51 {siteConfig.whatsappNumber}<br />
            • <strong>Email:</strong> {siteConfig.email}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Datos del consumidor */}
          <fieldset className="space-y-4">
            <legend className="font-serif text-lg font-black text-[#00243d] flex items-center gap-2 border-b border-slate-100 pb-2">
              <User className="h-5 w-5 text-[#00a8ca]" />
              1. Datos del Consumidor (Reclamante)
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nombre completo <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.nombre}
                  onChange={(e) => update('nombre', e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.nombre ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all`}
                  placeholder="Nombres y apellidos completos"
                />
                {errors.nombre && <p className="text-xs text-rose-500 mt-1">{errors.nombre}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tipo de documento <span className="text-rose-500">*</span>
                </label>
                <select
                  value={form.documentoTipo}
                  onChange={(e) => update('documentoTipo', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all text-sm"
                >
                  <option value="DNI">DNI</option>
                  <option value="Carnet de Extranjería">Carnet de Extranjería</option>
                  <option value="Pasaporte">Pasaporte</option>
                  <option value="RUC">RUC</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  N° de documento <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.documentoNumero}
                  onChange={(e) => update('documentoNumero', e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.documentoNumero ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all`}
                  placeholder="Ingrese su número de documento"
                />
                {errors.documentoNumero && <p className="text-xs text-rose-500 mt-1">{errors.documentoNumero}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Domicilio <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.domicilio}
                  onChange={(e) => update('domicilio', e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.domicilio ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all`}
                  placeholder="Calle, número, referencia"
                />
                {errors.domicilio && <p className="text-xs text-rose-500 mt-1">{errors.domicilio}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Distrito <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.distrito}
                  onChange={(e) => update('distrito', e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.distrito ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all`}
                  placeholder="Ej. Jesús María"
                />
                {errors.distrito && <p className="text-xs text-rose-500 mt-1">{errors.distrito}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Provincia</label>
                <input
                  type="text"
                  value={form.provincia}
                  onChange={(e) => update('provincia', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all text-sm"
                  placeholder="Ej. Lima"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Departamento</label>
                <input
                  type="text"
                  value={form.departamento}
                  onChange={(e) => update('departamento', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all text-sm"
                  placeholder="Ej. Lima"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Teléfono <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  value={form.telefono}
                  onChange={(e) => update('telefono', e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.telefono ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all`}
                  placeholder="Número de contacto"
                />
                {errors.telefono && <p className="text-xs text-rose-500 mt-1">{errors.telefono}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.email ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all`}
                  placeholder="Correo electrónico válido"
                />
                {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
              </div>
            </div>
          </fieldset>

          {/* Datos del bien/servicio */}
          <fieldset className="space-y-4">
            <legend className="font-serif text-lg font-black text-[#00243d] flex items-center gap-2 border-b border-slate-100 pb-2">
              <CreditCard className="h-5 w-5 text-[#00a8ca]" />
              2. Datos del Bien o Servicio Contratado
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tipo</label>
                <select
                  value={form.bienTipo}
                  onChange={(e) => update('bienTipo', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all text-sm"
                >
                  <option value="Servicio">Servicio</option>
                  <option value="Bien">Bien</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Monto (S/)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.bienMonto}
                  onChange={(e) => update('bienMonto', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all text-sm"
                  placeholder="0.00"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Descripción del bien o servicio <span className="text-rose-500">*</span>
                </label>
                <textarea
                  value={form.bienDescripcion}
                  onChange={(e) => update('bienDescripcion', e.target.value)}
                  rows={3}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.bienDescripcion ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all resize-y`}
                  placeholder="Ej. Consulta médica de fisiatría, tratamiento de PRP, etc."
                />
                {errors.bienDescripcion && <p className="text-xs text-rose-500 mt-1">{errors.bienDescripcion}</p>}
              </div>
            </div>
          </fieldset>

          {/* Detalle de la reclamación */}
          <fieldset className="space-y-4">
            <legend className="font-serif text-lg font-black text-[#00243d] flex items-center gap-2 border-b border-slate-100 pb-2">
              <AlertCircle className="h-5 w-5 text-[#00a8ca]" />
              3. Detalle de la Reclamación
            </legend>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tipo de reclamación</label>
              <div className="grid grid-cols-2 gap-3">
                <label className={`flex items-center gap-2 px-4 py-3 rounded-xl border cursor-pointer transition-all ${form.reclamacionTipo === 'Reclamo' ? 'border-[#00c3e6] bg-[#00c3e6]/10' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}`}>
                  <input
                    type="radio"
                    name="reclamacionTipo"
                    value="Reclamo"
                    checked={form.reclamacionTipo === 'Reclamo'}
                    onChange={(e) => update('reclamacionTipo', e.target.value)}
                    className="h-4 w-4 accent-[#00c3e6]"
                  />
                  <span className="text-xs font-bold text-slate-800">Reclamo (sobre el producto/servicio)</span>
                </label>
                <label className={`flex items-center gap-2 px-4 py-3 rounded-xl border cursor-pointer transition-all ${form.reclamacionTipo === 'Queja' ? 'border-[#00c3e6] bg-[#00c3e6]/10' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}`}>
                  <input
                    type="radio"
                    name="reclamacionTipo"
                    value="Queja"
                    checked={form.reclamacionTipo === 'Queja'}
                    onChange={(e) => update('reclamacionTipo', e.target.value)}
                    className="h-4 w-4 accent-[#00c3e6]"
                  />
                  <span className="text-xs font-bold text-slate-800">Queja (sobre la atención)</span>
                </label>
              </div>
              <p className="text-[10px] text-slate-500 mt-2">
                <strong>Reclamo:</strong> disconformidad relacionada al producto o servicio recibido.
                <strong> Queja:</strong> disconformidad no relacionada al producto/servicio (ej. trato descortés).
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Detalle de la reclamación <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={form.reclamacionDetalle}
                onChange={(e) => update('reclamacionDetalle', e.target.value)}
                rows={5}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm ${errors.reclamacionDetalle ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-slate-50'} focus:border-[#00c3e6] focus:ring-2 focus:ring-[#00c3e6]/20 outline-none transition-all resize-y`}
                placeholder="Describa los hechos, fecha en que ocurrieron y el pedido concreto que realiza."
              />
              {errors.reclamacionDetalle && <p className="text-xs text-rose-500 mt-1">{errors.reclamacionDetalle}</p>}
            </div>
          </fieldset>

          {/* Aviso legal */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1">
              <ShieldCheck className="h-4 w-4" />
              Información importante
            </p>
            <p className="leading-relaxed">
              • El proveedor tiene <strong>15 días hábiles no prorrogables</strong> para responder.<br />
              • La atención de la reclamación <strong>no puede estar condicionada a ningún pago</strong>.<br />
              • Conserva el número de hoja para tu seguimiento. Ante falta de respuesta, puedes contactar a INDECOPI: sacreclamo@indecopi.gob.pe
            </p>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#00c3e6] hover:bg-[#0092ad] text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>Generar Hoja de Reclamación</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
