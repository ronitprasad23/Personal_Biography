import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Linkedin, Github, Send, CheckCircle2, ArrowUpRight, AlertCircle, Loader2 } from 'lucide-react';
import { profileData } from '../data/profileData';
import { portfolioService } from '../services/portfolioService';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal, { StaggerGroup, StaggerItem } from '../animations/ScrollReveal';
import Button from '../components/Button';

const INITIAL_FORM = { name: '', email: '', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [emailDisplay, setEmailDisplay] = useState(profileData.socials.emailDisplay);
  const [socialUrls, setSocialUrls] = useState({
    linkedin: profileData.socials.linkedin,
    github: profileData.socials.github,
  });

  useEffect(() => {
    if (!portfolioService.isApiEnabled()) return undefined;
    let active = true;
    portfolioService
      .fetchProfile()
      .then((profile) => {
        if (active && profile?.email) setEmailDisplay(profile.email);
      })
      .catch(() => {});
    portfolioService
      .fetchSocialLinks()
      .then((links) => {
        if (!active || !links.length) return;
        const next = {};
        links.forEach((link) => {
          const name = (link.platform_name || '').toLowerCase();
          if (name.includes('linkedin')) next.linkedin = link.profile_url;
          if (name.includes('github')) next.github = link.profile_url;
        });
        if (Object.keys(next).length > 0) {
          setSocialUrls((prev) => ({ ...prev, ...next }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name.';
    } else if (form.name.trim().length < 2) {
      next.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!form.message.trim()) {
      next.message = 'Please write a brief message.';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }

    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');

    if (!portfolioService.isApiEnabled()) {
      setSubmitted(true);
      setFeedbackMessage(
        'Message validated locally. Configure VITE_API_BASE_URL in .env to deliver submissions to the Django backend.'
      );
      setForm(INITIAL_FORM);
      return;
    }

    setSubmitting(true);
    try {
      const response = await portfolioService.submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        website: form.website,
      });
      setSubmitted(true);
      setFeedbackMessage(
        response?.message ||
          "Thank you! Your message has been sent successfully. I'll get back to you soon."
      );
      setForm(INITIAL_FORM);
    } catch (err) {
      const fieldErrors = {};
      if (err.errors?.sender_name) fieldErrors.name = err.errors.sender_name[0];
      if (err.errors?.sender_email) fieldErrors.email = err.errors.sender_email[0];
      if (err.errors?.message) fieldErrors.message = err.errors.message[0];
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
      }
      setSubmitError(
        err.status === 429
          ? 'Too many messages sent recently. Please try again later.'
          : Object.keys(fieldErrors).length > 0
            ? err.message
            : 'Unable to send your message right now. Please try again later.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: emailDisplay,
      href: `mailto:${emailDisplay}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: socialUrls.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
      href: socialUrls.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: socialUrls.github.replace(/^https?:\/\/(www\.)?/, ''),
      href: socialUrls.github,
      icon: Github,
      external: true,
    },
  ];

  const inputBase =
    'w-full rounded-xl border bg-[#151515] px-4 py-3 text-sm text-white placeholder-[#6E6E6E] transition-all duration-200 focus:border-[#36B9E9] focus:ring-2 focus:ring-[#36B9E9]/15 focus:outline-none';

  return (
    <section
      id="contact"
      className="border-t border-[#383838]/45 bg-[#181818]/45 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Info & Direct Links */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Let's Connect"
              subtitle="Have an internship opportunity, data analytics project, business analysis role, or question? Feel free to reach out through the form or connect directly."
            />

            <StaggerGroup staggerDelay={0.08} className="mt-8 flex flex-col gap-3">
              {contactItems.map(({ label, value, href, icon: Icon, external }) => (
                <StaggerItem key={label} y={12}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#383838] bg-[#202020] p-4 transition-colors duration-200 hover:border-[#36B9E9]/55"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#383838] bg-[#151515] text-[#36B9E9] transition-transform duration-200 ease-out group-hover:scale-105">
                        <Icon size={17} strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-medium tracking-[0.12em] text-[#8A8A8A] uppercase">
                          {label}
                        </span>
                        <span className="block truncate text-sm font-medium text-white">
                          {value}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-[#8A8A8A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#36B9E9]"
                    />
                  </a>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Right: Frontend Contact Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#383838] bg-[#202020] p-6 sm:p-8"
              aria-label="Contact form"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium text-[#D4D4D4]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`${inputBase} ${
                      errors.name ? 'border-red-400/80' : 'border-[#383838]'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-[#D4D4D4]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBase} ${
                      errors.email ? 'border-red-400/80' : 'border-[#383838]'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium text-[#D4D4D4]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`${inputBase} resize-y ${
                    errors.message ? 'border-red-400/80' : 'border-[#383838]'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Hidden honeypot field for basic spam bot protection */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitting}
                  className="group/btn w-full sm:w-auto"
                >
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  {submitting ? (
                    <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <Send
                      size={15}
                      className="transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </Button>
              </div>

              <AnimatePresence>
                {submitError && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-500/10 p-3.5 text-xs leading-relaxed text-red-200"
                  >
                    <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-400" />
                    <span>{submitError}</span>
                  </motion.div>
                )}

                {submitted && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#36B9E9]/40 bg-[#36B9E9]/10 p-3.5 text-xs leading-relaxed text-[#E4F7FD]"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#36B9E9]" />
                    <span>{feedbackMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
