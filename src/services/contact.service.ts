import type { ContactFormData } from "@/types";

export interface ContactResponse {
  ok: boolean;
  error?: string;
}

export async function submitContactForm(
  form: ContactFormData,
): Promise<ContactResponse> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  return res.json();
}
