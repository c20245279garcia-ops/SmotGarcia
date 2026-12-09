import { Resend } from "resend";
import {
    RESEND_API_KEY,
    CONTACT_TO_EMAIL,
    RESEND_FROM_EMAIL,
} from "astro:env/server";

export const prerender = false;

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character]);
}

export async function POST({ request, redirect }) {
    const formData = await request.formData();

    if (formData.get("website")) {
        return redirect("/thanks", 303);
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
        !name ||
        !emailLooksValid ||
        !message ||
        name.length > 100 ||
        message.length > 2000
    ) {
        return redirect("/error", 303);
    }

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
        console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
        return redirect("/error", 303);
    }

    const resend = new Resend(RESEND_API_KEY);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>");

    const { error } = await resend.emails.send({
        from: RESEND_FROM_EMAIL || "Website Contact <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        replyTo: email,
        subject: "New portfolio contact message",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#0f1c2d;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;border-collapse:separate;border-spacing:0;background-color:#5f138f;border:1px solid #7836a0;border-radius:18px;overflow:hidden;">
            <tr>
              <td style="height:6px;background-color:#ff4fb7;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:32px 32px 12px;">
                <p style="margin:0;color:#ffc2e4;font-size:12px;font-weight:bold;letter-spacing:3px;">FRANZ GARCIA · PORTFOLIO</p>
                <h1 style="margin:14px 0 8px;color:#ffffff;font-size:28px;line-height:1.25;">New contact message</h1>
                <p style="margin:0;color:#eadcf3;font-size:15px;line-height:1.6;">Someone sent a message through your website contact form.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:separate;border-spacing:0;background-color:#0f1c2d;border:1px solid #3b2b4a;border-radius:12px;">
                  <tr>
                    <td style="padding:20px 22px 10px;color:#ff9bd1;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">From</td>
                  </tr>
                  <tr>
                    <td style="padding:0 22px 18px;color:#ffffff;font-size:17px;font-weight:bold;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:0 22px 8px;color:#ff9bd1;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Email</td>
                  </tr>
                  <tr>
                    <td style="padding:0 22px 20px;font-size:15px;">
                      <a href="mailto:${safeEmail}" style="color:#ff8ccc;text-decoration:underline;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:18px 22px 8px;border-top:1px solid #3b2b4a;color:#ff9bd1;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Message</td>
                  </tr>
                  <tr>
                    <td style="padding:0 22px 22px;color:#f4edf8;font-size:15px;line-height:1.7;word-break:break-word;">${safeMessage}</td>
                  </tr>
                </table>
                <p style="margin:20px 0 0;color:#d7c4e3;font-size:12px;line-height:1.5;">Sent from the contact form on your portfolio website.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    });

    if (error) {
        console.error(error);
        return redirect("/error", 303);
    }

    return redirect("/thanks", 303);
}