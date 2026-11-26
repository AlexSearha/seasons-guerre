"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { useReveal } from "./Reveal";

type Status = "idle" | "sending" | "ok" | "error";

const MESSAGES: Record<string, string> = {
  invalid_email: "Cette adresse semble incomplète.",
  not_configured: "Les inscriptions ouvrent très bientôt.",
  default: "Échec de l’envoi, réessayez.",
};

export default function NotifyForm() {
  const [ref, shown] = useReveal<HTMLFormElement>();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage(MESSAGES.invalid_email);
      return;
    }
    setStatus("sending");
    setMessage("Envoi de la dépêche…");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: data.get("website") ?? "" }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setStatus("ok");
        setMessage("Reçu. Vous recevrez la dépêche le jour même.");
        form.reset();
      } else {
        setStatus("error");
        setMessage(MESSAGES[json.error ?? "default"] ?? MESSAGES.default);
      }
    } catch {
      setStatus("error");
      setMessage(MESSAGES.default);
    }
  }

  return (
    <form ref={ref} className={`card order reveal${shown ? " in" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="no">Ordre n° 3</div>
      <h4>Ordre de liaison</h4>
      <div className="dl">
        <span>Paris, mai 1871</span>
        <span>{site.author}</span>
      </div>
      <p>La suite des opérations reste secrète. Laissez votre adresse : une seule dépêche, le jour où tout sera dévoilé.</p>
      <label htmlFor="email">Adresse e-mail</label>
      <input id="email" name="email" type="email" placeholder="vous@exemple.fr" autoComplete="email" required />
      {/* Piège à robots : champ invisible pour les humains */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button type="submit" disabled={status === "sending"}>
        Recevoir la dépêche
      </button>
      <div className="msg" role="status" aria-live="polite">
        {message}
      </div>
      <div className="soc">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={site.youtubeChannel} target="_blank" rel="noopener noreferrer">YouTube</a>
        <a href={site.linktree} target="_blank" rel="noopener noreferrer">Tous les liens</a>
      </div>
    </form>
  );
}
