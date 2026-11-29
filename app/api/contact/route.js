import { appendFile } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";

const enquiryTypes = new Set([
  "General enquiry",
  "Partnership or sponsorship",
  "Donations and giving",
  "Media enquiry",
  "Volunteering",
  "Something else",
]);

function clean(value, maxLength) {
  return String(value || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLength);
}

function jsonError(error, status) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

async function appendToBlob(entry, token) {
  const pathname = "contact-enquiries.txt";
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const current = await get(pathname, { access: "private", useCache: false, token });
      const existing = current?.stream ? await new Response(current.stream).text() : "";
      await put(pathname, `${existing}${existing ? "\n" : ""}${entry}\n`, {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: Boolean(current),
        ...(current?.blob.etag ? { ifMatch: current.blob.etag } : {}),
        contentType: "text/plain; charset=utf-8",
        token,
      });
      return;
    } catch (error) {
      if (attempt === 2) throw error;
    }
  }
}

async function saveEnquiry(entry) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (token) return appendToBlob(entry, token);
  if (process.env.NODE_ENV === "production") throw new Error("Contact storage is not configured.");
  return appendFile(path.join(process.cwd(), "data", "contact-enquiries.txt"), `${entry}\n`, "utf8");
}

async function sendNotification({ name, email, organization, enquiryType, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const recipients = (process.env.CONTACT_TO_EMAIL || "")
    .split(",")
    .map((recipient) => recipient.trim())
    .filter(Boolean);

  if (!apiKey || !from || recipients.length === 0) {
    throw new Error("Contact email delivery is not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: recipients,
      reply_to: email,
      subject: `Website enquiry: ${enquiryType}`,
      text: `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || "Not provided"}\nEnquiry type: ${enquiryType}\n\n${message}`,
    }),
    cache: "no-store",
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Email notification failed with ${response.status}: ${details.slice(0, 500)}`);
  }
}

export async function POST(request) {
  let payload;
  try { payload = await request.json(); } catch { return jsonError("Invalid request.", 400); }
  if (clean(payload.website, 200)) return jsonError("Invalid request.", 400);

  const name = clean(payload.name, 100);
  const email = clean(payload.email, 254).toLowerCase();
  const organization = clean(payload.organization, 160);
  const enquiryType = clean(payload.enquiryType, 80);
  const message = clean(payload.message, 5000);
  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10 || !enquiryTypes.has(enquiryType)) {
    return jsonError("Please complete all required fields with valid information.", 400);
  }

  const submittedAt = new Date().toISOString();
  const entry = JSON.stringify({ submittedAt, name, email, organization, enquiryType, message });
  try {
    await sendNotification({ name, email, organization, enquiryType, message });
  } catch (error) {
    console.error("Unable to email contact enquiry.", error);
    return jsonError("We could not send your enquiry right now.", 503);
  }
  try {
    await saveEnquiry(entry);
  } catch (error) {
    console.error("Contact enquiry was emailed, but could not be saved to the enquiry log.", error);
  }
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
