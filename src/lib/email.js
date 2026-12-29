import emailjs from "@emailjs/browser";

// EmailJS delivers the request straight to Avanish's inbox from the browser, so the site
// needs no server. The three values come from VITE_EMAILJS_* at build time: GitHub Actions
// injects them from the repository secrets; for local development use a .env.local file.
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const canSendEmail = Boolean(serviceId && templateId && publicKey);

/**
 * Send a conversation request by email. Resolves to true when EmailJS accepted it, and to
 * false when direct delivery is unavailable or failed, so the caller can offer a prepared
 * email draft instead.
 */
export async function sendConversationRequest({ name, email, message }) {
  if (!canSendEmail) return false;
  try {
    await emailjs.send(
      serviceId,
      templateId,
      // The variables of the portfolio's original EmailJS template.
      { from_name: name, to_name: "Avanish", from_email: email, to_email: "avanishupadhyay633@gmail.com", message },
      publicKey
    );
    return true;
  } catch (error) {
    console.error("EmailJS failed:", error);
    return false;
  }
}
