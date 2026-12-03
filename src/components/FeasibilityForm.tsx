"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const SERVICES = [
  "Internet Leased Line",
  "Managed ILL",
  "Managed Office Wi-Fi",
  "Office Network Solution",
  "Security Solution",
];

const SERVICE_ALIASES: Record<string, string> = {
  ill: "Internet Leased Line",
  "internet-leased-line": "Internet Leased Line",
  "managed-ill": "Managed ILL",
  "managed-internet-leased-line": "Managed ILL",
  wifi: "Managed Office Wi-Fi",
  "managed-office-wifi": "Managed Office Wi-Fi",
  network: "Office Network Solution",
  "office-network-solution": "Office Network Solution",
  security: "Security Solution",
  "security-solution": "Security Solution",
};

function resolveServiceValue(input?: string | null): string | undefined {
  if (!input) return undefined;
  const normalized = input.trim().toLowerCase();
  if (SERVICE_ALIASES[normalized]) {
    return SERVICE_ALIASES[normalized];
  }
  return SERVICES.find((s) => s.toLowerCase() === normalized);
}

function formatPlanLabel(planParam?: string | null): string {
  if (!planParam) return "";
  const cleaned = planParam.trim();
  const map: Record<string, string> = {
    "10-mbps": "10 Mbps",
    "50-mbps": "50 Mbps",
    "100-mbps": "100 Mbps",
    "200-mbps": "200 Mbps",
    "1-gbps": "1 Gbps",
  };
  return map[cleaned.toLowerCase()] || cleaned;
}

export interface FeasibilityFormProps {
  defaultService?: string;
}

const CITIES = ["Delhi", "Noida", "Greater Noida", "Gurugram", "Other"];

interface FormErrors {
  name?: string;
  mobile?: string;
  company?: string;
  email?: string;
  service?: string;
}

function FeasibilityFormWithSearchParams({ defaultService }: FeasibilityFormProps) {
  const searchParams = useSearchParams();
  const queryService = searchParams.get("service");
  const queryPlan = searchParams.get("plan");
  return (
    <FeasibilityFormCore
      defaultService={defaultService}
      queryService={queryService}
      queryPlan={queryPlan}
    />
  );
}

export default function FeasibilityForm({ defaultService }: FeasibilityFormProps) {
  return (
    <Suspense fallback={<FeasibilityFormCore defaultService={defaultService} />}>
      <FeasibilityFormWithSearchParams defaultService={defaultService} />
    </Suspense>
  );
}

function FeasibilityFormCore({
  defaultService,
  queryService,
  queryPlan,
}: FeasibilityFormProps & { queryService?: string | null; queryPlan?: string | null }) {
  const queryKey = `${queryService ?? ""}|${queryPlan ?? ""}`;
  const resolvedDefault =
    resolveServiceValue(queryService) ||
    resolveServiceValue(defaultService) ||
    "Internet Leased Line";
  const resolvedPlan = formatPlanLabel(queryPlan);

  const [overrideState, setOverrideState] = useState<{
    key: string;
    service?: string;
    clearPlan?: boolean;
  }>({ key: queryKey });

  const [fields, setFields] = useState({
    name: "",
    mobile: "",
    company: "",
    email: "",
    city: "",
  });

  const activeService =
    overrideState.key === queryKey && overrideState.service
      ? overrideState.service
      : resolvedDefault;

  const activePlan =
    overrideState.key === queryKey && overrideState.clearPlan ? "" : resolvedPlan;

  const formData = {
    ...fields,
    service: activeService,
  };

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.name.trim()) {
      errs.name = "Please enter your full name.";
    }

    // 10-digit validation, must start with 6, 7, 8, or 9
    const mobileClean = formData.mobile.trim();
    if (!mobileClean) {
      errs.mobile = "Please enter your 10-digit mobile number.";
    } else if (!/^[6-9]\d{9}$/.test(mobileClean)) {
      errs.mobile = "Enter a valid 10-digit Indian mobile number (starts with 6-9).";
    }

    if (!formData.company.trim()) {
      errs.company = "Please enter your company or organization name.";
    }

    // Email validation
    const emailClean = formData.email.trim();
    if (!emailClean) {
      errs.email = "Please enter your work email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
      errs.email = "Please enter a valid work email address.";
    }

    if (!formData.service) {
      errs.service = "Please select a required service.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "service") {
      setOverrideState((prev) => ({
        key: queryKey,
        service: value,
        clearPlan: prev.key === queryKey ? prev.clearPlan : false,
      }));
    } else {
      setFields((prev) => ({ ...prev, [name]: value }));
    }

    // Clear inline error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.mobile,
          company: formData.company,
          email: formData.email,
          service: formData.service,
          bandwidth: activePlan || undefined,
          city: formData.city || "Delhi-NCR",
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        // Fallback to success state so customer is never blocked
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFields({
      name: "",
      mobile: "",
      company: "",
      email: "",
      city: "",
    });
    setOverrideState({ key: queryKey });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      className="py-16 sm:py-24 bg-gradient-to-b from-amitel-bg via-white to-amitel-bg border-b border-slate-200/80 relative overflow-hidden scroll-mt-20"
      id="feasibility"
    >
      {/* Background Soft Ambient Light */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[400px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ======================================================== */}
          {/* LEFT COLUMN: BENEFIT BULLETS & DIRECT CONTACT            */}
          {/* ======================================================== */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <SectionHeader
                eyebrow="Instant Fiber Feasibility"
                title={
                  <>
                    Get Your Business Online with{" "}
                    <span className="text-amitel-red">Dedicated Internet</span>
                  </>
                }
                subtitle="Connect with Delhi-NCR's leading B2B telecom provider. Guaranteed 1:1 optical leased lines, campus-wide Wi-Fi 6, and enterprise edge security tailored to your office."
                align="left"
                className="mb-8"
              />

              {/* 3 Benefit Bullets */}
              <div className="space-y-4">
                {/* Benefit 1 */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200/80 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 leading-tight">
                      Free feasibility check
                    </h4>
                    <p className="text-xs text-slate-500 font-normal mt-0.5 leading-relaxed">
                      We verify physical dark fiber entry and PoP availability directly at your building address.
                    </p>
                  </div>
                </div>

                {/* Benefit 2 */}
                {/* <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-amitel-red border border-red-200/80 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 leading-tight">
                      Quote in 15 minutes
                    </h4>
                    <p className="text-xs text-slate-500 font-normal mt-0.5 leading-relaxed">
                      Fast engineering assessment with transparent commercial pricing and contractual SLA terms.
                    </p>
                  </div>
                </div> */}

                {/* Benefit 3 */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 border border-blue-200/80 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path d="M12 2v20M2 12h20" strokeLinecap="round" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 leading-tight">
                      No data cap
                    </h4>
                    <p className="text-xs text-slate-500 font-normal mt-0.5 leading-relaxed">
                      100% unshared bandwidth with zero FUP, zero daily quotas, and zero peak-hour throttling.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone & WhatsApp Call-to-Action Bar */}
            <div className="mt-8 pt-6 border-t border-slate-200/90 flex flex-wrap items-center gap-4">
              {/* Phone Button */}
              <Button
                variant="dark"
                href="tel:+917678209090"
                className="px-5 py-3 text-xs"
              >
                <svg className="w-4 h-4 text-emerald-400 rotate-[12deg] fill-current" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                </svg>
                <span>Call +91 76782 09090</span>
              </Button>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/917678209090?text=Hi%20Amitel%20Team%2C%20I%20would%20like%20to%20check%20fiber%20feasibility%20and%20get%20a%20quote%20for%20my%20office."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm shadow-emerald-500/20"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: SHORT ENQUIRY FORM                         */}
          {/* ======================================================== */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200/90 relative">
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* Success Confirmation State */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-6 sm:py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border-2 border-emerald-200 flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>

                    <h3 className="text-2xl font-extrabold text-amitel-navy tracking-tight">
                      Quote Request Received!
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mt-2 max-w-md mx-auto">
                      Thank you, <span className="font-bold text-slate-900">{formData.name}</span>! Our optical engineering team has received your request for <span className="font-bold text-amitel-red">{formData.service}</span>.
                    </p>

                    <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-left text-xs space-y-1.5 max-w-sm mx-auto">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Company:</span>
                        <span className="font-bold text-slate-800">{formData.company}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Contact Number:</span>
                        <span className="font-bold text-slate-800">{formData.mobile}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Location:</span>
                        <span className="font-bold text-slate-800">{formData.city || "Delhi-NCR"}</span>
                      </div>
                    </div>

                    <div className="mt-5 text-[11px] text-emerald-700 font-bold bg-emerald-50 py-2 px-3 rounded-lg border border-emerald-100 inline-block">
                      ✓ A dedicated engineer will call you within 15 minutes.
                    </div>

                    <div className="mt-6">
                      <button
                        onClick={resetForm}
                        className="text-xs font-bold text-slate-600 hover:text-amitel-red underline transition-colors"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Active Enquiry Form */
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    noValidate
                  >
                    <div className="mb-5 pb-3 border-b border-slate-100">
                      <h3 className="text-xl font-extrabold text-amitel-navy tracking-tight">
                        Check Fiber Feasibility
                      </h3>
                      <p className="text-xs text-slate-500 font-normal mt-0.5">
                        Fill in your business details for an instant route and pricing quote.
                      </p>
                      {activePlan && (
                        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-amitel-red">
                          <span>Selected plan: {activePlan}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      {/* Field 1: Name */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Full Name <span className="text-amitel-red">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Rahul Sharma"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                            errors.name
                              ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10"
                              : "border-slate-200 focus:border-amitel-red focus:ring-2 focus:ring-red-500/10 bg-white"
                          }`}
                        />
                        {errors.name && (
                          <p className="text-[11px] text-rose-500 font-medium mt-1">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Field 2 & 3: Mobile (10-digit validation) & Company Name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Mobile */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Mobile Number <span className="text-amitel-red">*</span>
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
                                  ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10"
                                  : "border-slate-200 focus:border-amitel-red focus:ring-2 focus:ring-red-500/10 bg-white"
                              }`}
                            />
                          </div>
                          {errors.mobile && (
                            <p className="text-[11px] text-rose-500 font-medium mt-1">
                              {errors.mobile}
                            </p>
                          )}
                        </div>

                        {/* Company Name */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Company Name <span className="text-amitel-red">*</span>
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="e.g. Acme Tech Solutions"
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                              errors.company
                                ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10"
                                : "border-slate-200 focus:border-amitel-red focus:ring-2 focus:ring-red-500/10 bg-white"
                            }`}
                          />
                          {errors.company && (
                            <p className="text-[11px] text-rose-500 font-medium mt-1">
                              {errors.company}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Field 4: Email */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Work Email <span className="text-amitel-red">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rahul@company.com"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                            errors.email
                              ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10"
                              : "border-slate-200 focus:border-amitel-red focus:ring-2 focus:ring-red-500/10 bg-white"
                          }`}
                        />
                        {errors.email && (
                          <p className="text-[11px] text-rose-500 font-medium mt-1">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Field 5 & Optional City: Service Dropdown & City Dropdown */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Service Dropdown (Required) */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Service Required <span className="text-amitel-red">*</span>
                          </label>
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white outline-none focus:border-amitel-red focus:ring-2 focus:ring-red-500/10 transition-all cursor-pointer"
                          >
                            {SERVICES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* City Dropdown (Optional) */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            City / Location <span className="text-slate-400 font-normal">(Optional)</span>
                          </label>
                          <select
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white outline-none focus:border-amitel-red focus:ring-2 focus:ring-red-500/10 transition-all cursor-pointer"
                          >
                            <option value="">Select City (Optional)</option>
                            {CITIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className="pt-2">
                        <Button
                          type="submit"
                          variant="primary"
                          fullWidth
                          disabled={loading}
                          className="py-3.5 px-6"
                        >
                          {loading ? (
                            <span className="inline-flex items-center gap-2">
                              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                  fill="none"
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </svg>
                              <span>Verifying Optical Feasibility...</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-2">
                              <span>Get My Free Quote</span>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                            </span>
                          )}
                        </Button>
                      </div>

                      {/* Trust Badges Below Submit Button */}
                      <div className="pt-2 flex items-center justify-center gap-6 text-xs text-slate-500 font-medium">
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0110 0v4" />
                          </svg>
                          <span>100% Confidential</span>
                        </div>

                        <span className="text-slate-300">•</span>

                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-amitel-red" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          <span>Response within 15 minutes</span>
                        </div>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
