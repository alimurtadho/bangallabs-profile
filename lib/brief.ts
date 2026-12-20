import { contactFields, type BriefField, type BriefType } from "./data/briefs";

export type BriefValues = Record<string, string>;
export type BriefFormat = "markdown" | "whatsapp";

type BuildOptions = {
  format: BriefFormat;
  nda: boolean;
  date: Date;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Very long pre-filled links can be cut off by WhatsApp or mail clients, so callers fall back to copy/download. */
export const MAX_WHATSAPP_LENGTH = 4000;
export const MAX_MAILTO_LENGTH = 2000;

export function getFields(type: BriefType): BriefField[] {
  return [...contactFields, ...type.fields];
}

export function validateBrief(type: BriefType, values: BriefValues): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const field of getFields(type)) {
    const value = (values[field.name] ?? "").trim();

    if (field.required && !value) {
      errors[field.name] = "This field is required.";
    } else if (field.kind === "email" && value && !emailPattern.test(value)) {
      errors[field.name] = "Enter a valid email address.";
    }
  }

  return errors;
}

export function buildBrief(type: BriefType, values: BriefValues, { format, nda, date }: BuildOptions): string {
  const whatsapp = format === "whatsapp";
  const title = whatsapp ? `*Project Brief: ${type.title}*` : `# Project Brief: ${type.title}`;
  const section = (text: string) => (whatsapp ? `*${text}*` : `## ${text}`);
  const value = (name: string) => (values[name] ?? "").trim();

  const lines: string[] = [title, `Date: ${date.toISOString().slice(0, 10)}`, ""];

  lines.push(section("Requester"));
  for (const field of contactFields) {
    if (value(field.name)) lines.push(`${field.label}: ${value(field.name)}`);
  }
  lines.push(`NDA before sharing details: ${nda ? "Yes, please" : "Not needed"}`);

  for (const field of type.fields) {
    if (!value(field.name)) continue;
    lines.push("", section(field.label), value(field.name));
  }

  return lines.join("\n");
}

export function whatsappLink(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
