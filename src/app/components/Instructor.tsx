import { siteConfig } from "../data/site";

export default function Instructor() {
  const inst = siteConfig.instructor;

  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-12 lg:items-center">
          {/* Photo placeholder */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-electric-600/30 to-signal-500/20 blur-xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900">
                {/* Decorative grid */}
                <div className="absolute inset-0 grid-bg opacity-50" />
                {/* Initials placeholder */}
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-2xl">
                      <span className="font-display text-5xl font-semibold">
                        {inst.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    </div>
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      adicione sua foto aqui
                    </p>
                  </div>
                </div>
                {/* Corner badges */}
                <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-ink-950/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-electric-400 backdrop-blur">
                  instrutor
                </div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7">
            <span className="eyebrow">quem será seu instrutor</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {inst.name}
            </h2>
            <p className="mt-2 font-mono text-sm uppercase tracking-widest text-electric-400">
              {inst.title}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">{inst.bio}</p>

            <ul className="mt-8 space-y-2.5">
              {inst.credentials.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-signal-500/15 text-signal-400">
                    <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3" aria-hidden="true">
                      <path
                        d="m2 6 3 3 5-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
