import type { Locale } from "../locale";
import { enquiryOptions, type LeadSubmission } from "./types";

export const IIDEV_WHATSAPP_NUMBER = "601133506561";

export function buildWhatsAppUrl(submission: Omit<LeadSubmission, "consent">, locale: Locale = "en"): string {
  const ms = locale === "ms";
  const labels = enquiryOptions[locale];
  const lines = ["Hi IIDev Studio", "", ms ? `Saya ${submission.fullName}.` : `My name is ${submission.fullName}.`];
  if (submission.businessName) lines.push(`${ms ? "Bisnes" : "Business"}: ${submission.businessName}`);
  if (submission.serviceContext) lines.push(`${ms ? "Saya berminat dengan" : "I'm interested in"}: ${submission.serviceContext}`);
  if (submission.budget) lines.push(`${ms ? "Bajet" : "Budget"}: ${labels.budget[submission.budget]}`);
  if (submission.timeline) lines.push(`${ms ? "Bila nak mula" : "Timeline"}: ${labels.timeline[submission.timeline]}`);
  lines.push("", submission.enquiry.trim());
  return `https://wa.me/${IIDEV_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
