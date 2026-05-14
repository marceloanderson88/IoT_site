import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">prova social</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            O que dizem sobre a formação
          </h2>
          <p className="mt-5 text-slate-400">
            Depoimentos de placeholder — substitua pelos reais antes de publicar.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="card-glass relative flex flex-col"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="absolute right-6 top-6 h-8 w-8 text-electric-500/20"
                aria-hidden="true"
              >
                <path
                  d="M9.6 7.2H5.4c-.66 0-1.2.54-1.2 1.2v4.2c0 .66.54 1.2 1.2 1.2h2.4v.6c0 1.65-1.35 3-3 3H4.2v2.4h.6c2.97 0 5.4-2.43 5.4-5.4V8.4c0-.66-.54-1.2-.6-1.2Zm10.8 0h-4.2c-.66 0-1.2.54-1.2 1.2v4.2c0 .66.54 1.2 1.2 1.2h2.4v.6c0 1.65-1.35 3-3 3H15v2.4h.6c2.97 0 5.4-2.43 5.4-5.4V8.4c0-.66-.54-1.2-.6-1.2Z"
                  fill="currentColor"
                />
              </svg>

              <blockquote className="flex-1 text-base leading-relaxed text-slate-200">
                {t.content}
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-electric-500 to-electric-700 font-display text-sm font-semibold text-white">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
