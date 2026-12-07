import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND, SERVICES_SECTION, buildWhatsAppInquiryUrl } from '../../data/content';
import { CONTACT_DETAILS } from '../../data/detailedContent';
import { GoldHighlight, Reveal } from '../Reveal';
import { MagneticButton } from '../MagneticButton';

interface ContactPageViewProps {
  onBackHome: () => void;
}

type ContactTabKey = 'agendar' | 'oficina' | 'faq';

const TABS: { id: ContactTabKey; label: string }[] = [
  { id: 'agendar', label: 'Agendar Asesoría Directa' },
  { id: 'oficina', label: 'Ubicación y Horarios' },
  { id: 'faq', label: 'Preguntas Frecuentes' },
];

export const ContactPageView: React.FC<ContactPageViewProps> = ({ onBackHome }) => {
  const [activeTab, setActiveTab] = useState<ContactTabKey>('agendar');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    correo: '',
    telefono: '',
    servicio: SERVICES_SECTION.items[0].title,
    modalidad: 'Presencial en Caracas (Bajo agenda previa)',
    mensaje: '',
  });

  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  const handleField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.nombre.trim().length < 2) nextErrors.nombre = 'Ingresa tu nombre completo.';
    if (form.empresa.trim().length < 2) nextErrors.empresa = 'Indica el nombre de tu organización.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
      nextErrors.correo = 'Ingresa un correo electrónico válido.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.telefono.trim())) {
      nextErrors.telefono = 'Ingresa un teléfono válido.';
    }
    if (form.mensaje.trim().length < 10) {
      nextErrors.mensaje = 'Describe brevemente tu necesidad (mínimo 10 caracteres).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const targetUrl = buildWhatsAppInquiryUrl(form);
      setWhatsappUrl(targetUrl);
      setSubmitted(true);

      const link = document.createElement('a');
      link.href = targetUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-[#FAFAF8] px-4 py-2.5 text-[14px] text-[#3B3B3F] placeholder:text-[#9999A0] transition-all duration-200 focus:bg-white focus:border-[#C99A3B] focus:outline-none focus:ring-2 focus:ring-[#C99A3B]/20';

  return (
    <section className="relative z-10 pt-32 sm:pt-36 pb-16 bg-gradient-to-b from-[#FAFAF8] via-white to-white min-h-[82vh]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6B6B70] hover:text-[#C99A3B] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Inicio</span>
        </button>

        <Reveal variant="fade-up" className="max-w-3xl">
          <h1 className="font-display font-medium text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.1] tracking-[-0.02em] text-[#3B3B3F] text-balance">
            Hablemos sobre el control y la rentabilidad de{' '}
            <GoldHighlight className="font-semibold">tu organización</GoldHighlight>
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5B5B61]">
            Atendemos al sector privado y público en nuestra sede de San Juan de los Morros, en
            Caracas bajo agenda previa y por canales digitales de lunes a viernes de 8:00 a.m. a
            5:00 p.m.
          </p>
        </Reveal>

        {/* Sub-tabs */}
        <div
          role="tablist"
          aria-label="Opciones de Contacto"
          className="mt-9 inline-flex flex-wrap gap-2 p-2 rounded-2xl bg-[#F5F5F2] border border-[#C99A3B]/15"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl font-display text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-white text-[#3B3B3F] shadow-[0_6px_20px_rgba(0,0,0,0.06)] ring-1 ring-[#C99A3B]/35 font-semibold'
                    : 'text-[#5B5B61] hover:text-[#3B3B3F] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'agendar' && (
            <motion.div
              key="agendar"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7"
            >
              {/* Form Column */}
              <div className="lg:col-span-8 rounded-3xl bg-white p-7 sm:p-9 border border-[#C99A3B]/20 shadow-[0_14px_45px_rgba(0,0,0,0.05)]">
                {!submitted ? (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-nombre"
                          className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                        >
                          Nombre completo *
                        </label>
                        <input
                          id="contact-nombre"
                          type="text"
                          value={form.nombre}
                          onChange={(e) => handleField('nombre', e.target.value)}
                          placeholder="Ej. Carlos Mendoza"
                          className={`${inputBase} ${
                            errors.nombre ? 'border-red-400' : 'border-[#3B3B3F]/12'
                          }`}
                        />
                        {errors.nombre && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.nombre}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-empresa"
                          className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                        >
                          Empresa u Organización *
                        </label>
                        <input
                          id="contact-empresa"
                          type="text"
                          value={form.empresa}
                          onChange={(e) => handleField('empresa', e.target.value)}
                          placeholder="Ej. Empresa / Ente / Contratista"
                          className={`${inputBase} ${
                            errors.empresa ? 'border-red-400' : 'border-[#3B3B3F]/12'
                          }`}
                        />
                        {errors.empresa && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.empresa}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-correo"
                          className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                        >
                          Correo corporativo *
                        </label>
                        <input
                          id="contact-correo"
                          type="email"
                          value={form.correo}
                          onChange={(e) => handleField('correo', e.target.value)}
                          placeholder="nombre@organizacion.com"
                          className={`${inputBase} ${
                            errors.correo ? 'border-red-400' : 'border-[#3B3B3F]/12'
                          }`}
                        />
                        {errors.correo && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.correo}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-telefono"
                          className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                        >
                          Teléfono / WhatsApp *
                        </label>
                        <input
                          id="contact-telefono"
                          type="tel"
                          value={form.telefono}
                          onChange={(e) => handleField('telefono', e.target.value)}
                          placeholder="+58 412 034 8809"
                          className={`${inputBase} ${
                            errors.telefono ? 'border-red-400' : 'border-[#3B3B3F]/12'
                          }`}
                        />
                        {errors.telefono && (
                          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.telefono}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-servicio"
                          className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                        >
                          División de interés
                        </label>
                        <select
                          id="contact-servicio"
                          value={form.servicio}
                          onChange={(e) => handleField('servicio', e.target.value)}
                          className={`${inputBase} border-[#3B3B3F]/12 cursor-pointer`}
                        >
                          {SERVICES_SECTION.items.map((item) => (
                            <option key={item.id} value={item.title}>
                              {item.title}
                            </option>
                          ))}
                          <option value="Diagnóstico Financiero y de Control Integral">
                            Diagnóstico Financiero y de Control Integral
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-modalidad"
                          className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                        >
                          Modalidad de reunión preferida
                        </label>
                        <select
                          id="contact-modalidad"
                          value={form.modalidad}
                          onChange={(e) => handleField('modalidad', e.target.value)}
                          className={`${inputBase} border-[#3B3B3F]/12 cursor-pointer`}
                        >
                          <option value="Presencial en Caracas (Bajo agenda previa)">
                            Presencial en Caracas (Bajo agenda previa)
                          </option>
                          <option value="Oficina San Juan de los Morros">
                            Oficina San Juan de los Morros
                          </option>
                          <option value="Videoconferencia Ejecutiva">
                            Videoconferencia Ejecutiva
                          </option>
                          <option value="Visita Técnica en Obra / Campo">
                            Visita Técnica en Obra / Campo
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mensaje"
                        className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                      >
                        Detalles del requerimiento *
                      </label>
                      <textarea
                        id="contact-mensaje"
                        rows={4}
                        value={form.mensaje}
                        onChange={(e) => handleField('mensaje', e.target.value)}
                        placeholder="Cuéntanos si requieres auditoría forense/interna/externa, APU y presupuestos, blindaje tributario, certificación SEPC-4 o formación in-company..."
                        className={`${inputBase} resize-none ${
                          errors.mensaje ? 'border-red-400' : 'border-[#3B3B3F]/12'
                        }`}
                      />
                      {errors.mensaje && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.mensaje}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-[12.5px] text-[#6B6B70]">
                        Envío directo a WhatsApp ({BRAND.phone}) · {BRAND.schedule}
                      </span>
                      <MagneticButton type="submit" variant="primary" size="md" showArrow>
                        Enviar por WhatsApp
                      </MagneticButton>
                    </div>
                  </form>
                ) : (
                  <div className="py-10 text-center flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-[#C99A3B]/15 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-9 h-9 text-[#C99A3B]" />
                    </div>
                    <h2 className="font-display text-[26px] font-semibold text-[#3B3B3F]">
                      ¡Listo, {form.nombre}!
                    </h2>
                    <p className="mt-3 max-w-md text-[14.5px] text-[#6B6B70] leading-relaxed">
                      Tu solicitud para <strong>{form.empresa}</strong> ({form.modalidad}) fue
                      enviada directo a nuestro WhatsApp corporativo (<strong>{BRAND.phone}</strong>
                      ). Si no se abrió automáticamente, haz clic abajo.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={whatsappUrl || BRAND.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-interactive="true"
                        className="btn-gold-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-medium text-white"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Abrir Chat en WhatsApp</span>
                      </a>
                      <MagneticButton
                        variant="secondary"
                        size="sm"
                        onClick={() => setSubmitted(false)}
                      >
                        Enviar otra consulta
                      </MagneticButton>
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Channels Sidebar */}
              <div className="lg:col-span-4 rounded-3xl bg-[#181B24] text-white p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-[22px] font-medium">
                    Canales Directos Gotta Strategy
                  </h2>
                  <p className="mt-2.5 text-[14px] text-white/75 leading-relaxed">
                    Comunícate directamente con nuestra mesa de atención corporativa para
                    coordinación inmediata.
                  </p>

                  <ul className="mt-7 space-y-5 text-[14px]">
                    <li className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#E6BD6A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white/60 text-xs">WhatsApp Corporativo / Atención Directa</p>
                        <a
                          href={BRAND.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-white hover:text-[#E6BD6A] tabular-nums"
                        >
                          {BRAND.phone}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-[#E6BD6A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white/60 text-xs">Correo Electrónico Corporativo</p>
                        <a
                          href={`mailto:${BRAND.email}`}
                          className="font-medium text-white hover:text-[#E6BD6A]"
                        >
                          {BRAND.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Instagram className="w-5 h-5 text-[#E6BD6A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white/60 text-xs">Redes Sociales</p>
                        <a
                          href={BRAND.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-white hover:text-[#E6BD6A]"
                        >
                          {BRAND.instagramHandle}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#E6BD6A] shrink-0 mt-0.5" />
                      <div className="space-y-1.5">
                        <p className="text-white/60 text-xs">Ubicaciones</p>
                        <p className="text-white/90 text-[13.5px]">{CONTACT_DETAILS.caracas}</p>
                        <p className="text-white/80 text-[13px] leading-snug">
                          San Juan de los Morros: {CONTACT_DETAILS.sanJuan}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 text-[12.5px] text-white/65">
                  {BRAND.schedule}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'oficina' && (
            <motion.div
              key="oficina"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7"
            >
              <div className="lg:col-span-6 rounded-3xl bg-white p-7 sm:p-9 border border-[#C99A3B]/20 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
                <h2 className="font-display text-[24px] font-semibold text-[#3B3B3F]">
                  Oficina San Juan de los Morros
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5B5B61]">
                  {CONTACT_DETAILS.sanJuan}
                </p>

                <div className="mt-6 space-y-4 pt-6 border-t border-[#C99A3B]/15">
                  {CONTACT_DETAILS.schedule.map((row) => (
                    <div key={row.day} className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#C99A3B] shrink-0 mt-1" />
                      <div>
                        <p className="font-display text-[14.5px] font-semibold text-[#3B3B3F]">
                          {row.day}
                        </p>
                        <p className="text-[13.5px] text-[#6B6B70]">{row.hours}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-3xl bg-[#141A29] text-white p-7 sm:p-9 relative overflow-hidden flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#C99A3B]/25 blur-3xl"
                />
                <div className="relative z-10">
                  <h3 className="font-display text-[24px] font-medium">
                    Caracas (Bajo Agenda Previa) y Verificaciones en Campo
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">
                    Atendemos reuniones ejecutivas en Caracas bajo agenda previa y realizamos
                    verificaciones técnicas en campo, levantamientos de APU, auditorías físicas de
                    inventarios (SEPC-4), obras y flotas para organizaciones privadas y públicas en
                    todo el país.
                  </p>
                </div>

                <div className="relative z-10 mt-8">
                  <MagneticButton
                    variant="primary"
                    size="md"
                    showArrow
                    onClick={() => setActiveTab('agendar')}
                  >
                    Coordinar Visita o Reunión
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-8 rounded-3xl bg-white p-7 sm:p-9 border border-[#C99A3B]/20 shadow-[0_12px_40px_rgba(0,0,0,0.05)]"
            >
              <h2 className="font-display text-[24px] font-semibold text-[#3B3B3F] mb-5">
                Todo lo que necesitas saber antes de comenzar
              </h2>

              <div className="divide-y divide-[#3B3B3F]/10">
                {CONTACT_DETAILS.faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question} className="py-4 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-[16px] font-medium text-[#3B3B3F]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C99A3B] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-[14.5px] leading-relaxed text-[#6B6B70]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
