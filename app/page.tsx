import Image from "next/image";

const services = [
  {
    title: "Product Discovery",
    copy: "Shape your concept, map dependencies, and define a confident MVP scope.",
    accent: "bg-indigo-50",
    icon: (
      <svg
        className="h-7 w-7 text-indigo-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M12 6.5c1.4 0 2.5-1.1 2.5-2.5S13.4 1.5 12 1.5 9.5 2.6 9.5 4 10.6 6.5 12 6.5z" />
        <path d="M5.5 21 9 9.5M18.5 21 15 9.5" />
        <path d="M9 9.5h6" />
      </svg>
    ),
  },
  {
    title: "Engineering Pods",
    copy: "Assemble a cross-functional squad to build web, mobile, or API layers.",
    accent: "bg-rose-50",
    icon: (
      <svg
        className="h-7 w-7 text-rose-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="8" cy="8" r="3" />
        <circle cx="16" cy="8" r="3" />
        <path d="M5 19a5 5 0 0 1 6-4.8A5 5 0 0 1 17 19" />
      </svg>
    ),
  },
  {
    title: "Cloud Foundations",
    copy: "Launch-ready infrastructure with observability, security, and deployment guides.",
    accent: "bg-cyan-50",
    icon: (
      <svg
        className="h-7 w-7 text-cyan-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M7 15h9.5a3.5 3.5 0 1 0-.4-6.9A5 5 0 0 0 6.5 7 4 4 0 0 0 7 15z" />
        <path d="M9 19h7" />
        <path d="M9 16.5h6" />
      </svg>
    ),
  },
];

const aboutPoints = [
  "Independent studio formed in 2025",
  "Focused on clarity, craftsmanship, and calm delivery",
  "Hands-on partners from idea to first release",
];

const steps = [
  {
    title: "Listen",
    detail: "A focused workshop to understand your users, goals, and constraints.",
    accent: "bg-sky-50",
    icon: (
      <svg
        className="h-7 w-7 text-sky-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M7 12c0-3.5 2.8-6.3 6.3-6.3S19.5 8.5 19.5 12" />
        <path d="M7 12c0 2.8 2.2 5 5 5" />
        <path d="M9.5 12c0-1.5 1.2-2.7 2.7-2.7" />
      </svg>
    ),
  },
  {
    title: "Frame",
    detail: "We turn insights into architecture notes, timelines, and team recommendations.",
    accent: "bg-amber-50",
    icon: (
      <svg
        className="h-7 w-7 text-amber-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <rect x="4.5" y="6.5" width="15" height="11" rx="2" />
        <path d="M8 9.5h8" />
        <path d="M8 12h5" />
        <path d="M8 14.5h3" />
      </svg>
    ),
  },
  {
    title: "Build",
    detail: "You get a blended Axominds squad that ships in focused, transparent sprints.",
    accent: "bg-emerald-50",
    icon: (
      <svg
        className="h-7 w-7 text-emerald-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M12 2.5c2 2.3 3 4.7 3 7.1 0 2.7-1.5 4.4-3 5.4-1.5-1-3-2.7-3-5.4 0-2.4 1-4.8 3-7.1z" />
        <path d="M9.5 16.5 8 21l4-1.5L16 21l-1.5-4.5" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <main className="flex flex-col">
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-white via-sky-50 to-white px-6 py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="fade-up text-sm uppercase tracking-[0.4em] text-sky-500" data-delay="0">
                Fresh perspective
              </p>
              <h1 className="fade-up text-4xl font-semibold leading-tight sm:text-5xl" data-delay="1">
                Axominds crafts modern IT systems for teams starting from zero
              </h1>
              <p className="fade-up text-lg text-zinc-600" data-delay="2">
                A new studio of engineers and designers helping founders and IT
                leaders turn ambitious ideas into calm, confident launches.
              </p>
              <div className="fade-up flex flex-col gap-4 text-base sm:flex-row" data-delay="3">
                <a
                  href="#about"
                  className="rounded-full bg-zinc-900 px-8 py-3 text-center font-semibold text-white transition hover:bg-zinc-800"
                >
                  Meet the studio
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-zinc-300 px-8 py-3 text-center font-semibold text-zinc-900 transition hover:border-zinc-900"
                >
                  Start a conversation
                </a>
              </div>
            </div>
            <div className="relative rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-2xl shadow-sky-100 backdrop-blur">
              <div className="soft-float relative h-64 w-full overflow-hidden rounded-3xl bg-gradient-to-br from-sky-200 via-sky-100 to-white">
                <Image
                  src="/logo.jpeg"
                  alt="Axominds banner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center opacity-90"
                />
              </div>
              <div className="mt-6 grid place-items-center">
                <div className="fade-up w-full max-w-xs rounded-2xl border border-zinc-100 bg-white/80 p-4 text-center" data-delay="0">
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Founded</p>
                  <p className="text-2xl font-semibold text-zinc-900">2025</p>
                  <p className="text-sm text-zinc-500">Built for modern launches</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="w-full bg-white px-6 py-20">
          <div className="mx-auto grid max-w-5xl gap-12 rounded-[32px] bg-white p-10 shadow-xl shadow-zinc-200/70 lg:grid-cols-2">
            <div className="space-y-4">
              <p className="fade-up text-xs uppercase tracking-[0.4em] text-zinc-500" data-delay="0">
                About us
              </p>
              <h2 className="fade-up text-3xl font-semibold" data-delay="1">
                We are new, but not inexperienced
              </h2>
              <p className="fade-up text-base text-zinc-600" data-delay="2">
                Axominds formed to give next-generation companies a calm, caring
                technical partner. We keep engagements lean, collaborative, and
                designed to uncover clarity before code.
              </p>
            </div>
            <div className="space-y-4">
              {aboutPoints.map((point, index) => (
                <div
                  key={point}
                  className="fade-up flex items-center gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-4"
                  data-delay={String(index % 3)}
                >
                  <span className="h-2 w-2 rounded-full bg-zinc-900" aria-hidden />
                  <p className="text-base text-zinc-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-zinc-50 px-6 py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-10">
            <div className="space-y-3 text-center">
              <p className="fade-up text-xs uppercase tracking-[0.4em] text-zinc-500" data-delay="0">
                Collaboration
              </p>
              <h2 className="fade-up text-3xl font-semibold" data-delay="1">
                How we move from idea to release
              </h2>
              <p className="fade-up mx-auto max-w-2xl text-base text-zinc-600" data-delay="2">
                Every engagement starts simple, three steps to align, frame, and ship.
                We stay transparent about progress the whole way.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="fade-up space-y-4 rounded-3xl border border-zinc-100 bg-white p-6 text-center shadow-lg shadow-zinc-200/60"
                >
                  <div className="flex justify-center">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${step.accent}`}>
                      {step.icon}
                    </div>
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
                    {step.title}
                  </p>
                  <p className="text-base text-zinc-600">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-white px-6 py-20">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="space-y-3 text-center">
              <p className="fade-up text-xs uppercase tracking-[0.4em] text-zinc-500" data-delay="0">
                What we do
              </p>
              <h2 className="fade-up text-3xl font-semibold" data-delay="1">
                Services shaped for first-time launches
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3 text-center">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="fade-up space-y-4 rounded-3xl border border-zinc-100 bg-zinc-50/80 p-6 text-center"
                >
                  <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${service.accent}`}>
                    {service.icon}
                  </div>
                  <p className="text-lg font-semibold">{service.title}</p>
                  <p className="text-sm text-zinc-600">{service.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-zinc-50 px-6 py-20">
          <div className="mx-auto max-w-5xl space-y-10 rounded-[32px] bg-white p-10 shadow-xl shadow-zinc-200/70">
            <div className="space-y-3 text-center">
              <p className="fade-up text-xs uppercase tracking-[0.4em] text-zinc-500" data-delay="0">
                In-house project
              </p>
              <h2 className="fade-up text-3xl font-semibold" data-delay="1">
                RetreatNest — curated stays near you
              </h2>
              <p className="fade-up mx-auto max-w-3xl text-base text-zinc-600" data-delay="2">
                We&apos;re building RetreatNest to make it effortless to browse hotels,
                villas, resorts, and homestays nearby. The experience surfaces rich
                imagery, availability, and local insights so travelers can pick the
                perfect retreat fast.
              </p>
            </div>
            <div className="fade-up space-y-4 rounded-3xl border border-zinc-100 bg-gradient-to-br from-white via-sky-50 to-white p-6" data-delay="0">
              <p className="text-base font-semibold text-zinc-900">Why we&apos;re excited</p>
              <ul className="space-y-3 text-sm text-zinc-600">
                <li>• Personalized feeds based on the user&apos;s location.</li>
                <li>• Filters for every retreat style—luxury villas to cozy homestays.</li>
                <li>• Lightweight map search built for travelers on the go.</li>
              </ul>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="w-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-20 text-white"
        >
          <div className="mx-auto max-w-5xl space-y-6 text-center">
            <p className="fade-up text-xs uppercase tracking-[0.5em] text-white/60" data-delay="0">
              Get in touch
            </p>
            <h2 className="fade-up text-3xl font-semibold" data-delay="1">
              Ready to explore working together?
            </h2>
            <p className="fade-up text-base text-white/80" data-delay="2">
              Send us a short summary of your idea or roadmap and we&apos;ll reply in
              two business days with suggested next steps.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
              <a
                href="mailto:info@axominds.com"
                className="fade-up inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-semibold text-slate-900 transition hover:bg-slate-100"
                data-delay="0"
              >
                <span aria-hidden>✉️</span>
                info@axominds.com
              </a>
              <a
                href="tel:+9779843529785"
                className="fade-up inline-flex items-center justify-center gap-2 rounded-2xl border border-white/40 px-8 py-4 text-base font-semibold text-white transition hover:border-white"
                data-delay="1"
              >
                <span aria-hidden>📞</span>
                +977-9843529785
              </a>
              <a
                href="tel:+9779860080002"
                className="fade-up inline-flex items-center justify-center gap-2 rounded-2xl border border-white/40 px-8 py-4 text-base font-semibold text-white transition hover:border-white"
                data-delay="2"
              >
                <span aria-hidden>📞</span>
                +977-9860080002
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
