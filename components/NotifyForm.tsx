"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { useReveal } from "./Reveal";

type Status = "idle" | "sending" | "ok" | "error";

const MESSAGES = {
  invalid_email: "Cette adresse semble incomplète.",
  not_configured: "Les inscriptions ouvrent très bientôt.",
  sending: "Envoi de la dépêche…",
  ok: "Reçu. Vous recevrez la dépêche le jour même.",
  default: "Échec de l’envoi, réessayez.",
} as const;

type MessageKey = keyof typeof MESSAGES;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Message correspondant à un code d’erreur de l’API (message par défaut si le code est inconnu). */
function messageFor(code: unknown): string {
  return typeof code === "string" && code in MESSAGES
    ? MESSAGES[code as MessageKey]
    : MESSAGES.default;
}

export default function NotifyForm() {
  const [ref, shown] = useReveal<HTMLFormElement>();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  function show(next: Status, text: string) {
    setStatus(next);
    setMessage(text);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "");

    if (!EMAIL.test(email)) {
      show("error", MESSAGES.invalid_email);
      return;
    }

    show("sending", MESSAGES.sending);
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const json: { error?: unknown } = await res.json().catch(() => ({}));

      if (res.ok) {
        show("ok", MESSAGES.ok);
        form.reset();
      } else {
        show("error", messageFor(json.error));
      }
    } catch {
      show("error", MESSAGES.default);
    }
  }

  return (
    <form
      ref={ref}
      className={`card order reveal${shown ? " in" : ""}`}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="no">Avis au public</div>
      <h4>Ordre de liaison</h4>
      <div className="dl">
        <span>Paris, mai 1871</span>
        <span>{site.author}</span>
      </div>
      <p>
        La suite des opérations reste secrète. Laissez votre adresse : une seule
        dépêche, le jour où tout sera dévoilé.
      </p>

      <label htmlFor="email">Adresse e-mail</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="vous@exemple.fr"
        autoComplete="email"
        required
        aria-invalid={status === "error" && message === MESSAGES.invalid_email}
        aria-describedby="notify-msg"
      />

      {/* Piège à robots : champ invisible pour les humains */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hp"
      />

      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi…" : "Recevoir la dépêche"}
      </button>

      <div id="notify-msg" className="msg" role="status" aria-live="polite">
        {message}
      </div>

      <div className="soc">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <a href={site.youtubeChannel} target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
        <a href={site.bandcamp} target="_blank" rel="noopener noreferrer">
          Bandcamp
        </a>
        <a href={site.linktree} target="_blank" rel="noopener noreferrer">
          Tous les liens
        </a>
      </div>
    </form>
  );
}
