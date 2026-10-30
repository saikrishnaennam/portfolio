import { Resend } from "resend";
import { ContactFormData } from "@/lib/validation/contact";

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export async function sendContactNotification(
  data: ContactFormData,
  clientIp?: string
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;

  // If Resend API key is configured in environment
  if (apiKey) {
    try {
      const resend = new Resend(apiKey);
      const recipient = process.env.CONTACT_EMAIL || "saikrishnaennam@gmail.com";

      const res = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: recipient,
        replyTo: data.email,
        subject: `[Portfolio Inquiry] ${data.subject} - from ${data.fullName}`,
        html: `
          <h2>New Message from Developer Portfolio</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
          <p><strong>IP:</strong> ${escapeHtml(clientIp || "Unknown")}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
        `,
      });

      if (res.error) {
        return { success: false, error: res.error.message };
      }

      return { success: true, messageId: res.data?.id };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to dispatch email";
      return { success: false, error: msg };
    }
  }

  // Development/Mock Fallback when API key is not configured yet
  console.log("=== MOCK EMAIL SERVICE (Configure RESEND_API_KEY in .env.local) ===");
  console.log("To:", "saikrishnaennam@gmail.com");
  console.log("From:", data.fullName, `<${data.email}>`);
  console.log("Subject:", data.subject);
  console.log("Message:", data.message);
  console.log("================================================================");

  return { success: true, messageId: `mock_${Date.now()}` };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
