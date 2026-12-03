import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import { profile } from '../data/content';
import { useLang } from '../i18n/LanguageContext';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiInstagram, FiArrowUpRight, FiCheck, FiChevronDown } from 'react-icons/fi';

const EMPTY = { name: '', email: '', projectType: '', message: '', website: '' };
const PROJECT_TYPES = ['website', 'uiux', 'frontend', 'unsure'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts "example.com", "www.example.com/page", "https://example.com"
const URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

const inputBase =
  'peer w-full bg-transparent border-b py-2.5 font-sans text-sm sm:text-base text-white placeholder-transparent focus:outline-none transition-colors';
const labelBase =
  'absolute start-0 top-3 font-mono text-xs tracking-wider text-muted pointer-events-none transition-all duration-200 uppercase peer-focus:-top-2 peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-2';

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <span id={id} className="font-mono text-xs text-accent mt-1.5">
      {message}
    </span>
  );
}

export default function Contact() {
  const { t } = useLang();
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  const [formData, setFormData] = useState(EMPTY);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const inFlight = useRef(false);

  const update = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (failed) setFailed(false);
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'name';
    if (!formData.email.trim()) next.email = 'email';
    else if (!EMAIL_RE.test(formData.email.trim())) next.email = 'emailInvalid';
    if (!formData.projectType) next.projectType = 'projectType';
    if (!formData.message.trim()) next.message = 'message';
    if (formData.website.trim() && !URL_RE.test(formData.website.trim())) next.website = 'website';
    setErrors(next);

    // Move focus to the first invalid field
    const first = ['name', 'email', 'projectType', 'message', 'website'].find((k) => next[k]);
    if (first) formRef.current?.querySelector(`#contact-${first}`)?.focus();
    return !first;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current || submitted) return; // prevent duplicate submissions
    setFailed(false);

    // Honeypot: bots tick the hidden box — pretend success without sending
    if (botcheck) {
      setSubmitted(true);
      setFormData(EMPTY);
      return;
    }

    if (!validate()) return;

    inFlight.current = true;
    setSubmitting(true);

    const typeLabel = t(`contact.types.${formData.projectType}`);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `New project inquiry from ${formData.name.trim()} — ${typeLabel}`,
          from_name: 'Ameer Saqer Portfolio',
          name: formData.name.trim(),
          email: formData.email.trim(),
          project_type: typeLabel,
          existing_website: formData.website.trim() || '—',
          message: formData.message.trim(),
          language: document.documentElement.lang,
          botcheck: false,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data && data.success === true) {
        setSubmitted(true);
        setFormData(EMPTY);
        setErrors({});
      } else {
        setFailed(true);
      }
    } catch (err) {
      console.error('Submission error:', err);
      setFailed(true);
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  const errorProps = (field) => ({
    'aria-invalid': errors[field] ? 'true' : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  });
  const borderFor = (field) => (errors[field] ? 'border-accent' : 'border-line focus:border-accent');

  const socialBtn =
    'w-11 h-11 rounded-full border border-line flex items-center justify-center text-white hover:text-[#0F1B2E] hover:bg-accent hover:border-accent transition-all duration-300 focus-ring';

  const contactInfoBlock = (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-4">
        <a href={`mailto:${profile.email}`} className="flex items-center gap-3.5 text-muted hover:text-accent transition-colors group min-h-[44px] focus-ring rounded-xl">
          <div className="w-10 h-10 rounded-xl border border-line flex items-center justify-center text-accent group-hover:border-accent group-hover:bg-accent group-hover:text-[#0F1B2E] transition-all duration-300 flex-shrink-0">
            <FiMail className="text-base" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono text-[11px] tracking-widest text-muted uppercase">{t('contact.emailLabel')}</span>
            <span className="font-sans text-xs sm:text-sm font-semibold text-white group-hover:text-accent transition-colors truncate" dir="ltr">
              {profile.email}
            </span>
          </div>
        </a>

        <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3.5 text-muted hover:text-accent transition-colors group min-h-[44px] focus-ring rounded-xl">
          <div className="w-10 h-10 rounded-xl border border-line flex items-center justify-center text-accent group-hover:border-accent group-hover:bg-accent group-hover:text-[#0F1B2E] transition-all duration-300 flex-shrink-0">
            <FiPhone className="text-base" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono text-[11px] tracking-widest text-muted uppercase">{t('contact.phoneLabel')}</span>
            <span className="font-sans text-xs sm:text-sm font-semibold text-white group-hover:text-accent transition-colors truncate" dir="ltr">
              {profile.phone}
            </span>
          </div>
        </a>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={socialBtn}>
          <FiLinkedin className="text-lg" />
        </a>
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={socialBtn}>
          <FiGithub className="text-lg" />
        </a>
        <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialBtn}>
          <FiInstagram className="text-lg" />
        </a>
      </div>
    </div>
  );

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 sm:py-32 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Start Column */}
          <div className="lg:col-span-5 flex flex-col items-start justify-between">
            <div>
              <SectionLabel label={t('contact.label')} />

              <div className="my-4">
                <Reveal>
                  <h2 className="font-display heading-display text-[clamp(2.6rem,5.2vw,4.6rem)] uppercase text-white tracking-tight">
                    <span className="block">{t('contact.titleA')}</span>
                    <span className="block text-accent mt-[0.08em]">
                      {t('contact.titleB')}
                      <span className="ms-1">.</span>
                    </span>
                  </h2>
                </Reveal>
              </div>

              <p className="font-sans text-sm sm:text-base text-muted leading-relaxed mb-6 max-w-md">{t('contact.description')}</p>

              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl border border-line bg-surface/60 mb-6 max-w-full">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(212,175,55,0.85)] flex-shrink-0" />
                <span className="font-mono text-[11px] sm:text-xs tracking-wider text-accent uppercase font-bold leading-relaxed">
                  {t('contact.availability')}
                </span>
              </div>

              <div className="w-full mb-8">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-accent text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-accent hover:text-[#0F1B2E] transition-all duration-300 min-h-[48px] focus-ring"
                >
                  <span>{t('contact.whatsapp')}</span>
                  <FiArrowUpRight aria-hidden="true" className="text-base transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            <div className="hidden lg:block w-full pt-6 border-t border-line/60 mt-8">{contactInfoBlock}</div>
          </div>

          {/* End Column: Form Card */}
          <div className="lg:col-span-7 w-full flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-line bg-white/[0.02] p-6 sm:p-8 lg:p-10 shadow-[0_0_40px_rgba(212,175,55,0.04)] flex flex-col h-full"
            >
              <h3 className="font-display heading-display text-3xl sm:text-4xl uppercase text-white tracking-tight">{t('contact.formTitle')}</h3>
              <p className="font-sans text-sm text-muted mt-2 mb-8">{t('contact.formIntro')}</p>

              <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col flex-1 gap-7" aria-busy={submitting}>
                {/* Honeypot spam protection (hidden from humans and assistive tech) */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  {/* Name */}
                  <div className="relative flex flex-col pt-3">
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={update('name')}
                      placeholder=" "
                      className={`${inputBase} ${borderFor('name')}`}
                      {...errorProps('name')}
                    />
                    <label htmlFor="contact-name" className={labelBase}>
                      {t('contact.name')} <span aria-hidden="true">*</span>
                      <span className="sr-only">({t('contact.required')})</span>
                    </label>
                    <FieldError id="contact-name-error" message={errors.name && t(`contact.errors.${errors.name}`)} />
                  </div>

                  {/* Email */}
                  <div className="relative flex flex-col pt-3">
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      dir="ltr"
                      required
                      value={formData.email}
                      onChange={update('email')}
                      placeholder=" "
                      className={`${inputBase} ${borderFor('email')} rtl:text-right`}
                      {...errorProps('email')}
                    />
                    <label htmlFor="contact-email" className={labelBase}>
                      {t('contact.email')} <span aria-hidden="true">*</span>
                      <span className="sr-only">({t('contact.required')})</span>
                    </label>
                    <FieldError id="contact-email-error" message={errors.email && t(`contact.errors.${errors.email}`)} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  {/* Project type */}
                  <div className="relative flex flex-col pt-3">
                    <label htmlFor="contact-projectType" className="absolute start-0 -top-2 font-mono text-xs tracking-wider text-muted uppercase pointer-events-none">
                      {t('contact.projectType')} <span aria-hidden="true">*</span>
                      <span className="sr-only">({t('contact.required')})</span>
                    </label>
                    <div className="relative">
                      <select
                        id="contact-projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={update('projectType')}
                        className={`w-full appearance-none bg-transparent border-b py-2.5 pe-8 font-sans text-sm sm:text-base focus:outline-none transition-colors ${borderFor('projectType')} ${
                          formData.projectType ? 'text-white' : 'text-muted'
                        }`}
                        {...errorProps('projectType')}
                      >
                        <option value="" disabled className="bg-bg text-muted">
                          {t('contact.projectTypePlaceholder')}
                        </option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-bg text-white">
                            {t(`contact.types.${type}`)}
                          </option>
                        ))}
                      </select>
                      <FiChevronDown aria-hidden="true" className="pointer-events-none absolute end-1 top-1/2 -translate-y-1/2 text-accent" />
                    </div>
                    <FieldError id="contact-projectType-error" message={errors.projectType && t(`contact.errors.${errors.projectType}`)} />
                  </div>

                  {/* Existing website (optional) */}
                  <div className="relative flex flex-col pt-3">
                    <input
                      type="text"
                      id="contact-website"
                      name="website"
                      autoComplete="url"
                      inputMode="url"
                      dir="ltr"
                      value={formData.website}
                      onChange={update('website')}
                      placeholder=" "
                      className={`${inputBase} ${borderFor('website')} rtl:text-right`}
                      {...errorProps('website')}
                    />
                    <label htmlFor="contact-website" className={labelBase}>
                      {t('contact.website')}
                    </label>
                    <FieldError id="contact-website-error" message={errors.website && t(`contact.errors.${errors.website}`)} />
                  </div>
                </div>

                {/* Project description */}
                <div className="relative flex flex-col pt-3 flex-1">
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={update('message')}
                    placeholder=" "
                    className={`${inputBase} ${borderFor('message')} resize-none flex-1 min-h-[150px]`}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={`contact-message-hint${errors.message ? ' contact-message-error' : ''}`}
                  />
                  <label htmlFor="contact-message" className={labelBase}>
                    {t('contact.message')} <span aria-hidden="true">*</span>
                    <span className="sr-only">({t('contact.required')})</span>
                  </label>
                  <span id="contact-message-hint" className="font-sans text-xs text-dim mt-1.5">
                    {t('contact.messageHint')}
                  </span>
                  <FieldError id="contact-message-error" message={errors.message && t(`contact.errors.${errors.message}`)} />
                </div>

                {/* Live status region (success / error) */}
                <div role="status" aria-live="polite">
                  {failed && (
                    <div className="p-4 rounded-xl border border-accent/40 bg-accent-soft/20 text-white font-sans text-sm">
                      {t('contact.errorA')}{' '}
                      <a
                        href={profile.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline font-semibold hover:text-white transition-colors"
                      >
                        {t('contact.errorLink')}
                      </a>
                      .
                    </div>
                  )}

                  {submitted && (
                    <div className="p-4 rounded-xl border border-accent/40 bg-accent-soft/20 text-white font-sans text-sm flex flex-wrap items-center gap-x-3 gap-y-2">
                      <FiCheck aria-hidden="true" className="text-accent text-base flex-shrink-0" />
                      <span className="flex-1">{t('contact.success')}</span>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="font-mono text-xs uppercase tracking-widest text-accent hover:text-white underline underline-offset-4 min-h-[44px] focus-ring rounded-sm"
                      >
                        {t('contact.sendAnother')}
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-1 mt-auto flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-end gap-4">
                  <button
                    type="submit"
                    disabled={submitting || submitted}
                    className="group px-8 py-4 rounded-full bg-accent text-[#0F1B2E] font-mono text-xs uppercase tracking-widest font-bold hover:bg-white border border-accent hover:border-white transition-all duration-300 focus-ring flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-accent/25 min-h-[48px] w-full sm:w-auto"
                  >
                    {submitted ? (
                      <>
                        <FiCheck aria-hidden="true" className="text-base" />
                        <span>{t('contact.sent')}</span>
                      </>
                    ) : submitting ? (
                      <span>{t('contact.sending')}</span>
                    ) : (
                      <>
                        <span>{t('contact.submit')}</span>
                        <span aria-hidden="true" className="inline-block flip-rtl transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                          →
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>

            <div className="block lg:hidden w-full pt-8 mt-10 border-t border-line/60">{contactInfoBlock}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
