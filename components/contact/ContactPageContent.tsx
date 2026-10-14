'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ArrowRight, MessageCircleMore } from 'lucide-react';
import Button from '@/components/ui/Button';

const countryOptions = [
  'United States',
  'Pakistan',
  'United Kingdom',
  'Canada',
  'United Arab Emirates',
  'Saudi Arabia',
  'Germany',
  'Australia',
  'Other',
];

const serviceOptions = [
  'Website Development',
  'Custom Software Development',
  'AI Solutions & AI Agents',
  'AI Automation & Business Workflows',
  'Business Management Systems',
  'SaaS Development',
  'API Integrations',
  'SEO & Website Optimization',
  'Consulting',
  'Other',
];

const budgetOptions = [
  'Under $500',
  '$500–$1,000',
  '$1,000–$3,000',
  '$3,000–$5,000',
  '$5,000+',
  'Not sure yet',
];

const referralOptions = [
  'Google Search',
  'LinkedIn',
  'Facebook or Instagram',
  'Referral',
  'Direct Outreach',
  'Other',
];

const initialFormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  country: '',
  service: '',
  budget: '',
  projectDetails: '',
  referral: '',
};

export default function ContactPageContent() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  const updateField = (field: keyof typeof initialFormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.country.trim()) {
      nextErrors.country = 'Please select your country or region.';
    }

    if (!formData.service.trim()) {
      nextErrors.service = 'Please choose a service.';
    }

    if (!formData.projectDetails.trim()) {
      nextErrors.projectDetails = 'Please tell us about your project.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitStatus({
        type: 'error',
        message: 'Please correct the highlighted fields and try again.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          country: formData.country,
          service: formData.service,
          budget: formData.budget,
          message: formData.projectDetails,
          referral: formData.referral,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus({
          type: 'success',
          message:
            'Thank you for contacting Qorvexa Technologies! Your inquiry has been submitted successfully. We\'ll be in touch as soon as possible.',
        });
        setFormData(initialFormState);
        setErrors({});
      } else {
        setSubmitStatus({
          type: 'error',
          message: data?.error || 'We could not submit your inquiry right now. Please try again later.',
        });
      }
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setSubmitStatus({
        type: 'error',
        message: 'We could not submit your inquiry right now. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClassName =
    'mt-2 min-h-12 w-full min-w-0 rounded-xl border border-[#d7eee4] bg-white px-4 py-3 text-base text-[#071b49] placeholder:text-[#61656d] transition duration-200 focus:border-[#0ce8b6] focus:outline-none focus:ring-2 focus:ring-[#0ce8b6]/20';

  return (
    <div className="min-h-screen bg-[#f2fcf7] text-[#071b49]">
      <main className="mx-auto w-full max-w-6xl px-4 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
        <header className="mx-auto max-w-4xl pb-8 text-center sm:pb-10 md:pb-14">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#071b49]/65">LET&apos;S CONNECT</p>
          <h1 className="text-[32px] font-black leading-tight tracking-[-0.06em] text-[#071b49] sm:text-5xl lg:text-[4rem]">
            Let&apos;s Build Something Great Together.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#071b49]/72 sm:mt-5 sm:text-lg">
            Have a project in mind or looking to streamline your business with technology? Tell us what you need.
            Our team at Qorvexa Technologies is ready to help you turn your ideas into practical digital solutions.
          </p>
          <div className="mt-7 flex justify-center">
            <Button href="#contact-form" variant="primary" size="lg" showArrow className="w-full sm:w-auto">
              Get in Touch
            </Button>
          </div>
        </header>

        <section className="grid min-w-0 gap-5 sm:gap-7 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-8">
          <div className="min-w-0 rounded-3xl border border-black/5 bg-white p-4 shadow-[0_10px_30px_rgba(15,29,53,0.06)] sm:rounded-[28px] sm:p-6 lg:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#071b49]/60">CONTACT INFORMATION</p>
            <h2 className="mt-4 text-3xl font-black tracking-tighter text-[#071b49] sm:text-[2.3rem]">
              Let&apos;s Talk About Your Next Project
            </h2>
            <p className="mt-4 text-base leading-7 text-[#071b49]/72">
              Whether you need a new website, custom software, AI-powered automation, or a smarter way to manage
              your business, we&apos;d love to hear from you.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href="tel:+15055851973"
                className="flex min-w-0 items-start gap-3 rounded-xl border border-[#d7eee4] bg-[#f2fcf7] p-3 text-[#071b49] transition-colors hover:border-[#0ce8b6]/60 hover:text-[#071b49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087850] sm:gap-4 sm:rounded-2xl sm:p-4"
              >
                <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#0ce8b6]/15 text-[#071b49]">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-[#071b49]/60">Phone</span>
                  <span className="mt-1 block text-base font-semibold sm:text-lg">+1 (505) 585-1973</span>
                </span>
              </a>

              <a
                href="mailto:info@qorvexatechnologie.tech"
                className="flex min-w-0 items-start gap-3 rounded-xl border border-[#d7eee4] bg-[#f2fcf7] p-3 text-[#071b49] transition-colors hover:border-[#0ce8b6]/60 hover:text-[#071b49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087850] sm:gap-4 sm:rounded-2xl sm:p-4"
              >
                <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#0ce8b6]/15 text-[#071b49]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-[#071b49]/60">Email</span>
                  <span className="mt-1 block break-all text-base font-semibold sm:text-lg">info@qorvexatechnologie.tech</span>
                </span>
              </a>

              <div className="rounded-xl border border-[#d7eee4] bg-[#f2fcf7] p-3 sm:rounded-2xl sm:p-4">
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#0ce8b6]/15 text-[#071b49]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-[#071b49]/60">Locations</span>
                    <div className="mt-3 space-y-4">
                      <div>
                        <p className="text-lg font-semibold text-[#071b49]">United States</p>
                        <p className="mt-1 text-sm leading-6 text-[#071b49]/70">
                          Serving businesses across the United States.
                        </p>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-[#071b49]">Lahore, Pakistan</p>
                        <p className="mt-1 text-sm leading-6 text-[#071b49]/70">
                          Our Pakistan location supporting development, technology, and client services.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#071b49] p-4 text-sm text-white/80">
              Working with businesses across different time zones.
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[#071b49]/65">
              <span className="rounded-full border border-[#d7eee4] bg-white px-3 py-2">Web Development</span>
              <span className="rounded-full border border-[#d7eee4] bg-white px-3 py-2">AI &amp; Automation</span>
              <span className="rounded-full border border-[#d7eee4] bg-white px-3 py-2">Business Systems</span>
            </div>
          </div>

          <div id="contact-form" className="min-w-0 scroll-mt-24 rounded-3xl border border-black/5 bg-white p-4 shadow-[0_12px_40px_rgba(15,29,53,0.08)] sm:rounded-[30px] sm:p-6 lg:p-8">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#071b49]/60">CONTACT FORM</p>
              <h3 className="mt-3 text-3xl font-black tracking-tighter text-[#071b49] sm:text-[2.2rem]">
                Tell Us About Your Project
              </h3>
              <p className="mt-2 text-base text-[#071b49]/65">Share a few details and we&apos;ll review your inquiry.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {submitStatus.type !== 'idle' && (
                <div
                  role={submitStatus.type === 'error' ? 'alert' : 'status'}
                  aria-live={submitStatus.type === 'error' ? 'assertive' : 'polite'}
                  className={`rounded-2xl border px-4 py-3 text-sm ${
                    submitStatus.type === 'success'
                      ? 'border-[#0ce8b6]/45 bg-[#0ce8b6]/10 text-[#071b49]'
                      : 'border-red-200 bg-red-50 text-[#7a1f1f]'
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="text-sm font-semibold text-[#071b49]">
                    Full Name <span className="text-[#071b49]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(event) => updateField('fullName', event.target.value)}
                    className={fieldClassName}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  />
                  {errors.fullName && <p id="fullName-error" className="mt-2 text-xs text-red-600">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="text-sm font-semibold text-[#071b49]">
                    Business Email <span className="text-[#071b49]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className={fieldClassName}
                    placeholder="name@company.com"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="mt-2 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="text-sm font-semibold text-[#071b49]">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    className={fieldClassName}
                    placeholder="+1 (555) 123-4567"
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="text-sm font-semibold text-[#071b49]">
                    Company Name
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(event) => updateField('company', event.target.value)}
                    className={fieldClassName}
                    placeholder="Your company name"
                    autoComplete="organization"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="country" className="text-sm font-semibold text-[#071b49]">
                    Country/Region <span className="text-[#071b49]">*</span>
                  </label>
                  <select
                    id="country"
                    value={formData.country}
                    onChange={(event) => updateField('country', event.target.value)}
                    className={fieldClassName}
                    required
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'country-error' : undefined}
                  >
                    <option value="">Select your country</option>
                    {countryOptions.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                  {errors.country && <p id="country-error" className="mt-2 text-xs text-red-600">{errors.country}</p>}
                </div>

                <div>
                  <label htmlFor="service" className="text-sm font-semibold text-[#071b49]">
                    Service Interest <span className="text-[#071b49]">*</span>
                  </label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(event) => updateField('service', event.target.value)}
                    className={fieldClassName}
                    required
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.service && <p id="service-error" className="mt-2 text-xs text-red-600">{errors.service}</p>}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="budget" className="text-sm font-semibold text-[#071b49]">
                    Project Budget
                  </label>
                  <select
                    id="budget"
                    value={formData.budget}
                    onChange={(event) => updateField('budget', event.target.value)}
                    className={fieldClassName}
                  >
                    <option value="">Select a budget range</option>
                    {budgetOptions.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="referral" className="text-sm font-semibold text-[#071b49]">
                    How did you hear about us?
                  </label>
                  <select
                    id="referral"
                    value={formData.referral}
                    onChange={(event) => updateField('referral', event.target.value)}
                    className={fieldClassName}
                  >
                    <option value="">Select an option</option>
                    {referralOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="projectDetails" className="text-sm font-semibold text-[#071b49]">
                  Tell Us About Your Project <span className="text-[#071b49]">*</span>
                </label>
                <textarea
                  id="projectDetails"
                  value={formData.projectDetails}
                  onChange={(event) => updateField('projectDetails', event.target.value)}
                  className={`${fieldClassName} min-h-37.5 resize-y`}
                  placeholder="Describe your project, business goals, or the problem you want us to solve..."
                  required
                  aria-invalid={Boolean(errors.projectDetails)}
                  aria-describedby={errors.projectDetails ? 'projectDetails-error' : undefined}
                />
                {errors.projectDetails && <p id="projectDetails-error" className="mt-2 text-xs text-red-600">{errors.projectDetails}</p>}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="flex w-full items-center gap-3 sm:w-auto">
                  <Button type="submit" variant="primary" size="lg" className="w-full sm:min-w-45" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  </Button>
                </div>

                <a
                  href="https://wa.me/15055851973?text=Hi%20Qorvexa%20Technologies%2C%20I%27m%20interested%20in%20your%20services%20and%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0ce8b6] bg-[#0ce8b6]/5 px-5 py-3 text-sm font-semibold text-[#071b49] transition-colors hover:bg-[#0ce8b6]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087850] sm:w-auto"
                >
                  <MessageCircleMore className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          </div>
        </section>

        <section className="mt-20 rounded-[28px] border border-black/5 bg-white p-6 shadow-[0_10px_30px_rgba(15,29,53,0.06)] sm:p-8 lg:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#071b49]/60">SERVING BUSINESSES ACROSS BORDERS</p>
            <h2 className="mt-4 text-3xl font-black tracking-tighter text-[#071b49] sm:text-[2.6rem]">
              Serving Businesses Across Borders
            </h2>
            <p className="mt-4 text-base leading-7 text-[#071b49]/70">
              Qorvexa Technologies works with businesses in the United States and beyond, combining client-focused
              communication with technology delivery from Lahore, Pakistan.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#d7eee4] bg-[#f2fcf7] p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0ce8b6]/15 text-[#071b49]">
                  <MapPin className="h-4 w-4" />
                </div>
                <p className="text-xl font-bold text-[#071b49]">United States</p>
              </div>
              <p className="mt-4 text-base leading-7 text-[#071b49]/70">
                Supporting businesses with web development, AI automation, and custom digital solutions.
              </p>
              <a href="tel:+15055851973" className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-[#071b49] transition-colors hover:text-[#0ce8b6]">
                <Phone className="h-4 w-4" />
                +1 (505) 585-1973
              </a>
            </div>

            <div className="rounded-2xl border border-[#d7eee4] bg-[#f2fcf7] p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0ce8b6]/15 text-[#071b49]">
                  <MapPin className="h-4 w-4" />
                </div>
                <p className="text-xl font-bold text-[#071b49]">Lahore, Pakistan</p>
              </div>
              <p className="mt-4 text-base leading-7 text-[#071b49]/70">
                Technology development and business systems support for clients locally and internationally.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20 rounded-[28px] bg-[#071b49] px-6 py-10 text-center sm:px-8 lg:px-12">
          <h2 className="text-3xl font-black tracking-tighter text-white sm:text-[2.6rem]">
            Ready to Move Your Business Forward?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/75">
            Let&apos;s discuss how technology can help your business work smarter, serve customers better, and grow with confidence.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Button href="#contact-form" variant="primary" size="lg" showArrow className="w-full sm:w-auto">
              Start Your Project
            </Button>
            <Button href="https://wa.me/15055851973?text=Hi%20Qorvexa%20Technologies%2C%20I%27m%20interested%20in%20your%20services%20and%20would%20like%20to%20discuss%20a%20project." variant="secondary" size="lg" className="w-full sm:w-auto">
              Chat on WhatsApp
            </Button>
          </div>
        </section>
      </main>

      <div className="px-4 pb-10">
        <div className="mx-auto max-w-6xl text-right">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#071b49] transition-colors hover:text-[#0ce8b6]">
            Back to Homepage
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
