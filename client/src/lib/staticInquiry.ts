import { business } from "@shared/catalog";

/** A random id that also works in older browsers and non-HTTPS previews. */
export function randomId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function")
    return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function isStaticCloudflareDeployment() {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname.toLowerCase();
  return (
    host.endsWith(".pages.dev") ||
    host === "theautosurgeon.co.uk" ||
    host === "www.theautosurgeon.co.uk"
  );
}

type InquiryInput = {
  kind: "contact" | "booking" | "quote";
  name: string;
  email: string;
  phone?: string;
  registration?: string;
  vehicle?: string;
  postcode?: string;
  subject?: string;
  service?: string;
  date?: string;
  time?: string;
  message?: string;
  notes?: string;
};

export async function submitStaticInquiry(input: InquiryInput) {
  const response = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });
  const text = await response.text();
  let data: { reference?: string; error?: string } = {};
  try {
    data = text ? (JSON.parse(text) as typeof data) : {};
  } catch {
    throw new Error(
      `The enquiry service returned an invalid response. Please email ${business.email} directly.`
    );
  }
  if (!response.ok || !data.reference) {
    throw new Error(
      data.error ||
        `We could not send your enquiry. Please email ${business.email} directly.`
    );
  }
  return data.reference;
}

const kindLabels: Record<InquiryInput["kind"], string> = {
  contact: "Website enquiry",
  booking: "Inspection / appointment request",
  quote: "Written quote request",
};

/** Turn a form submission into a pre-filled WhatsApp message to the workshop. */
export function inquiryWhatsAppUrl(input: InquiryInput) {
  const line = (label: string, value?: string) =>
    value && value.trim() ? `${label}: ${value.trim()}` : "";
  const text = [
    `Hello ${business.name},`,
    `${kindLabels[input.kind]}${input.subject ? ` (${input.subject})` : ""}`,
    "",
    line("Name", input.name),
    line("Phone", input.phone),
    line("Email", input.email),
    line("Service", input.service),
    line("Registration", input.registration?.toUpperCase()),
    line("Vehicle", input.vehicle),
    line("Postcode", input.postcode?.toUpperCase()),
    line("Preferred date", input.date),
    line("Preferred time", input.time),
    "",
    input.message?.trim() || input.notes?.trim() || "",
  ]
    .filter((part, index, all) => part !== "" || (all[index - 1] ?? "") !== "")
    .join("\n")
    .trim();
  return `${business.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Open WhatsApp with the enquiry written out, ready for the customer to send. */
export function sendInquiryToWhatsApp(input: InquiryInput) {
  window.location.assign(inquiryWhatsAppUrl(input));
}
