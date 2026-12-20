"use client";

import { Check, Copy, Download, FileText, Mail, MessageCircle, RotateCcw } from "lucide-react";
import { useState } from "react";
import { briefTypes, type BriefField, type BriefTypeId } from "@/lib/data/briefs";
import {
  MAX_MAILTO_LENGTH,
  MAX_WHATSAPP_LENGTH,
  buildBrief,
  getFields,
  mailtoLink,
  validateBrief,
  whatsappLink,
  type BriefFormat,
  type BriefValues
} from "@/lib/brief";

type BriefBuilderProps = {
  whatsapp: string;
  email: string;
};

type Notice = { tone: "success" | "warning" | "error"; text: string } | null;

const inputBase = "w-full rounded border bg-white px-3 py-3 text-ink outline-none transition placeholder:text-ink/35 focus:ring-2";
const inputNormal = `${inputBase} border-ink/15 focus:border-teal focus:ring-teal/25`;
const inputInvalid = `${inputBase} border-amber focus:border-amber focus:ring-amber/25`;

const noticeStyles = {
  success: "text-ink",
  warning: "text-ink",
  error: "text-[#a35a00]"
} as const;

type FieldInputProps = {
  field: BriefField;
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
};

function FieldInput({ field, value, error, onChange }: FieldInputProps) {
  const id = `brief-${field.name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    value,
    className: error ? inputInvalid : inputNormal,
    "aria-required": field.required ? true : undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined
  };

  return (
    <div className={field.half ? "" : "sm:col-span-2"}>
      <label htmlFor={id} className="grid gap-2 text-sm font-medium text-ink/[0.82]">
        <span>
          {field.label}
          {field.required ? <span className="text-amber"> *</span> : null}
        </span>
        {field.kind === "textarea" ? (
          <textarea {...shared} rows={3} placeholder={field.placeholder} onChange={(event) => onChange(field.name, event.target.value)} />
        ) : field.kind === "select" ? (
          <select {...shared} onChange={(event) => onChange(field.name, event.target.value)}>
            <option value="">Select…</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            {...shared}
            type={field.kind === "email" ? "email" : "text"}
            placeholder={field.placeholder}
            onChange={(event) => onChange(field.name, event.target.value)}
          />
        )}
      </label>
      {error ? (
        <p id={errorId} className="mt-1 text-sm text-[#a35a00]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BriefBuilder({ whatsapp, email }: BriefBuilderProps) {
  const [typeId, setTypeId] = useState<BriefTypeId>("consultation");
  const [values, setValues] = useState<BriefValues>({});
  const [nda, setNda] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<Notice>(null);

  const type = briefTypes.find((item) => item.id === typeId) ?? briefTypes[0];
  const fields = getFields(type);

  function selectType(id: BriefTypeId) {
    setTypeId(id);
    setErrors({});
    setNotice(null);
  }

  function setValue(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function reset() {
    setValues({});
    setNda(false);
    setErrors({});
    setNotice(null);
  }

  function isReady(): boolean {
    const found = validateBrief(type, values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setNotice({ tone: "error", text: "Please complete the highlighted fields." });
      document.getElementById(`brief-${firstInvalid}`)?.focus();
      return false;
    }

    return true;
  }

  function compose(format: BriefFormat): string {
    return buildBrief(type, values, { format, nda, date: new Date() });
  }

  function trackLead(channel: string) {
    window.gtag?.("event", "generate_lead", { form_name: "project_brief", brief_type: type.id, channel });
  }

  function sendWhatsApp() {
    if (!isReady()) return;

    const url = whatsappLink(whatsapp, compose("whatsapp"));
    if (url.length > MAX_WHATSAPP_LENGTH) {
      setNotice({ tone: "warning", text: "This brief is too long to pre-fill in WhatsApp. Use Copy or Download, then paste or attach it in the chat." });
      return;
    }

    trackLead("whatsapp");
    window.open(url, "_blank", "noopener,noreferrer");
    setNotice({ tone: "success", text: "WhatsApp opened with your brief. Press send there to complete." });
  }

  function sendEmail() {
    if (!isReady()) return;

    const url = mailtoLink(email, `Project brief: ${type.title}`, compose("markdown"));
    if (url.length > MAX_MAILTO_LENGTH) {
      setNotice({ tone: "warning", text: `This brief is too long for an email link. Use Copy or Download, then email it to ${email}.` });
      return;
    }

    trackLead("email");
    window.location.href = url;
    setNotice({ tone: "success", text: `Your email app should open. If it does not, copy the brief and send it to ${email}.` });
  }

  async function copyBrief() {
    if (!isReady()) return;

    try {
      await navigator.clipboard.writeText(compose("markdown"));
      setNotice({ tone: "success", text: "Brief copied. Paste it into WhatsApp, email, or any document." });
    } catch {
      setNotice({ tone: "warning", text: "Copy is not available in this browser. Use Download instead." });
    }
  }

  function downloadBrief() {
    if (!isReady()) return;

    const blob = new Blob([compose("markdown")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bangallabs-brief-${type.id}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice({ tone: "success", text: "Brief downloaded. You can attach it in WhatsApp or email." });
  }

  return (
    <div className="grid gap-10">
      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-teal">1. What do you need?</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {briefTypes.map((item) => {
            const selected = item.id === typeId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectType(item.id)}
                className={`rounded border p-4 text-left transition ${
                  selected ? "border-teal bg-ink text-white shadow-soft" : "border-ink/10 bg-white text-ink hover:border-teal"
                }`}
              >
                <span className="flex items-center gap-2 font-semibold">
                  {selected ? <Check size={16} className="text-teal" /> : null}
                  {item.label}
                </span>
                <span className={`mt-2 block text-sm leading-6 ${selected ? "text-white/[0.72]" : "text-ink/[0.64]"}`}>{item.description}</span>
              </button>
            );
          })}
        </div>
        {type.template ? (
          <a
            href={type.template.href}
            download={type.template.filename}
            data-analytics="brief_template_download"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-teal"
          >
            <FileText size={16} />
            Prefer to write offline? Download the blank {type.template.label} template (.md)
          </a>
        ) : null}
      </div>

      <form noValidate onSubmit={(event) => event.preventDefault()} className="rounded border border-ink/10 bg-white p-5 shadow-sm sm:p-8">
        <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-teal">2. Your brief</h2>
        <p className="mt-2 text-sm leading-6 text-ink/[0.64]">Write in Bahasa Indonesia or English. Fields marked * are required; the rest can wait for the first call.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <FieldInput key={field.name} field={field} value={values[field.name] ?? ""} error={errors[field.name]} onChange={setValue} />
          ))}
        </div>

        <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-ink/[0.76]">
          <input type="checkbox" checked={nda} onChange={(event) => setNda(event.target.checked)} className="mt-1 size-4 accent-[#16d4bd]" />
          <span>I need an NDA before sharing details. Sensitive documents will wait until it is signed.</span>
        </label>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={sendWhatsApp}
            className="inline-flex items-center justify-center gap-2 rounded bg-teal px-5 py-3 font-semibold text-ink transition hover:bg-ink hover:text-white"
          >
            <MessageCircle size={18} />
            Send via WhatsApp
          </button>
          <button
            type="button"
            onClick={sendEmail}
            className="inline-flex items-center justify-center gap-2 rounded border border-ink/20 px-5 py-3 font-semibold text-ink transition hover:border-teal"
          >
            <Mail size={18} />
            Send via Email
          </button>
          <button
            type="button"
            onClick={copyBrief}
            data-analytics="brief_copy"
            className="inline-flex items-center justify-center gap-2 rounded border border-ink/20 px-5 py-3 font-semibold text-ink transition hover:border-teal"
          >
            <Copy size={18} />
            Copy
          </button>
          <button
            type="button"
            onClick={downloadBrief}
            data-analytics="brief_download"
            className="inline-flex items-center justify-center gap-2 rounded border border-ink/20 px-5 py-3 font-semibold text-ink transition hover:border-teal"
          >
            <Download size={18} />
            Download .md
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded px-3 py-3 text-sm font-semibold text-ink/[0.64] transition hover:text-ink"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>

        <div role="status" aria-live="polite" className="mt-4 min-h-6">
          {notice ? <p className={`text-sm font-medium ${noticeStyles[notice.tone]}`}>{notice.text}</p> : null}
        </div>

        <p className="mt-4 border-t border-ink/10 pt-4 text-xs leading-5 text-ink/[0.56]">
          This form runs in your browser and does not store your brief. It is only sent through the channel you choose. Please avoid sharing passwords,
          customer personal data, or confidential documents here.
        </p>
      </form>
    </div>
  );
}
