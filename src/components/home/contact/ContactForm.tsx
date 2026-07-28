"use client";

import React, { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

// CONFIGURAÇÃO DO TENANT - Altere esta constante para novos clientes (ex: "remac", "melodymasters")
// As credenciais de conexão do Firebase também devem ser ajustadas em src/lib/firebase.ts para cada novo cliente
const CONFIG_TENANT_ID = "firestack";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | null>(null);

  const formatPhoneMask = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);

    if (digits.length === 0) return "";
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhoneMask(e.target.value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);
    setStatusType(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    // 1. Validação de Nome
    if (trimmedName.length < 2) {
      setStatusType("error");
      setStatusMessage("Informe um nome com pelo menos 2 caracteres.");
      setIsSubmitting(false);
      return;
    }

    // 2. Validação de E-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatusType("error");
      setStatusMessage("Por favor, insira um e-mail válido.");
      setIsSubmitting(false);
      return;
    }

    // 3. Validação do Telefone (Garantir que contenha apenas números extraídos da máscara, e tamanho mínimo de 10 ou 11 dígitos)
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      setStatusType("error");
      setStatusMessage("Por favor, insira um número de telefone/WhatsApp válido com DDD.");
      setIsSubmitting(false);
      return;
    }

    // 4. Estrutura do Objeto de Dados (Molde de Leads)
    const leadData = {
      tenant_id: CONFIG_TENANT_ID,
      name: trimmedName,
      phone: phoneDigits, // Apenas números, garantido pela regex de limpeza
      email: trimmedEmail,
      source: "site_inbound",
      status: "novo",
      created_at: new Date().toISOString()
    };

    try {
      // 5. Integração com Firestore (Coleção Raiz "leads")
      const leadsCollection = collection(db, "leads");
      await addDoc(leadsCollection, leadData);

      // Sucesso no Envio
      setStatusType("success");
      setStatusMessage("Contato enviado com sucesso!");
      
      // Limpeza de todos os campos
      setName("");
      setEmail("");
      setPhone("");
    } catch (error) {
      // Captura de falhas e reativação do formulário
      console.error("Erro ao enviar lead para o Firestore:", error);
      setStatusType("error");
      setStatusMessage("Erro de conexão ou falha ao enviar dados. Por favor, tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id="formCapturaMestre"
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto w-full flex flex-col items-center"
    >
      <div className="grid grid-cols-1 gap-4 w-full max-w-xl">
        <input
          id="lead_nome"
          className="input bg-background border border-border rounded-md p-3 w-full"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          minLength={2}
          required
        />
        <input
          id="lead_email"
          type="email"
          className="input bg-background border border-border rounded-md p-3 w-full"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          id="lead_whatsapp"
          type="tel"
          className="input bg-background border border-border rounded-md p-3 w-full"
          placeholder="Telefone"
          value={phone}
          onChange={handlePhoneChange}
          required
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-3 w-full max-w-xl">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-primary text-white px-6 py-2 text-sm hover:bg-primary/90 w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Enviando..." : "Enviar contato"}
        </button>
        {statusMessage && (
          <span
            className={`text-sm text-center font-medium ${
              statusType === "success" ? "text-green-500" : "text-red-500"
            }`}
          >
            {statusMessage}
          </span>
        )}
        <span className="text-sm text-muted-foreground text-center">
          Seus dados serão enviados com segurança para nossa central de leads.
        </span>
      </div>
    </form>
  );
}

