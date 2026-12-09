"use server";

import { translations } from "@/i18n/translations";
import { isValidLocale, DEFAULT_LOCALE } from "@/i18n/config";

export interface ContactFormState {
  success?: boolean;
  message?: string;
  error?: string;
  submittedData?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

export async function submitContactAction(
  prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  const rawLocale = formData.get("locale") as string | null;
  const locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = translations[locale].contact;

  const name = (formData.get("name") as string)?.trim() || "";
  const email = (formData.get("email") as string)?.trim() || "";
  const subject = (formData.get("subject") as string)?.trim() || "";
  const message = (formData.get("message") as string)?.trim() || "";

  if (!name || !email || !subject || !message) {
    return { error: dict.validationRequired };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { error: dict.validationEmail };
  }

  return {
    success: true,
    message: dict.successMessage,
    submittedData: {
      name,
      email,
      subject,
      message,
    },
  };
}
