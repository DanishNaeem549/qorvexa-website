'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormStatus {
  type: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState<FormStatus>({ type: 'idle' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formStatus.type === 'loading') {
      return;
    }

    // Basic client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.service.trim() || !formData.message.trim()) {
      setFormStatus({
        type: 'error',
        message: 'Please fill in all required fields.',
      });
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setFormStatus({ type: 'loading' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          service: formData.service,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: '',
        });

        // Clear success message after 5 seconds
        setTimeout(() => {
          setFormStatus({ type: 'idle' });
        }, 5000);
      } else {
        setFormStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.',
      });
    }
  };

  return (
    <section className="px-4 py-20 md:py-24" id="contact" style={{ backgroundColor: '#0f1d35' }}>
      <div className="mx-auto max-w-[900px]">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-[-0.05em] text-white md:text-[3.5rem]">
            Contact <span className="text-[#45e1b9]">Us</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-7 text-white/70">
            Have a project in mind? Let's discuss how Qorvexa Technologies can help bring your ideas to life. Reach out to us today!
          </p>

          <div className="mx-auto mt-5 h-[3px] w-[80px] bg-[#45e1b9]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14"
        >
          {formStatus.type === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[14px] border-2 border-[#45e1b9] bg-[#45e1b9]/10 p-8 text-center"
            >
              <h3 className="mb-2 text-[24px] font-bold text-[#45e1b9]">
                Thank You!
              </h3>
              <p className="text-white/70">
                {formStatus.message}
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Show error message if present */}
              {formStatus.type === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[6px] border-l-4 border-red-500 bg-red-500/10 p-4"
                >
                  <p className="text-sm text-red-200">
                    {formStatus.message}
                  </p>
                </motion.div>
              )}

              {/* Name and Email Row */}
              <div className="grid gap-6 md:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name:"
                  className="rounded-[6px] border-0 bg-white px-6 py-4 text-[14px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#45e1b9]"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email :"
                  className="rounded-[6px] border-0 bg-white px-6 py-4 text-[14px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#45e1b9]"
                  required
                />
              </div>

              {/* Phone and Service Row */}
              <div className="grid gap-6 md:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone (optional):"
                  className="rounded-[6px] border-0 bg-white px-6 py-4 text-[14px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#45e1b9]"
                />
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="rounded-[6px] border-0 bg-white px-6 py-4 text-[14px] text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#45e1b9]"
                  required
                >
                  <option value="">Select Service Type:</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="AI & Automation">AI & Automation</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message here :"
                rows={6}
                className="w-full rounded-[6px] border-0 bg-white px-6 py-4 text-[14px] placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#45e1b9]"
                required
              />

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  disabled={formStatus.type === 'loading'}
                  className="relative rounded-full bg-[#45e1b9] px-8 py-3 font-bold text-[#0f1d35] transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formStatus.type === 'loading' ? (
                    <>
                      <span className="opacity-0">Submit Now</span>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        ⏳
                      </motion.span>
                    </>
                  ) : (
                    'Submit Now'
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
