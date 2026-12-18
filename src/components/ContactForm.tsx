"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

type FormType = "general" | "business-support" | "partnership" | "institutional";

const formTabs: { id: FormType; label: string; description: string }[] = [
  {
    id: "general",
    label: "General Question",
    description: "Ask us anything about working together, fees, or getting started in Ghana.",
  },
  {
    id: "business-support",
    label: "Business & Setup",
    description: "For founders and SMEs needing ORC/GIPA registration, restructuring, or funding prep.",
  },
  {
    id: "partnership",
    label: "Partnership",
    description: "For investors, mentors, co-working spaces, and private-sector partners.",
  },
  {
    id: "institutional",
    label: "Institutions & NGOs",
    description: "For ministries, universities, foundations, and development agencies.",
  },
];

export default function ContactForm() {
  const [activeTab, setActiveTab] = useState<FormType>("general");
  const [loading, setLoading] = useState(false);
  const [submittedLink, setSubmittedLink] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const payload = {
      formType: activeTab,
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      organization: String(formData.get("organization") || "").trim(),
      role: String(formData.get("role") || "").trim(),
      location: String(formData.get("location") || "").trim(),
      businessStage: String(formData.get("businessStage") || "").trim(),
      industry: String(formData.get("industry") || "").trim(),
      supportNeeded: String(formData.get("supportNeeded") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      _gotcha: String(formData.get("_gotcha") || "").trim(),
    };

    const errors: Record<string, string> = {};
    if (!payload.name) errors.name = "Please share your name.";
    if (!payload.phone && !payload.email) {
      errors.phone = "Please add a WhatsApp number or email so we can reply.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not prepare your message right now.");
      }

      setSubmittedName(payload.name.split(" ")[0]);
      setSubmittedLink(data.whatsappUrl);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  }

  if (submittedLink) {
    return (
      <div className="rounded-2xl border border-gold-deep/30 bg-gold-500/[0.06] p-7 sm:p-8 space-y-4">
        <div className="flex items-center gap-3 text-gold-deep">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="font-display text-xl font-semibold text-ink">
            Thanks{submittedName ? `, ${submittedName}` : ""} — your message is ready.
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-ink/80">
          Click below to send your details straight to Isaac and our team on WhatsApp so we can
          pick up the conversation immediately.
        </p>
        <div className="pt-1 flex flex-wrap items-center gap-4">
          <a
            href={submittedLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-gold-deep hover:text-ink"
          >
            <span>Open &amp; Send on WhatsApp</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedLink(null);
            }}
            className="text-xs text-ink/60 underline hover:text-ink"
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-mist rounded-xl border border-line">
        {formTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              setFieldErrors({});
              setErrorMessage(null);
            }}
            className={`py-2 px-2.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-paper text-ink shadow-xs border border-line font-semibold"
                : "text-ink/65 hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-ink/70">
        {formTabs.find((t) => t.id === activeTab)?.description}
      </p>

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700 border border-red-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <label htmlFor="name" className="text-xs font-semibold text-ink/80 block mb-1.5">
            Your Name <span className="text-gold-deep">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Kwame Mensah"
            required
            className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="text-xs font-semibold text-ink/80 block mb-1.5">
              WhatsApp or Phone Number <span className="text-gold-deep">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="e.g. +233 24 000 0000"
              className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="text-xs font-semibold text-ink/80 block mb-1.5">
              Email Address <span className="text-ink/45 font-normal">(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
            />
          </div>
        </div>

        {activeTab === "general" && (
          <>
            <div>
              <label htmlFor="organization" className="text-xs font-semibold text-ink/80 block mb-1.5">
                Business or Organization <span className="text-ink/45 font-normal">(optional)</span>
              </label>
              <input
                id="organization"
                name="organization"
                type="text"
                placeholder="Company or project name"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
              />
            </div>
            <div>
              <label htmlFor="supportNeeded" className="text-xs font-semibold text-ink/80 block mb-1.5">
                What Can We Help With?
              </label>
              <select
                id="supportNeeded"
                name="supportNeeded"
                defaultValue="Business Registration (ORC) / Act 1173 Entry"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
              >
                <option value="Business Registration (ORC) / Act 1173 Entry">
                  Business Registration (ORC) / GIPA Act 1173 Entry
                </option>
                <option value="SME Restructuring & Growth">SME Restructuring &amp; Growth</option>
                <option value="Accounting & Capital Readiness">Accounting &amp; Capital Readiness</option>
                <option value="Start a Venture">Starting a New Venture</option>
                <option value="Digital & Software Adoption">Digital &amp; Software Adoption</option>
                <option value="Institutional Workshop or Research">
                  Institutional Workshop or Policy Research
                </option>
                <option value="Other Question">Something Else</option>
              </select>
            </div>
          </>
        )}

        {activeTab === "business-support" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="organization" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  Company / Proposed Name
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  placeholder="e.g. Adom Foods Ltd"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                />
              </div>
              <div>
                <label htmlFor="location" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  City / Country
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Accra, Kumasi, London"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="businessStage" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  Current Stage
                </label>
                <select
                  id="businessStage"
                  name="businessStage"
                  defaultValue="Operating SME (1-5 yrs)"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                >
                  <option value="New Registration / Market Entry">New Registration / Market Entry</option>
                  <option value="Ideation / Pre-Launch">Pre-Launch / Idea Stage</option>
                  <option value="Early-Stage (<1 yr)">Early-Stage (&lt;1 year)</option>
                  <option value="Operating SME (1-5 yrs)">Operating SME (1–5 years)</option>
                  <option value="Established Company (5+ yrs)">Established Company (5+ years)</option>
                </select>
              </div>
              <div>
                <label htmlFor="industry" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  Sector
                </label>
                <input
                  id="industry"
                  name="industry"
                  type="text"
                  placeholder="e.g. Agribusiness, Tech, Trading"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === "partnership" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="organization" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  Organization
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  placeholder="Company, hub, or fund name"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                />
              </div>
              <div>
                <label htmlFor="role" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  Your Role
                </label>
                <input
                  id="role"
                  name="role"
                  type="text"
                  placeholder="e.g. Partner, Program Lead"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                />
              </div>
            </div>
            <div>
              <label htmlFor="supportNeeded" className="text-xs font-semibold text-ink/80 block mb-1.5">
                How Would You Like to Collaborate?
              </label>
              <select
                id="supportNeeded"
                name="supportNeeded"
                defaultValue="SME Financing & Readiness"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
              >
                <option value="SME Financing & Readiness">SME Financing &amp; Readiness (HopeFusion)</option>
                <option value="Training & Incubation Delivery">Training &amp; Incubation Delivery</option>
                <option value="Mentorship & Advisory Network">Mentorship &amp; Advisory Network</option>
                <option value="Local Supply Chain & Procurement">Local Supply Chain &amp; Procurement</option>
                <option value="Other Collaboration">Other Collaboration</option>
              </select>
            </div>
          </>
        )}

        {activeTab === "institutional" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="organization" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  Institution / Ministry / School
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  placeholder="Name of institution"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                />
              </div>
              <div>
                <label htmlFor="location" className="text-xs font-semibold text-ink/80 block mb-1.5">
                  City / Country
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Accra, Central Region"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
                />
              </div>
            </div>
            <div>
              <label htmlFor="supportNeeded" className="text-xs font-semibold text-ink/80 block mb-1.5">
                Program Focus
              </label>
              <select
                id="supportNeeded"
                name="supportNeeded"
                defaultValue="Youth Employment & Enterprise"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
              >
                <option value="Youth Employment & Enterprise">Youth Employment &amp; Enterprise (Adwuma)</option>
                <option value="SME Modernization">SME Modernization (Nkabom)</option>
                <option value="Women-Led Businesses">Women-Led Businesses (Nuru)</option>
                <option value="Green & Agribusiness">Green &amp; Agribusiness (Asase)</option>
                <option value="University / TVET Enterprise Clinics">
                  University / TVET Enterprise Clinics
                </option>
              </select>
            </div>
          </>
        )}

        <div>
          <label htmlFor="message" className="text-xs font-semibold text-ink/80 block mb-1.5">
            How Can We Help?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Share a quick note on what you're working on, your location, or any deadline..."
            className="w-full rounded-xl border border-line px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-deep bg-paper"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-gold-deep hover:text-ink disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Preparing message...</span>
            </>
          ) : (
            <>
              <span>Continue to WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
