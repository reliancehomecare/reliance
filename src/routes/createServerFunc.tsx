import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendContactEmail = createServerFn({ method: "POST" })
  .validator((data: { name: string; email: string; message: string }) => data)
  .handler(async ({ data }) => {
    try {
      await resend.emails.send({
        from: "Reliance Website <info@relianceldercare.com>",
        to: "info@relianceldercare.com",
        subject: `New Inquiry from ${data.name}`,
        reply_to: data.email,
        text: `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`,
      });
      return { success: true };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Failed to send email" };
    }
  });
