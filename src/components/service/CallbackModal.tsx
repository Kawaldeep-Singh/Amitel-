"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Lock, Clock, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { UPTIME_SLA } from "@/data/ill";

const CITIES = ["Delhi", "Noida", "Greater Noida", "Gurugram", "Other"];

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

interface ModalErrors {
  company?: string;
  name?: string;
  mobile?: string;
  email?: string;
}

export default function CallbackModal({
  isOpen,
  onClose,
  defaultService = "Internet Leased Line",
}: CallbackModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    company: "",
    name: "",
    mobile: "",
    email: "",
    city: "",
  });
  const [errors, setErrors] = useState<ModalErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Focus first field, handle Escape, and trap focus inside modal
  useEffect(() => {
    if (!isOpen) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const errs: ModalErrors = {};
    if (!formData.company.trim()) {
      errs.company = "Please enter your company or organization name.";
    }
    if (!formData.name.trim()) {
      errs.name = "Please enter your full name.";
    }
    const mobileClean = formData.mobile.trim();
    if (!mobileClean) {
      errs.mobile = "Please enter your 10-digit mobile number.";
    } else if (!/^[6-9]\d{9}$/.test(mobileClean)) {
      errs.mobile = "Enter a valid 10-digit Indian mobile number (starts with 6-9).";
    }
    const emailClean = formData.email.trim();
    if (!emailClean) {
      errs.email = "Please enter your work email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
      errs.email = "Please enter a valid work email address.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ModalErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.mobile,
          company: formData.company,
          email: formData.email,
          service: defaultService,
          city: formData.city || "Delhi-NCR",
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setFormData({ company: "", name: "", mobile: "", email: "", city: "" });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amitel-dark/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="callback-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-amitel-navy flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="w-14 h-14 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3
              id="callback-modal-title"
              className="text-xl sm:text-2xl font-extrabold text-amitel-navy"
            >
              Call Back Scheduled
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="font-bold text-slate-900">{formData.name}</span>. Our network expert has received your request for{" "}
              <span className="font-bold text-amitel-red">{defaultService}</span>.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              <Clock className="w-3.5 h-3.5" />
              <span>Response within 15 minutes</span>
            </div>
            <div className="mt-6">
              <Button variant="primary" onClick={handleResetAndClose} fullWidth>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="pr-10 mb-5">
              <h3
                id="callback-modal-title"
                className="text-xl sm:text-2xl font-extrabold text-amitel-navy tracking-tight"
              >
                Request a Call Back
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Get a call back, 100% confidential</span>
              </p>

              {/* Promise Chips */}
              <div className="mt-3 flex flex-wrap gap-2">
                {["3 Day Delivery", `${UPTIME_SLA} Uptime`, "Best Market Price"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-1 rounded-xl bg-red-50 border border-red-200/80 text-amitel-red text-[11px] font-bold"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Company Name <span className="text-amitel-red">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Acme Tech Solutions"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                    errors.company
                      ? "border-rose-400 bg-rose-50/20"
                      : "border-slate-200 focus:border-amitel-red bg-white"
                  }`}
                />
                {errors.company && (
                  <p className="text-[11px] text-rose-500 font-medium mt-1">
                    {errors.company}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Name <span className="text-amitel-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                      errors.name
                        ? "border-rose-400 bg-rose-50/20"
                        : "border-slate-200 focus:border-amitel-red bg-white"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-rose-500 font-medium mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile <span className="text-amitel-red">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-sm font-bold text-slate-400 select-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="mobile"
                      maxLength={10}
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="9876543210"
                      className={`w-full pl-12 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                        errors.mobile
                          ? "border-rose-400 bg-rose-50/20"
                          : "border-slate-200 focus:border-amitel-red bg-white"
                      }`}
                    />
                  </div>
                  {errors.mobile && (
                    <p className="text-[11px] text-rose-500 font-medium mt-1">
                      {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email <span className="text-amitel-red">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rahul@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                      errors.email
                        ? "border-rose-400 bg-rose-50/20"
                        : "border-slate-200 focus:border-amitel-red bg-white"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-500 font-medium mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white outline-none focus:border-amitel-red cursor-pointer"
                  >
                    <option value="">Select City</option>
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" variant="primary" fullWidth disabled={loading}>
                  {loading ? "Submitting..." : "Request a Call Back"}
                </Button>
              </div>

              <p className="text-center text-xs text-slate-500 font-medium flex items-center justify-center gap-1.5 pt-1">
                <Clock className="w-3.5 h-3.5 text-amitel-red" />
                <span>Response within 15 minutes</span>
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
