"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { getInvitationPackage, type InvitationPackageId } from "@/lib/invitations";
type Status = "idle" | "loading" | "success" | "error";
export function useContactForm(invitationPackage: InvitationPackageId | undefined, defaultService: string) {
  const selectedInvitation = invitationPackage ? getInvitationPackage(invitationPackage) : undefined;
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: defaultService,
    message: "",
    system: "",
    deadline: "",
  });
  useEffect(() => {
    if (defaultService || invitationPackage) return;
    const offers = document.querySelectorAll<HTMLAnchorElement>("#comecar a[data-offer]");
    function chooseOffer(event: MouseEvent) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const offer = (event.currentTarget as HTMLAnchorElement).dataset.offer;
      const service = offer === "review" ? "Revisão gratuita de questionário" : "Piloto de preço fechado";
      setForm(previous => ({ ...previous, service }));
    }
    offers.forEach(link => link.addEventListener("click", chooseOffer));
    return () => offers.forEach(link => link.removeEventListener("click", chooseOffer));
  }, [defaultService, invitationPackage]);
  const pending = useRef(false);
  const website = useRef<HTMLInputElement>(null);
  const set =
    (key: keyof typeof form) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((f) => ({ ...f, [key]: event.target.value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending.current) return;
    setErrorMessage("");
    setErrorCode("");
    if (!form.name.trim() || !form.message.trim()) {
      setErrorMessage("Preencha o nome e a mensagem antes de enviar.");
      setStatus("error");
      return;
    }
    pending.current = true;
    setStatus("loading");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website: website.current?.value || "", name: form.name, email: form.email, service: selectedInvitation ? `Convites — ${selectedInvitation.name}` : form.service, ...(selectedInvitation ? { invitationPackage: selectedInvitation.id } : {}), message: `${selectedInvitation ? "Tipo de evento / convidados" : "Projecto"}: ${form.system.trim() || "Não especificado"}\n${selectedInvitation ? "Data do evento / entrega" : "Prazo pretendido"}: ${form.deadline.trim() || "A definir"}\n\n${form.message.trim()}` }),
        signal: controller.signal,
      });
      const result = await res.json().catch(() => null);
      if (res.ok && result?.ok === true) {
        setStatus("success");
        try {
          trackEvent("generate_lead", { form: "contacto", service: selectedInvitation ? "convites" : form.service || "geral" });
        } catch { /* Measurement must never prevent navigation. */ }
        router.push("/obrigado");
      } else {
        setErrorMessage(res.status === 429 ? "Recebemos vários pedidos desta ligação. Aguarde um minuto antes de tentar novamente." : contactError(result?.code) ?? "Não foi possível confirmar o envio. Tente novamente mais tarde.");
        setErrorCode(typeof result?.code === "string" && /^EMAIL_[A-Z_]+$/.test(result.code) ? result.code : `HTTP_${res.status}`);
        setStatus("error");
      }
    } catch {
      setErrorMessage("Não foi possível confirmar o envio. Verifique a ligação e a recepção antes de tentar novamente.");
      setErrorCode("EMAIL_CONNECTION");
      setStatus("error");
    } finally {
      clearTimeout(timeout);
      pending.current = false;
    }
  };
  function reset() {
    setForm({ name: "", email: "", service: defaultService, message: "", system: "", deadline: "" });
    setStatus("idle");
  }
  return { status, errorMessage, errorCode, form, set, submit, website, reset, selectedInvitation };
}

function contactError(code: unknown) {
  switch (code) {
    case "INVALID_FIELDS": return "Verifique os campos do formulário.";
    case "INVALID_PACKAGE": return "Seleccione um pacote válido.";
    case "INPUT_403": return "Abra o formulário no site da NexoVibe.";
    case "INPUT_413": return "A mensagem é demasiado longa.";
    case "INPUT_415": return "Formato de pedido inválido.";
    case "INPUT_400": return "Pedido inválido. Reveja os dados.";
    case "EMAIL_TIMEOUT": return "Verifique a recepção antes de tentar novamente.";
    case "EMAIL_UNCONFIRMED": return "Verifique a recepção antes de tentar novamente.";
  }
}
