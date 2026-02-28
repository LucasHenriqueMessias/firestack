"use client";

import React, { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parts = [
      `Nome: ${name}`,
      company ? `Empresa: ${company}` : "",
      message ? `Mensagem: ${message}` : "",
    ].filter(Boolean);

    const text = `Olá! Tenho interesse e deixei meus dados:\n${parts.join("\n")}`;
    const encoded = encodeURIComponent(text);
    const url = `https://wa.me/5515991615085?text=${encoded}`;

    // Open WhatsApp in a new tab/window
    window.open(url, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto w-full flex flex-col items-center">
      <div className="grid grid-cols-1 gap-4 w-full max-w-xl">
        <input
          className="input bg-background border border-border rounded-md p-3 w-full"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="input bg-background border border-border rounded-md p-3 w-full"
          placeholder="Empresa (opcional)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div className="mt-4 w-full max-w-xl">
        <textarea
          className="w-full min-h-[140px] p-3 border border-border rounded-md bg-background"
          placeholder="Mensagem (como podemos ajudar?)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-3 w-full max-w-xl">
        <button
          type="submit"
          className="rounded-md bg-primary text-white px-6 py-2 text-sm hover:bg-primary/90 w-full"
        >
          Enviar pelo WhatsApp
        </button>
        <span className="text-sm text-muted-foreground text-center">Ao enviar, o WhatsApp será aberto com a mensagem pronta.</span>
      </div>
    </form>
  );
}
