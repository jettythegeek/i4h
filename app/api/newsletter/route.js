const mailchimpAction =
  "https://christshandscentre.us18.list-manage.com/subscribe/post-json?u=4e94255d48ee02dcf4790666e&id=3d9107742a&c=newsletterCallback";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, maxLength) {
  return String(value || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLength);
}

function jsonError(error, status) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

function mailchimpMessage(message) {
  return String(message || "").replace(/<[^>]*>/g, "").replace(/^\d+\s*-\s*/, "").trim();
}

export async function POST(request) {
  let payload;
  try { payload = await request.json(); } catch { return jsonError("Invalid request.", 400); }
  if (clean(payload.website, 200)) return jsonError("Invalid request.", 400);

  const email = clean(payload.email, 254).toLowerCase();
  if (!emailPattern.test(email)) return jsonError("Please enter a valid email address.", 400);

  const url = new URL(mailchimpAction);
  url.searchParams.set("EMAIL", email);
  url.searchParams.set("b_4e94255d48ee02dcf4790666e_3d9107742a", "");

  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Mailchimp returned ${response.status}.`);
    const text = await response.text();
    const match = text.match(/^newsletterCallback\((.*)\)\s*;?$/s);
    if (!match) throw new Error("Mailchimp returned an unexpected response.");

    const result = JSON.parse(match[1]);
    if (result.result !== "success") {
      const message = mailchimpMessage(result.msg);
      if (/already subscribed/i.test(message)) {
        return Response.json({ ok: true, message: "You’re already subscribed — thank you!" }, { headers: { "Cache-Control": "no-store" } });
      }
      return jsonError(message || "We couldn’t complete your signup.", 400);
    }
    return Response.json({ ok: true, message: "Thank you! Please check your inbox to confirm your subscription." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to subscribe newsletter address.", error);
    return jsonError("Newsletter signup is temporarily unavailable. Please try again.", 503);
  }
}
