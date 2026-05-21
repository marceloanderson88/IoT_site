import { siteConfig } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-ink-950">
      <div className="container-custom py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-electric-500 to-electric-700">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white" aria-hidden="true">
                  <path
                    d="M4 12h3l2-6 4 12 2-6h5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <div className="font-display text-base font-semibold text-white">
                  {siteConfig.courseName}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric-400">
                  curso online
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              Curso online de eletrônica prática, soldagem, microcontroladores e IoT —
              do circuito básico ao primeiro projeto conectado.
            </p>
          </div>

          {/* Nav */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-electric-400">
              navegação
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li><a href="#sobre" className="hover:text-white">O curso</a></li>
              <li><a href="#aprender" className="hover:text-white">O que vai aprender</a></li>
              <li><a href="#conteudo" className="hover:text-white">Conteúdo programático</a></li>
              <li><a href="#para-quem" className="hover:text-white">Para quem é</a></li>
              <li><a href="#oferta" className="hover:text-white">Investimento</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* Contact / Legal */}
          <div className="lg:col-span-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-electric-400">
              contato e suporte
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>
                <a href={siteConfig.whatsappUrl} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                  Falar no WhatsApp
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  Tirar uma dúvida
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Política de privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Termos de uso
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>© {year} {siteConfig.courseName}. Todos os direitos reservados.</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em]">
            built with care · v1.0
          </div>
        </div>
      </div>
    </footer>
  );
}
