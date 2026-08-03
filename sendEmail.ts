
// sendEmail.ts
import { Resend } from "resend";

interface EmailInput {
  to: string;
  subject: string;
  message: string;
}

type EmailResult =
  | { status: "success"; id: string }
  | { status: "failed"; reason: string };

export async function sendEmail(input: EmailInput): Promise<EmailResult> {
  const { to, subject, message } = input;

  if (!to || !to.includes("@")) {
    return { status: "failed", reason: "Invalid recipient email" };
  }
  if (!subject) {
    return { status: "failed", reason: "Subject is required" };
  }
  if (!message) {
    return { status: "failed", reason: "Message is required" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { status: "failed", reason: "Missing API key" }; // never log/expose the key itself
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev", // Resend's test sender
      to,
      subject,
      html: `<p>${message}</p>`,
    });

    if (error) return { status: "failed", reason: error.message };
    return { status: "success", id: data!.id };
  } catch (err) {
    return { status: "failed", reason: err instanceof Error ? err.message : "Unknown error" };
  }
}