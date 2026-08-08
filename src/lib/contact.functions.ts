import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().trim().min(1, "Name is required").max(100),
  workEmail: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(150).optional().default(""),
  website: z.string().trim().max(255).optional().default(""),
  service: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(1, "Message is required").max(4000),
});

export type ContactInput = z.infer<typeof schema>;

const escapeHtml = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const sendContactEmail = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) {
      throw new Error("Email service is not configured.");
    }

    const rows: [string, string][] = [
      ["Full Name", data.fullName],
      ["Work Email", data.workEmail],
      ["Phone", data.phone || "—"],
      ["Company", data.company || "—"],
      ["Website", data.website || "—"],
      ["Service Interested In", data.service || "—"],
      ["Message", data.message],
    ];

    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
      <h2 style="margin:0 0 16px">New enquiry from motsb2b.com</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="font-weight:700;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(v).replace(/\n/g, "<br/>")}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "MOTSB2B Website <hello@motm.tech>",
        to: ["hello@motm.tech"],
        reply_to: data.workEmail,
        subject: `New B2B enquiry — ${data.fullName}${data.company ? ` (${data.company})` : ""}`,
        html,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error(`Resend request failed [${response.status}]: ${body}`);
      throw new Error("We couldn't send your message right now. Please email hello@motm.tech.");
    }

    return { ok: true as const };
  });
