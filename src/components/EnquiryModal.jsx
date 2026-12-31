import React, { useEffect, useId, useRef, useState } from 'react';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import { shaktiApi } from '../services/api';

const PROJECT_OPTIONS = [
  'Axiaa Avenue',
  'The Capital',
  'Shakti Lake City',
  'Shakti House',
  'Al-Noor Residency',
  'Shree Palace',
  'Crystal Icon',
  'Lacasa Club & Resort',
  'General Enquiry',
];

/**
 * Reusable accessible Enquiry Form wired directly to Django POST /api/v1/enquiries/
 * matching EnquiryPublicSerializer fields and validation rules.
 */
export const EnquiryForm = ({
  defaultProject = 'Axiaa Avenue',
  compact = false,
  variant = 'default',
  onSuccess,
}) => {
  const uid = useId();
  const [form, setForm] = useState({
    customer_name: '',
    email: '',
    phone: '',
    interested_project: defaultProject || 'Axiaa Avenue',
    message: '',
    website: '', // honeypot field
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const digits = form.phone.replace(/[\s\-+()]/g, '');
    if (!/^\d{10,}$/.test(digits)) {
      setErrorMsg('Please enter a valid 10+ digit phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const apiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
      if (!apiBase) {
        // Static preview mode — acknowledge honestly without faking server persistence
        setStatusMsg(
          'Thank you. Please call 74349 10000 or email info@shaktigroups.net directly to connect with our team.'
        );
      } else {
        const res = await shaktiApi.submitEnquiry(form);
        setStatusMsg(
          res?.detail || 'Thank you for your enquiry. Our team will contact you shortly.'
        );
        setForm({
          customer_name: '',
          email: '',
          phone: '',
          interested_project: defaultProject || 'Axiaa Avenue',
          message: '',
          website: '',
        });
        onSuccess?.(res);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to submit enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    variant === 'cinema'
      ? 'w-full bg-transparent border-0 border-b border-white/32 focus:border-[#e2ba70] focus-visible:outline-none px-0 py-3 text-[0.98rem] text-[#fffaf2] placeholder:text-white/48 transition-colors min-h-[46px]'
      : 'w-full bg-[#16120f] border border-white/15 focus:border-[#e2ba70] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e2ba70] rounded-sm px-4 py-3 text-[1rem] text-[#fffaf2] placeholder:text-white/35 transition-colors min-h-[48px]';

  return (
    <form onSubmit={handleSubmit} method="POST" className={compact ? 'space-y-3.5' : 'space-y-4'}>
      {/* Spam honeypot hidden from assistive tech and keyboard tabbing */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${uid}-name`}
            className="text-[10px] tracking-[0.22em] uppercase text-white/70"
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="customer_name"
            type="text"
            required
            autoComplete="name"
            value={form.customer_name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${uid}-phone`}
            className="text-[10px] tracking-[0.22em] uppercase text-white/70"
          >
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${uid}-email`}
            className="text-[10px] tracking-[0.22em] uppercase text-white/70"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${uid}-project`}
            className="text-[10px] tracking-[0.22em] uppercase text-white/70"
          >
            Interested Project
          </label>
          <select
            id={`${uid}-project`}
            name="interested_project"
            value={form.interested_project}
            onChange={handleChange}
            className={inputClass}
          >
            {PROJECT_OPTIONS.map((p) => (
              <option key={p} value={p} className="bg-[#16120f] text-[#fffaf2]">
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${uid}-msg`}
          className="text-[10px] tracking-[0.22em] uppercase text-white/70"
        >
          Message
        </label>
        <textarea
          id={`${uid}-msg`}
          name="message"
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your commercial or residential requirements..."
          className={`${inputClass} resize-y`}
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-xs text-[#ff9d8a] bg-[#3a1612]/60 border border-[#ff9d8a]/30 rounded-sm px-3.5 py-2.5">
          {errorMsg}
        </p>
      )}

      {statusMsg && (
        <p
          role="status"
          className="flex items-start gap-2.5 text-xs text-[#f5d48e] bg-[#2a2112]/70 border border-[#e2ba70]/40 rounded-sm px-3.5 py-3"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#e2ba70]" />
          <span>{statusMsg}</span>
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[11px] font-semibold tracking-[0.22em] uppercase hover:bg-[#f2d8a7] disabled:opacity-60 transition-colors cursor-pointer min-h-[48px]"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        <span>{submitting ? 'Submitting...' : 'Send Enquiry'}</span>
      </button>
    </form>
  );
};

/**
 * Native accessible <dialog> modal for quick project enquiries with light-dismiss
 * (native closedby="any" + pointer fallback for older Safari).
 */
const EnquiryModal = ({ open, project = 'Axiaa Avenue', onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose?.();
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="enquiry-dialog-title"
      className="shakti-dialog bg-[#120f0d] text-[#faf7f2] border border-[#e2ba70]/35 rounded-sm p-0 max-w-xl w-[calc(100%-2rem)] shadow-[0_32px_100px_rgba(0,0,0,0.75)] m-auto"
    >
      <div className="p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close enquiry form"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0b0908]/85 border border-white/20 flex items-center justify-center text-white/85 hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-2">
          Shakti Corporation
        </p>
        <h1
          id="enquiry-dialog-title"
          className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] leading-tight mb-2"
        >
          Private Enquiry
        </h1>
        <p className="text-xs sm:text-sm text-white/65 font-light mb-6">
          Register your interest for <span className="text-[#f2d397]">{project}</span> or request a
          personal consultation with our team in Surat.
        </p>

        <EnquiryForm key={project} defaultProject={project} compact />
      </div>
    </dialog>
  );
};

export default EnquiryModal;
