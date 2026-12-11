import { useEffect, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { INDIAN_STATES } from '../../data/home';
import { PROGRAMMES } from '../../data/programmes';
import { useLanguage } from '../../i18n/LanguageContext';

export default function EnquiryForm({ selectedProgramme, onNotify }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    state: 'Tamil Nadu',
    city: '',
    course: selectedProgramme || PROGRAMMES[0].name,
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [successInfo, setSuccessInfo] = useState(null);

  useEffect(() => {
    if (selectedProgramme) {
      setForm((prev) => ({ ...prev, course: selectedProgramme }));
    }
  }, [selectedProgramme]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[0-9+\s-]{8,15}$/.test(form.mobile.trim())) next.mobile = 'Enter a valid 10-digit mobile number.';
    if (!form.city.trim()) next.city = 'City or town is required.';
    if (!form.consent) next.consent = 'Please tick the consent box and accept the Privacy Policy.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessInfo(null);
    if (!validate()) return;
    setSuccessInfo({
      name: form.name.trim(),
      course: form.course,
      mobile: form.mobile.trim(),
    });
    onNotify?.(
      'Admission Enquiry Received',
      `Thank you, ${form.name.trim()}. Our counselling desk will call ${form.mobile.trim()} regarding ${form.course}.`,
    );
    setForm((prev) => ({
      ...prev,
      name: '',
      email: '',
      mobile: '',
      city: '',
      consent: false,
    }));
    setErrors({});
  };

  const inputClass =
    'w-full rounded-xl border border-[var(--line)] bg-[var(--tint)]/45 px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:ring-2 focus:ring-[var(--brand)]/15 focus:outline-none transition-colors';

  return (
    <div className="site-card rounded-3xl border-t-4 border-t-[var(--brand)] p-6 sm:p-8 shadow-[var(--shadow-elevated)]">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">Admissions Desk</p>
        <h3 className="font-heading text-2xl font-bold text-[var(--navy)] mt-1">{t.form.title}</h3>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Receive course details, campus visit timings, and practical lab slot guidance.
        </p>
      </div>

      {successInfo ? (
        <div
          role="status"
          className="mb-5 rounded-2xl border border-[var(--success)]/30 bg-[var(--success-soft)] p-4 flex items-start gap-3"
        >
          <CheckCircle2 className="h-5 w-5 text-[var(--success)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-[var(--ink)]">
            <p className="font-bold text-[var(--success)]">Enquiry Submitted Successfully</p>
            <p className="mt-0.5">
              Thank you, {successInfo.name}. Your interest in <strong>{successInfo.course}</strong> has been noted for{' '}
              {successInfo.mobile}.
            </p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-name" className="block text-xs font-semibold text-[var(--navy)] mb-1.5">
              {t.form.studentName}
            </label>
            <input
              id="enq-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter student full name"
              className={inputClass}
            />
            {errors.name ? <p className="mt-1 text-xs font-medium text-[var(--danger)]">{errors.name}</p> : null}
          </div>

          <div>
            <label htmlFor="enq-mobile" className="block text-xs font-semibold text-[var(--navy)] mb-1.5">
              {t.form.mobile}
            </label>
            <input
              id="enq-mobile"
              type="tel"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              placeholder="+91 98XXXXXXXX"
              className={inputClass}
            />
            {errors.mobile ? <p className="mt-1 text-xs font-medium text-[var(--danger)]">{errors.mobile}</p> : null}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-email" className="block text-xs font-semibold text-[var(--navy)] mb-1.5">
              {t.form.email}
            </label>
            <input
              id="enq-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="student@example.com"
              className={inputClass}
            />
            {errors.email ? <p className="mt-1 text-xs font-medium text-[var(--danger)]">{errors.email}</p> : null}
          </div>

          <div>
            <label htmlFor="enq-course" className="block text-xs font-semibold text-[var(--navy)] mb-1.5">
              {t.form.course}
            </label>
            <select
              id="enq-course"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className={inputClass}
            >
              {PROGRAMMES.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.duration})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-state" className="block text-xs font-semibold text-[var(--navy)] mb-1.5">
              {t.form.state}
            </label>
            <select
              id="enq-state"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className={inputClass}
            >
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="enq-city" className="block text-xs font-semibold text-[var(--navy)] mb-1.5">
              {t.form.city}
            </label>
            <input
              id="enq-city"
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Enter your city or town"
              className={inputClass}
            />
            {errors.city ? <p className="mt-1 text-xs font-medium text-[var(--danger)]">{errors.city}</p> : null}
          </div>
        </div>

        <div>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-[var(--line)] accent-[var(--brand)]"
            />
            <span className="text-xs text-[var(--muted)] leading-relaxed">
              {t.form.consentPrefix}{' '}
              <a href="#footer" className="font-semibold text-[var(--navy)] underline hover:text-[var(--brand)]">
                {t.form.privacyLink}
              </a>
              .
            </span>
          </label>
          {errors.consent ? <p className="mt-1 text-xs font-medium text-[var(--danger)]">{errors.consent}</p> : null}
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] hover:bg-[var(--brand-dark)] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{t.form.submitCta}</span>
        </button>
      </form>
    </div>
  );
}
