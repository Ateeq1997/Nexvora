"use client";

import * as React from "react";
import { X } from "lucide-react";

import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { OPEN_APPLY_EVENT } from "@/lib/experience-store";
import { pushField } from "@/lib/field-store";
import { BUDGET_OPTIONS } from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

type Answers = {
  businessType: string;
  service: string;
  industry: string;
  problem: string;
  timeline: string;
  budget: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
};

const EMPTY: Answers = {
  businessType: "",
  service: "",
  industry: "",
  problem: "",
  timeline: "",
  budget: "",
  fullName: "",
  company: "",
  email: "",
  phone: "",
};

type ChoiceStep = {
  kind: "choice";
  field: keyof Answers;
  question: string;
  hint?: string;
  options: string[];
  dense?: boolean;
};
type TextStep = {
  kind: "text";
  question: string;
  hint?: string;
  fields: { field: keyof Answers; label: string; type?: string; multiline?: boolean; required?: boolean; autoComplete?: string }[];
};
type Step = ChoiceStep | TextStep;

const STEPS: Step[] = [
  {
    kind: "choice",
    field: "businessType",
    question: "What type of business are you?",
    options: ["B2B: we sell to other businesses", "B2C: we sell to consumers", "Both", "Just starting out"],
  },
  {
    kind: "choice",
    field: "service",
    question: "What do you need help with?",
    hint: "Pick the closest one. We can cover more than one area.",
    options: [...serviceCategories.map((category) => category.title), "Not sure yet"],
    dense: true,
  },
  {
    kind: "choice",
    field: "industry",
    question: "What industry are you in?",
    options: [
      "Retail or ecommerce",
      "Professional services",
      "Real estate",
      "Software and technology",
      "Health and wellness",
      "Hospitality, food and events",
      "Education",
      "Other",
    ],
    dense: true,
  },
  {
    kind: "text",
    question: "What problem do you want to solve?",
    hint: "A few sentences is perfect. What is not working today, and what would success look like?",
    fields: [{ field: "problem", label: "Your project", multiline: true, required: true }],
  },
  {
    kind: "choice",
    field: "timeline",
    question: "When would you like to start?",
    options: ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"],
  },
  {
    kind: "choice",
    field: "budget",
    question: "What budget do you have in mind?",
    hint: "A rough range helps us suggest the right approach.",
    options: [...BUDGET_OPTIONS],
  },
  {
    kind: "text",
    question: "Who should we talk to?",
    fields: [
      { field: "fullName", label: "Full name", required: true, autoComplete: "name" },
      { field: "company", label: "Company (optional)", autoComplete: "organization" },
    ],
  },
  {
    kind: "text",
    question: "How can we reach you?",
    hint: "Every application is read by our team. We never share your details.",
    fields: [
      { field: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
      { field: "phone", label: "Phone or WhatsApp (optional)", type: "tel", autoComplete: "tel" },
    ],
  },
];

const KEYS = "ABCDEFGHIJ";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(step: TextStep, answers: Answers): string | null {
  for (const field of step.fields) {
    const value = answers[field.field].trim();
    if (field.required && !value) return "Please answer this one to continue.";
    if (field.field === "problem" && value.length < 20) return "Please add a little more detail (20 characters minimum).";
    if (field.field === "fullName" && value.length < 2) return "Please enter your full name.";
    if (field.field === "email" && !EMAIL.test(value)) return "Please enter a valid email address.";
    if (field.field === "phone" && value && !/^\+?[\d\s().-]{7,20}$/.test(value)) return "Please enter a valid phone number.";
  }
  return null;
}

/**
 * The "Apply" questionnaire: a framed panel, one question per step, with
 * letter shortcuts (A, B, C...) for choices. Submits to the existing
 * /api/contact endpoint, so applications arrive in the same inbox.
 */
function ApplyPanel() {
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Answers>(EMPTY);
  const [error, setError] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<"idle" | "sending" | "done">("idle");
  const panelRef = React.useRef<HTMLDivElement>(null);
  const restoreFocus = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const onOpen = () => {
      restoreFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      setError(null);
      if (status === "done") {
        setStatus("idle");
        setStep(0);
        setAnswers(EMPTY);
      }
      trackEvent("apply_open", { label: "Apply" });
    };
    window.addEventListener(OPEN_APPLY_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_APPLY_EVENT, onOpen);
  }, [status]);

  const close = React.useCallback(() => {
    setOpen(false);
    restoreFocus.current?.focus?.();
  }, []);

  // Particle frame around the panel + modal bookkeeping.
  React.useEffect(() => {
    if (!open || !panelRef.current) return;
    document.body.dataset.modal = "open";
    const pop = pushField({ shape: "frame", el: panelRef.current });
    panelRef.current.focus();
    return () => {
      pop();
      delete document.body.dataset.modal;
    };
  }, [open]);

  const current = STEPS[step];

  const choose = React.useCallback(
    (field: keyof Answers, value: string) => {
      setAnswers((prev) => ({ ...prev, [field]: value }));
      setError(null);
      window.setTimeout(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 220);
    },
    []
  );

  const submit = async () => {
    setStatus("sending");
    setError(null);
    const details = [
      answers.problem.trim(),
      "",
      `Business type: ${answers.businessType || "-"}`,
      `Industry: ${answers.industry || "-"}`,
      `Timeline: ${answers.timeline || "-"}`,
      "(Sent from the Apply questionnaire)",
    ].join("\n");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: answers.fullName.trim(),
          email: answers.email.trim(),
          phone: answers.phone.trim() || undefined,
          company: answers.company.trim() || undefined,
          service: answers.service || "Not sure yet",
          budget: (BUDGET_OPTIONS as readonly string[]).includes(answers.budget) ? answers.budget : undefined,
          projectDetails: details.slice(0, 2000),
          honeypot: "",
        }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong.");
      }
      trackEvent("apply_submit", { service: answers.service });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError(
        `${err instanceof Error ? err.message : "Something went wrong."} You can also email us at ${siteConfig.email}.`
      );
    }
  };

  const next = () => {
    if (current.kind === "text") {
      const problem = validate(current, answers);
      if (problem) {
        setError(problem);
        return;
      }
    } else if (!answers[current.field]) {
      setError("Please choose an option to continue.");
      return;
    }
    setError(null);
    if (step === STEPS.length - 1) void submit();
    else setStep(step + 1);
  };

  const back = () => {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      close();
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea")) {
      if (event.key === "Enter" && !(target instanceof HTMLTextAreaElement)) {
        event.preventDefault();
        next();
      }
      return;
    }
    if (current.kind === "choice" && status === "idle") {
      const i = KEYS.indexOf(event.key.toUpperCase());
      if (i >= 0 && i < current.options.length) {
        event.preventDefault();
        choose(current.field, current.options[i]);
      }
    }
  };

  if (!open) return null;

  return (
    <div className="apply-overlay" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-question"
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className="apply-panel"
      >
        <div className="flex items-center gap-4">
          <span className="label-mono text-text-secondary">Application</span>
          <button type="button" onClick={close} aria-label="Close application" className="text-text-secondary hover:text-text-primary transition-colors">
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="apply-progress" aria-hidden="true">
          {STEPS.map((_, i) => (
            <li key={i} className={cn(i <= step || status === "done" ? "is-done" : undefined)} />
          ))}
        </ol>

        {status === "done" ? (
          <div className="apply-step" key="done">
            <p className="label-mono text-text-muted">Received</p>
            <h2 id="apply-question" className="apply-question">
              Thank you, <span className="xp-accent">{answers.fullName.split(" ")[0] || "friend"}.</span>
            </h2>
            <p className="text-text-secondary">
              Your application is with our team. We will read it properly and reply to {answers.email} with next steps.
            </p>
            <div className="mt-8">
              <button type="button" onClick={close} className="btn-glow">
                Back to the site <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="apply-step" key={step}>
            <p className="label-mono text-text-muted">
              Question {step + 1} of {STEPS.length}
            </p>
            <h2 id="apply-question" className="apply-question">
              {current.question}
            </h2>
            {current.hint ? <p className="text-text-muted text-sm">{current.hint}</p> : null}

            {current.kind === "choice" ? (
              <div className={cn("apply-options", current.dense && "is-dense")} role="radiogroup" aria-labelledby="apply-question">
                {current.options.map((option, i) => (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={answers[current.field] === option}
                    onClick={() => choose(current.field, option)}
                    className="apply-option"
                  >
                    <span className="apply-key">{KEYS[i]}</span>
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-6 flex flex-col gap-4">
                {current.fields.map((field, i) => (
                  <label key={field.field} className="flex flex-col gap-2">
                    <span className="label-mono text-text-muted">{field.label}</span>
                    {field.multiline ? (
                      <textarea
                        autoFocus={i === 0}
                        rows={5}
                        maxLength={1700}
                        value={answers[field.field]}
                        onChange={(event) => setAnswers((prev) => ({ ...prev, [field.field]: event.target.value }))}
                        className="apply-input resize-none"
                      />
                    ) : (
                      <input
                        autoFocus={i === 0}
                        type={field.type ?? "text"}
                        autoComplete={field.autoComplete}
                        value={answers[field.field]}
                        onChange={(event) => setAnswers((prev) => ({ ...prev, [field.field]: event.target.value }))}
                        className="apply-input"
                      />
                    )}
                  </label>
                ))}
              </div>
            )}

            {error ? (
              <p role="alert" className="text-destructive mt-4 text-sm">
                {error}
              </p>
            ) : null}

            <div className="mt-7 flex items-center justify-between gap-4">
              {step > 0 ? (
                <button type="button" onClick={back} className="label-mono text-text-muted hover:text-text-primary transition-colors">
                  ← Back
                </button>
              ) : (
                <span />
              )}
              {current.kind === "text" ? (
                <button type="button" onClick={next} disabled={status === "sending"} className="btn-glow">
                  {step === STEPS.length - 1 ? (status === "sending" ? "Sending…" : "Send Application") : "Continue"}
                  <span aria-hidden="true">→</span>
                </button>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export { ApplyPanel };
