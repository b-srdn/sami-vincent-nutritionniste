"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nom = String(data.get("nom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const telephone = String(data.get("telephone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const sujet = `Prise de contact — ${nom}`;
    const corps = [
      message,
      "",
      `Nom : ${nom}`,
      email ? `Email : ${email}` : "",
      telephone ? `Téléphone : ${telephone}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:contact@example.com?subject=${encodeURIComponent(
      sujet
    )}&body=${encodeURIComponent(corps)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className="mb-1.5 block text-sm font-semibold">
            Nom
          </label>
          <input id="nom" name="nom" required autoComplete="name" placeholder="Votre nom" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="votre@email.fr"
          />
        </div>
      </div>
      <div>
        <label htmlFor="telephone" className="mb-1.5 block text-sm font-semibold">
          Téléphone <span className="font-normal text-pine-soft">(facultatif)</span>
        </label>
        <input
          id="telephone"
          name="telephone"
          type="tel"
          autoComplete="tel"
          placeholder="06 …"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Votre objectif, vos questions…"
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary">
          Envoyer
        </button>
        {sent && (
          <p className="text-sm font-semibold text-leaf-deep" role="status">
            Merci pour votre envoi ! Votre messagerie vient de s'ouvrir.
          </p>
        )}
      </div>
      <p className="text-xs text-pine-soft">
        Le bouton « Envoyer » ouvre votre messagerie avec le message pré-rempli, adressé à
        contact@example.com.
      </p>
    </form>
  );
}
