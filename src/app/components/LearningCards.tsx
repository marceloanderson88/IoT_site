interface IconProps {
  className?: string;
}

const Resistor = ({ className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M2 12h4l2-4 2 8 2-8 2 8 2-4h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Component = ({ className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="9" width="18" height="6" rx="1" stroke="currentColor" strokeWidth="2" />
    <path d="M3 12H1m22 0h-2M8 9V7m0 10v-2m8-6V7m0 10v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const Solder = ({ className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="m20 4-6 6m-9 9 4-1 9-9-3-3-9 9-1 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 21h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const Circuit = ({ className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12h4m6 0h4M9 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM12 5v4m0 6v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const Chip = ({ className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="6" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="2" />
    <path d="M9 6V3m6 3V3M9 21v-3m6 3v-3M3 9h3m-3 6h3m12-6h3m-3 6h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <rect x="9" y="9" width="6" height="6" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
const Wifi = ({ className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const cards = [
  {
    icon: Resistor,
    title: "Eletrônica Básica",
    desc: "Tensão, corrente, resistência, potência, polaridade, continuidade, leitura de circuitos e uso seguro de componentes.",
  },
  {
    icon: Component,
    title: "Componentes Eletrônicos",
    desc: "Resistores, LEDs, capacitores, diodos, transistores, sensores, relés, jumpers, protoboards e placas de desenvolvimento.",
  },
  {
    icon: Solder,
    title: "Soldagem de Componentes",
    desc: "Técnicas de soldagem, uso correto do ferro, estanho, fluxo, segurança, soldagem em placas e boas práticas.",
  },
  {
    icon: Circuit,
    title: "Montagem de Circuitos",
    desc: "Como montar em protoboard, testar conexões, identificar erros comuns e organizar projetos de forma limpa.",
  },
  {
    icon: Chip,
    title: "Microcontroladores",
    desc: "Arduino e ESP32 para controlar LEDs, ler sensores, acionar dispositivos e criar sistemas embarcados.",
  },
  {
    icon: Wifi,
    title: "IoT e Projetos Conectados",
    desc: "Internet das Coisas na prática: conecte sensores e microcontroladores e monitore tudo remotamente.",
  },
];

export default function LearningCards() {
  return (
    <section id="aprender" className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">o que você vai aprender</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Seis frentes práticas, uma trilha completa
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            Construa fluência em eletrônica do entendimento dos componentes ao seu
            primeiro projeto IoT funcional.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, idx) => (
            <article
              key={c.title}
              className="card-glass group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative">
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-electric-500/20 to-electric-700/10 text-electric-400 ring-1 ring-electric-500/20">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    {String(idx + 1).padStart(2, "0")} / 06
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {c.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
