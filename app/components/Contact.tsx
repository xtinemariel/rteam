"use client";

import { useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-xs font-medium mb-5">
              Get in Touch
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
              Let&apos;s build the right solution{" "}
              <span className="text-blue-900">for your business</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Tell us about your business and we&apos;ll recommend the right combination of products to match your needs.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: Contact info */}
          <div className="lg:col-span-2">
            <AnimateOnScroll>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-4 text-lg">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <a
                      href="tel:09989960509"
                      className="flex items-center gap-3.5 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                        <Phone size={16} className="text-blue-900" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-0.5">Smart</div>
                        <div className="text-sm font-medium text-slate-900 group-hover:text-blue-900 transition-colors">
                          0998 996 0509
                        </div>
                      </div>
                    </a>

                    <a
                      href="tel:09662063055"
                      className="flex items-center gap-3.5 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                        <Phone size={16} className="text-blue-900" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-0.5">Globe</div>
                        <div className="text-sm font-medium text-slate-900 group-hover:text-blue-900 transition-colors">
                          0966 206 3055
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <MapPin size={16} className="text-blue-900" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-0.5">Location</div>
                        <div className="text-sm font-medium text-slate-900">
                          Baguio City, Philippines
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <Mail size={16} className="text-blue-900" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-0.5">Business Type</div>
                        <div className="text-sm font-medium text-slate-900">
                          IT Consulting (Sole Proprietorship)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA cards */}
                <div className="pt-4 space-y-3">
                  <div className="p-4 rounded-xl bg-blue-900 text-white">
                    <div className="font-semibold mb-1 text-sm">Request a Demo</div>
                    <div className="text-blue-200 text-xs leading-relaxed">
                      See how RTEAM systems work in a live environment tailored to your property type.
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="font-semibold mb-1 text-sm text-emerald-900">Free Consultation</div>
                    <div className="text-emerald-700 text-xs leading-relaxed">
                      Not sure which system is right for you? Let&apos;s talk through your requirements at no cost.
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <AnimateOnScroll delay={150}>
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-8 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Message received!
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                    Thank you for reaching out. We&apos;ll get back to you within one business day.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-slate-50 rounded-2xl border border-slate-200 p-7 space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Juan dela Cruz"
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-400 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Company / Property
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formState.company}
                        onChange={handleChange}
                        placeholder="Grand Hotel Manila"
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="juan@grandhotel.com"
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-400 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+63 9XX XXX XXXX"
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-400 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell us about your property and what systems you're looking for..."
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-400 transition-all resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-900 hover:bg-blue-800 disabled:opacity-70 text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-blue-900/20 text-sm cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Request Demo
                        </>
                      )}
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-medium rounded-xl transition-all duration-200 text-sm cursor-pointer"
                    >
                      Get Free Consultation
                    </button>
                  </div>
                </form>
              )}
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
