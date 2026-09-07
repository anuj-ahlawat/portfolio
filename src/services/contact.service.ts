import type { ContactFormData } from "@/types";

export interface ContactResponse {
  ok: boolean;
  error?: string;
}

export async function submitContactForm(
  form: ContactFormData,
): Promise<ContactResponse> {
  const subject = encodeURIComponent(`[Portfolio] ${form.subject}`);
  const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
  window.location.href = `mailto:anujahlawat2410@gmail.com?subject=${subject}&body=${body}`;
  return { ok: true };
}
