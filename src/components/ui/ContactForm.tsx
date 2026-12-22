"use client";
import Link from "next/link";
import type { InvitationPackageId } from "@/lib/invitations";
import { whatsappUrl } from "@/lib/contact";
import { useContactForm } from "@/components/contact/useContactForm";
export default function ContactForm({ invitationPackage, defaultService = "" }: { invitationPackage?: InvitationPackageId; defaultService?: string }) {
  const { status, errorMessage, errorCode, form, set, submit, website, reset, selectedInvitation } =
    useContactForm(invitationPackage, defaultService);
  const whatsapp = whatsappUrl(selectedInvitation ? `Olá, NexoVibe. Tenho interesse no pacote ${selectedInvitation.name}. Gostaria de confirmar as entregas, o prazo e o preço negociável.` : undefined);
  return (
    <div className="contact-form-panel">
      {status === "success" ? (
        <div className="form-success" role="status">
          <span aria-hidden="true">✓</span>
          <h3>Mensagem enviada.</h3>
          <p>
            Mensagem recebida. Respondemos em 1 dia útil, por email. Se for urgente, escreva-nos no WhatsApp.
          </p>
          <button
            className="button button-secondary"
            onClick={reset}
          >
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <form
          onSubmit={submit}
          aria-label="Formulário de contacto"
          aria-busy={status === "loading"}
        >
          <div className="contact-trap" aria-hidden="true">
            <label htmlFor="contact-website">Deixe este campo vazio</label>
            <input ref={website} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="form-row">
            <label htmlFor="contact-name">
              O seu nome
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                value={form.name}
                onChange={set("name")}
                placeholder="Como se chama?"
              />
            </label>
            <label htmlFor="contact-email">
              Email
              <input
                id="contact-email"
                name="email"
                autoComplete="email"
                type="email"
                required
                maxLength={254}
                value={form.email}
                onChange={set("email")}
                placeholder="nome@organizacao.com"
              />
            </label>
          </div>
          {!selectedInvitation && <label htmlFor="contact-service">
            Serviço pretendido <span className="optional">(opcional)</span>
            <select
              id="contact-service"
              name="service"
              value={form.service}
              onChange={set("service")}
            >
              <option value="">Seleccione um serviço</option>
              <option>Revisão gratuita de questionário</option>
              <option>Piloto de preço fechado</option>
              <option value="Recolha de dados de campo">Recolha de dados de campo</option>
              <option value="Mapas & análise territorial">Mapas & análise territorial</option>
              <option value="Dashboards & relatórios de monitoria">Dashboards & relatórios de monitoria</option>
              <option>Ciclo completo: recolha, mapas e monitoria</option>
              <option>Outro desafio</option>
            </select>
          </label>}
          <details className="nv-options" open={selectedInvitation ? true : undefined}>
            <summary>Detalhes adicionais</summary>
          <div className="form-row">
            <label htmlFor="contact-system">{selectedInvitation ? "Tipo de evento e número de convidados" : "Projecto ou sistema"} <span className="optional">(opcional)</span><input id="contact-system" name="system" maxLength={300} value={form.system} onChange={set("system")} placeholder={selectedInvitation ? "Ex.: casamento, 150 convidados" : "Ex.: estudo de base, mapa de cobertura ou dashboard"} /></label>
            <label htmlFor="contact-deadline">{selectedInvitation ? "Data do evento e entrega pretendida" : "Prazo pretendido"} <span className="optional">(opcional)</span><input id="contact-deadline" name="deadline" maxLength={100} value={form.deadline} onChange={set("deadline")} placeholder={selectedInvitation ? "Ex.: evento em Fevereiro, entrega em Janeiro" : "Ex.: antes do lançamento em Novembro"} /></label>
          </div>
          </details>
          <label htmlFor="contact-message">
            {selectedInvitation ? "Conta-nos a tua ideia" : "Como podemos ajudar?"}
            <textarea
              id="contact-message"
              name="message"
              required
              maxLength={4000}
              rows={4}
              value={form.message}
              onChange={set("message")}
              placeholder={selectedInvitation ? "Cores, estilo, textos e links de referências visuais. Não inclua a lista de convidados nesta fase." : "Descreva o contexto e os seus objectivos. Não inclua palavras-passe, chaves de acesso ou dados pessoais de terceiros."}
            />
          </label>
          {status === "error" && (
            <p className="form-error" role="alert">
              {errorMessage || "Não foi possível enviar."}{" "}
              <a href="mailto:nexovibecontact@gmail.com">
                Contactar a NexoVibe por email
              </a>
              {" · "}<a href={whatsapp} target="_blank" rel="noopener noreferrer">Continuar pelo WhatsApp</a>
              {errorCode && <span className="block mt-2">Referência: {errorCode}</span>}
            </p>
          )}
          <button
            className="button button-primary form-submit"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? "A enviar…" : "Solicitar proposta"}
            <span aria-hidden="true">↗</span>
          </button>
          {!selectedInvitation && <p className="form-note form-promise">Resposta em 1 dia útil · Sem compromisso</p>}
          <p className="form-note">
            Os seus dados serão utilizados para responder ao contacto e preparar a proposta. <Link href="/privacidade">Política de privacidade</Link>.
          </p>
          <p className="form-note">Prefere conversar primeiro? <a href={whatsapp} target="_blank" rel="noopener noreferrer">Abrir WhatsApp ↗</a></p>
        </form>
      )}
    </div>
  );
}
