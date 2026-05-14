const included = [
  "Videoaulas gravadas",
  "Apostilas em PDF",
  "Atividades práticas",
  "Exemplos de circuitos",
  "Códigos-fonte dos projetos",
  "Lista de componentes recomendados",
  "Projeto final guiado",
  "Certificado de conclusão",
];

const kit = [
  "Protoboard",
  "Jumpers",
  "Resistores",
  "LEDs",
  "Botões",
  "Potenciômetro",
  "Sensor temperatura/umidade",
  "Sensor de luminosidade",
  "Buzzer",
  "Relé",
  "Arduino ou ESP32",
  "Cabo USB",
  "Ferro de solda",
  "Estanho",
  "Suporte para ferro",
  "Sugador/malha dessoldadora",
  "Multímetro",
];

export default function Materials() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Included */}
          <div>
            <span className="eyebrow">o que está incluso</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Tudo o que você recebe na matrícula
            </h2>
            <p className="mt-5 text-slate-300">
              Acesso completo ao conteúdo digital do curso, com material de apoio para
              consulta e revisão sempre que precisar.
            </p>
            <ul className="mt-8 space-y-3">
              {included.map((it) => (
                <li
                  key={it}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
                >
                  <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg bg-electric-500/10 text-electric-400 ring-1 ring-electric-500/20">
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                      <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-sm text-slate-200 sm:text-base">{it}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended kit */}
          <div>
            <span className="eyebrow" style={{ color: "#F59E0B", borderColor: "rgba(245,158,11,0.3)", background: "rgba(245,158,11,0.1)" }}>
              materiais recomendados
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Kit sugerido para acompanhar as práticas
            </h2>
            <div className="mt-5 rounded-xl border border-amber-accent/20 bg-amber-accent/5 p-5">
              <p className="flex items-start gap-3 text-sm text-slate-300">
                <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-accent" aria-hidden="true">
                  <path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>
                  <strong className="text-white">Atenção:</strong> o curso inclui aulas,
                  apostilas e materiais digitais. Componentes físicos e ferramentas{" "}
                  <strong className="text-white">não estão inclusos</strong> na matrícula
                  e devem ser adquiridos separadamente.
                </span>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {kit.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-electric-500/30 hover:bg-electric-500/5"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
