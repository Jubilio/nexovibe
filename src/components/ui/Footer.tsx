import { Envelope, GithubLogo, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { whatsappUrl } from "@/lib/contact";
import ConsentSettingsButton from "./ConsentSettingsButton";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link href="/" className="wordmark">
            NexoVibe<span className="wordmark-dot">.</span>
          </Link>
          <p>Dados de campo, mapas e monitoria.</p>
          <nav className="footer-contacts" aria-label="Contactos e GitHub">
            <a href="https://github.com/Jubilio" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
              <GithubLogo size={20} weight="light" aria-hidden="true" />
            </a>
            <a href="mailto:nexovibecontact@gmail.com" aria-label="Enviar email" title="Enviar email">
              <Envelope size={20} weight="light" aria-hidden="true" />
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Contacto por WhatsApp" title="Contacto por WhatsApp">
              <WhatsappLogo size={20} weight="light" aria-hidden="true" />
            </a>
          </nav>
        </div>
        <nav className="footer-links" aria-label="Navegação no rodapé">
          <div>
            <Link href="/sobre">Sobre a marca</Link>
            <Link href="/formacao">Formação e recursos</Link>
            <Link href="/convites">Convites para eventos</Link>
          </div>
          <div>
            <Link href="/privacidade">Privacidade</Link>
            <ConsentSettingsButton />
          </div>
        </nav>
        <span className="copyright">
          © {new Date().getFullYear()} NexoVibe · Moçambique
        </span>
      </div>
    </footer>
  );
}
