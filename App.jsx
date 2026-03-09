export default function PrivateActivityCompanionLandingPage() {
  const activities = [
    {
      title: "Morning Run / Early Bird Sessions",
      text: "Für Menschen, die den Tag aktiv beginnen möchten. Frühe Laufeinheiten vor der Arbeit – strukturiert, motivierend und deutlich leichter zu starten, wenn man nicht alleine ist. Uhrzeit egal!",
    },
    {
      title: "Accountability Training Partner",
      text: "Für Menschen, die ihre Trainingsroutine wirklich durchziehen möchten. Ein verabredeter Termin sorgt für Verbindlichkeit – egal ob Laufen, Gym oder andere sportliche Ziele.",
    },
    {
      title: "Tennis Partner",
      text: `Für lockeres "Kloppen" nach Feierabend oder Matchplay, wo es um die Wurst geht.

Für Sparring mit JuniorInnen, die an kraftvolles Tennis herangeführt werden sollen.

Padel, Pickleball und andere Rückschlagspiele auch möglich.`,
    },
    {
      title: "Running & Gym Partner",
      text: "Für gemeinsame Läufe auf fast allen Niveaus — vom schnellen Tempolauf bis Marathon. Auch für fokussierte Gym-Einheiten, Motivation und Verbindlichkeit beim Training.",
    },
    
    {
      title: "Companion for Seniors",
      text: "Wenn erwachsene Kinder ihren Eltern etwas Gutes tun möchten. Für gemeinsame Zeit, Spaziergänge, leichte sportliche Aktivitäten oder eine ruhige Partie Schach.",
    },
  ];

  const audiences = [
    "Beruflich stark eingespannte Menschen",
    "Expats und Zugezogene im Rhein-Main-Gebiet",
    "Menschen, die spontan aktiv sein möchten",
    "Menschen, die gute Gespräche schätzen",
  ];

  const imageCards = [
    {
      src: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=1200&auto=format&fit=crop",
      alt: "Tennis placeholder",
      label: "Tennis / Racket Sports – hier später eigenes Bild einsetzen",
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
      alt: "Gym placeholder",
      label: "Gym / Training – Platzhalterbild",
    },
    {
      src: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1200&auto=format&fit=crop",
      alt: "Running placeholder",
      label: "Running – Platzhalterbild",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="relative overflow-hidden border-b border-zinc-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,244,245,1),rgba(255,255,255,1),rgba(250,250,250,1))]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-4xl">
            <div className="mb-6 flex justify-end">
              <div className="inline-flex rounded-full border border-zinc-300 bg-white/90 p-1 text-sm shadow-sm backdrop-blur">
                <button
                  type="button"
                  className="rounded-full bg-zinc-900 px-3 py-1.5 font-medium text-white"
                >
                  DE
                </button>
                <button
                  type="button"
                  className="rounded-full px-3 py-1.5 font-medium text-zinc-600"
                >
                  EN
                </button>
              </div>
            </div>
            <div className="mb-5 inline-flex rounded-full border border-zinc-300 bg-white/90 px-4 py-1.5 text-sm text-zinc-600 shadow-sm backdrop-blur">
              Wiesbaden · Mainz · Frankfurt
            </div>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Private Activity Companion
            </h1>
            <p className="mt-5 max-w-3xl text-xl leading-8 text-zinc-600 md:text-2xl md:leading-9">
              Gemeinsame Aktivitäten, gute Gespräche und verlässliche Zeit — ohne lange
              Organisation.
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 md:text-lg">
              Für Menschen, die nicht warten möchten, bis Freunde Zeit haben. Buchbar für Sport,
              Gespräche und ausgewählte Freizeitaktivitäten — diskret, zuverlässig und unkompliziert.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="https://wa.me/491234567890"
                className="rounded-2xl bg-zinc-900 px-6 py-3.5 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Anfrage per WhatsApp
              </a>
              <a
                href="#pricing"
                className="rounded-2xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
              >
                Preise ansehen
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-500">
              <span>ab 120 € / Stunde</span>
              <span>diskret</span>
              <span>verlässlich</span>
              <span>keine Dating- oder Escortdienstleistungen</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-16 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {imageCards.map((card) => (
            <div
              key={card.alt}
              className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm"
            >
              <img src={card.src} alt={card.alt} className="h-56 w-full object-cover" />
              <div className="p-4 text-sm text-zinc-600">{card.label}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">
              Angebot
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Buchbar für Aktivitäten, die man lieber zu zweit macht.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600">
              Kein Coaching, kein unnötiges Drumherum, keine komplizierten Abläufe. Einfach ein
              verlässlicher Partner für ausgewählte Aktivitäten — sportlich, fokussiert und mit
              gutem Gespür für Gespräche – und dafür, ob jemand eher lockere oder ambitioniertere
              Gesellschaft sucht.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {activities.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-6 text-zinc-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_0.9fr] md:items-start">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">
                Für wen das gedacht ist
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Für Menschen, die Zeit schätzen und Aktivitäten nicht dem Zufall überlassen wollen.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600">
                Viele Termine entstehen spontan — etwa für Tennis nach Feierabend, einen Lauf am
                Morgen, einen ruhigen Restaurantabend oder ein gutes Gespräch ohne große Vorrede.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-zinc-200">
              <div className="text-base font-semibold">Typische Anlässe</div>
              <div className="mt-5 space-y-3">
                {audiences.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">Preise</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Klar, hochwertig und ohne unnötige Komplexität.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              1 Stunde
            </p>
            <div className="mt-3 text-4xl font-semibold tracking-tight">120 €</div>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              Ideal für Tennis, Laufen, Schach, Gym oder ein fokussiertes Gespräch.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              2 Stunden
            </p>
            <div className="mt-3 text-4xl font-semibold tracking-tight">200 €</div>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              Mehr Ruhe, mehr Tiefe, besser für längere Aktivitäten oder einen guten Abend in der
              Stadt.
            </p>
          </div>

          <div className="rounded-3xl bg-zinc-900 p-8 text-white shadow-xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
              Kennenlernen
            </p>
            <div className="mt-3 text-4xl font-semibold tracking-tight">80 €</div>
            <p className="mt-4 text-sm leading-6 text-zinc-300">
              Optionaler Kennenlerntermin. Wird bei einer Folgebuchung vollständig angerechnet.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">
                Einsatzgebiet
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Etwa 50 km rund um Wiesbaden
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600">
                Die meisten Termine finden im Rhein-Main-Gebiet statt. Wiesbaden bildet den
                Mittelpunkt – Einsätze sind in einem Radius von etwa 50 Kilometern möglich. Dazu
                gehören unter anderem Frankfurt, Mainz, Darmstadt, Taunus, Rheingau und viele
                weitere Orte in der Region.
              </p>
            </div>

            <div className="flex justify-center">
              <svg viewBox="0 0 320 320" className="h-80 w-80" aria-label="50 Kilometer Radius um Wiesbaden">
                <circle
                  cx="160"
                  cy="160"
                  r="120"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                <circle cx="160" cy="160" r="6" fill="#18181b" />
                <text x="160" y="150" textAnchor="middle" className="fill-zinc-700 text-xs">
                  Wiesbaden
                </text>

                <circle cx="210" cy="190" r="4" fill="#52525b" />
                <text x="210" y="210" textAnchor="middle" className="fill-zinc-600 text-[10px]">
                  Frankfurt
                </text>

                <circle cx="135" cy="185" r="4" fill="#52525b" />
                <text x="135" y="205" textAnchor="middle" className="fill-zinc-600 text-[10px]">
                  Mainz
                </text>

                <circle cx="220" cy="225" r="4" fill="#52525b" />
                <text x="220" y="245" textAnchor="middle" className="fill-zinc-600 text-[10px]">
                  Darmstadt
                </text>

                <circle cx="165" cy="105" r="4" fill="#52525b" />
                <text x="165" y="95" textAnchor="middle" className="fill-zinc-600 text-[10px]">
                  Taunus
                </text>

                <circle cx="105" cy="150" r="4" fill="#52525b" />
                <text x="105" y="140" textAnchor="middle" className="fill-zinc-600 text-[10px]">
                  Rheingau
                </text>

                <text x="160" y="300" textAnchor="middle" className="fill-zinc-500 text-xs">
                  ≈ 50 km Radius
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-start">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">
                Anfrage
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Schnell, direkt und unkompliziert.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600">
                Schreiben Sie kurz, worum es geht, wo die Aktivität stattfinden soll und wann es
                für Sie passt. Die Rückmeldung erfolgt direkt per WhatsApp oder E-Mail.
              </p>

              <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="text-sm font-medium text-zinc-900">Beispielanfrage</div>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  „Mittwoch, 19 Uhr — Tennis in Wiesbaden für 90 Minuten.“
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
              <div className="text-lg font-semibold tracking-tight">Kontakt</div>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Verfügbar in Wiesbaden, Mainz und Frankfurt. Weitere Orte nach Absprache.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="https://wa.me/491234567890"
                  className="rounded-2xl bg-zinc-900 px-5 py-3 text-center text-sm font-medium text-white"
                >
                  WhatsApp öffnen
                </a>
                <a
                  href="mailto:kontakt@privateactivitycompanion.de"
                  className="rounded-2xl border border-zinc-300 px-5 py-3 text-center text-sm font-medium text-zinc-900"
                >
                  E-Mail senden
                </a>
              </div>

              <div className="mt-8 space-y-3 text-xs leading-5 text-zinc-500">
                <p>Keine Dating- oder Escortdienstleistungen.</p>
                <p>Sportliche Aktivitäten erfolgen auf eigene Verantwortung.</p>
                <p>Absagen unter 12 Stunden vor Termin können anteilig berechnet werden.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
