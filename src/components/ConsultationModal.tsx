import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { BRAND, SERVICES_SECTION, buildWhatsAppInquiryUrl } from '../data/content';
import { Logo } from './Logo';
import { MagneticButton } from './MagneticButton';

interface ConsultationModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

interface FormState {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

interface FormErrors {
  nombre?: string;
  empresa?: string;
  correo?: string;
  telefono?: string;
  servicio?: string;
  mensaje?: string;
}

const DEFAULT_SERVICE = SERVICES_SECTION.items[0].title;

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  open,
  initialService,
  onClose,
}) => {
  const [form, setForm] = useState<FormState>({
    nombre: '',
    empresa: '',
    correo: '',
    telefono: '',
    servicio: initialService || DEFAULT_SERVICE,
    mensaje: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    if (open) {
      setForm((prev) => ({
        ...prev,
        servicio: initialService || prev.servicio || DEFAULT_SERVICE,
      }));
      setErrors({});
      setSubmitted(false);
    }
  }, [open, initialService]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.nombre.trim().length < 2) {
      next.nombre = 'Ingresa tu nombre completo.';
    }
    if (form.empresa.trim().length < 2) {
      next.empresa = 'Indica el nombre de tu empresa u organización.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
      next.correo = 'Ingresa un correo electrónico válido.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.telefono.trim())) {
      next.telefono = 'Ingresa un número telefónico de contacto válido.';
    }
    if (!form.servicio) {
      next.servicio = 'Selecciona el servicio de tu interés.';
    }
    if (form.mensaje.trim().length < 10) {
      next.mensaje = 'Cuéntanos brevemente tu necesidad (mínimo 10 caracteres).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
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

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-[#FAFAF8] px-4 py-2.5 text-[14px] text-[#3B3B3F] placeholder:text-[#9999A0] transition-all duration-200 focus:bg-white focus:border-[#C99A3B] focus:outline-none focus:ring-2 focus:ring-[#C99A3B]/20';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1D1D20]/45 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[580px] rounded-3xl bg-white p-6 sm:p-9 shadow-[0_30px_80px_rgba(0,0,0,0.18)] border border-[#C99A3B]/20 my-auto"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar formulario de asesoría"
              className="absolute top-5 right-5 inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#3B3B3F]/10 text-[#6B6B70] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <>
                <div className="mb-6">
                  <Logo size="sm" className="mb-4" />
                  <h2
                    id="consultation-modal-title"
                    className="font-display text-[26px] sm:text-[30px] font-medium text-[#3B3B3F] leading-tight"
                  >
                    Solicita una{' '}
                    <span className="font-semibold text-gold-gradient">Asesoría Estratégica</span>
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#6B6B70]">
                    Atención en Caracas (bajo agenda previa), San Juan de los Morros y canales
                    digitales · Lunes a Viernes de 8:00 a.m. a 5:00 p.m.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="modal-nombre"
                        className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="modal-nombre"
                        type="text"
                        value={form.nombre}
                        onChange={(e) => handleChange('nombre', e.target.value)}
                        placeholder="Ej. Carlos Mendoza"
                        className={`${inputBase} ${
                          errors.nombre ? 'border-red-400' : 'border-[#3B3B3F]/12'
                        }`}
                      />
                      {errors.nombre && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.nombre}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="modal-empresa"
                        className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                      >
                        Empresa *
                      </label>
                      <input
                        id="modal-empresa"
                        type="text"
                        value={form.empresa}
                        onChange={(e) => handleChange('empresa', e.target.value)}
                        placeholder="Ej. Grupo Industrial C.A."
                        className={`${inputBase} ${
                          errors.empresa ? 'border-red-400' : 'border-[#3B3B3F]/12'
                        }`}
                      />
                      {errors.empresa && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.empresa}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="modal-correo"
                        className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                      >
                        Correo electrónico *
                      </label>
                      <input
                        id="modal-correo"
                        type="email"
                        value={form.correo}
                        onChange={(e) => handleChange('correo', e.target.value)}
                        placeholder="nombre@empresa.com"
                        className={`${inputBase} ${
                          errors.correo ? 'border-red-400' : 'border-[#3B3B3F]/12'
                        }`}
                      />
                      {errors.correo && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.correo}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="modal-telefono"
                        className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                      >
                        Teléfono *
                      </label>
                      <input
                        id="modal-telefono"
                        type="tel"
                        value={form.telefono}
                        onChange={(e) => handleChange('telefono', e.target.value)}
                        placeholder="+58 412 034 8809"
                        className={`${inputBase} ${
                          errors.telefono ? 'border-red-400' : 'border-[#3B3B3F]/12'
                        }`}
                      />
                      {errors.telefono && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.telefono}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-servicio"
                      className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                    >
                      Servicio de interés *
                    </label>
                    <select
                      id="modal-servicio"
                      value={form.servicio}
                      onChange={(e) => handleChange('servicio', e.target.value)}
                      className={`${inputBase} border-[#3B3B3F]/12 cursor-pointer`}
                    >
                      {SERVICES_SECTION.items.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="Diagnóstico Financiero Integral">
                        Diagnóstico Financiero Integral
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-mensaje"
                      className="block text-[12.5px] font-medium text-[#3B3B3F] mb-1.5"
                    >
                      Mensaje *
                    </label>
                    <textarea
                      id="modal-mensaje"
                      rows={3}
                      value={form.mensaje}
                      onChange={(e) => handleChange('mensaje', e.target.value)}
                      placeholder="Describe brevemente tu necesidad en auditoría, ingeniería de costos (APU), blindaje fiscal, contabilidad SEPC-4 o formación..."
                      className={`${inputBase} resize-none ${
                        errors.mensaje ? 'border-red-400' : 'border-[#3B3B3F]/12'
                      }`}
                    />
                    {errors.mensaje && (
                      <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.mensaje}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-[12px] text-[#6B6B70]">
                      Se enviará directo a nuestro WhatsApp ({BRAND.phone}).
                    </p>
                    <MagneticButton type="submit" variant="primary" size="md" showArrow>
                      Enviar por WhatsApp
                    </MagneticButton>
                  </div>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="py-8 text-center flex flex-col items-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  className="w-16 h-16 rounded-full bg-[#C99A3B]/12 flex items-center justify-center mb-5"
                >
                  <CheckCircle2 className="w-9 h-9 text-[#C99A3B]" strokeWidth={1.8} />
                </motion.div>

                <h3 className="font-display text-[26px] font-medium text-[#3B3B3F]">
                  ¡Listo, <span className="text-gold-gradient font-semibold">{form.nombre}</span>!
                </h3>
                <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-[#6B6B70]">
                  Tu mensaje para <strong>{form.empresa}</strong> fue preparado y redirigido directo
                  a nuestro WhatsApp corporativo (<strong>{BRAND.phone}</strong>). Si no se abrió
                  automáticamente, pulsa el botón de abajo.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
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
                  <MagneticButton variant="secondary" size="sm" onClick={onClose}>
                    Volver al Sitio
                  </MagneticButton>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
