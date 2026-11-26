import { NextResponse } from "next/server";

/**
 * Inscription « Être prévenu ».
 * Transmet l’adresse au service défini par NOTIFY_ENDPOINT (par ex. un formulaire Formspree :
 * https://formspree.io/f/xxxxxx). L’adresse du service reste côté serveur.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const { email, website } = (body ?? {}) as { email?: unknown; website?: unknown };

  // Champ piège rempli : on répond « ok » sans rien transmettre.
  if (typeof website === "string" && website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (typeof email !== "string" || email.length > 254 || !EMAIL.test(email.trim())) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const endpoint = process.env.NOTIFY_ENDPOINT;
  if (!endpoint) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: email.trim(), source: "1871-teaser" }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
