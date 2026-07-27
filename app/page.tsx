import Image from "next/image";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import PlateRing from "@/components/PlateRing";
import ContactForm from "@/components/ContactForm";

const OBJECTIFS = [
  {
    label: "Perte de poids",
    detail: "Perdre vos kilos superflus, sans faim et durablement.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <path d="M5 8h18l-2.2 14.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L5 8Z" />
        <path d="M10 8a4 4 0 0 1 8 0" />
        <path d="M14 13v5" />
        <path d="M11.5 15.5h5" />
      </svg>
    ),
  },
  {
    label: "Forme",
    detail: "Vous sentir mieux dans votre peau, votre corps et votre tête.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <path d="M14 24s-9-5.4-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.6-9 12-9 12Z" />
      </svg>
    ),
  },
  {
    label: "Rhumatisme",
    detail: "Une alimentation qui soutient votre confort articulaire.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <circle cx="9" cy="9" r="3.5" />
        <circle cx="19" cy="19" r="3.5" />
        <path d="M11.5 11.5l5 5" />
        <path d="M6 20l3-3M20 8l-3 3" />
      </svg>
    ),
  },
  {
    label: "Performance sportive",
    detail: "Optimiser vos apports pour progresser dans votre sport.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <path d="M15.5 3 6 16h7l-1.5 9L21 12h-7l1.5-9Z" />
      </svg>
    ),
  },
];

const MODULES = [
  {
    numero: "1",
    titre: "Phase d'évaluation",
    duree: "8 à 15 jours",
    contenu: [
      "Au cours du premier rendez-vous, appelé « Bilan Pondéral », on cherchera à définir vos antécédents, vos habitudes et vos problèmes de santé éventuels.",
      "On mettra en place un premier programme alimentaire qui nous permettra de définir très précisément comment se déroulera votre Rééducation Nutritionnelle.",
    ],
    triade: false,
  },
  {
    numero: "2",
    titre: "Retour à votre poids d'équilibre",
    duree: "Durée variable",
    contenu: [
      "Nous allons au cours des premières semaines vous apprendre comment, en ne mangeant que les aliments que vous aimez (viandes, poissons, féculents, fruits, légumes, etc.), parvenir à équilibrer vos apports journaliers de manière à perdre vos kilos superflus.",
      "Nous allons par la suite entretenir votre motivation et vous aider à résister aux multiples tentations extérieures, grâce à un suivi régulier (2 à 4 fois par mois).",
    ],
    triade: false,
  },
  {
    numero: "3",
    titre: "Phase de stabilisation",
    duree: "2 à 3 mois",
    contenu: [
      "Une fois votre poids atteint, ce n'est pas fini : en fait, c'est là que tout commence, car il va maintenant falloir être capable de vivre comme tout le monde sans reprendre les kilos perdus.",
      "Garder la ligne, c'est extrêmement simple : il suffit de garder quelques principes. Ce que vous aurez appris au cours des semaines précédentes va vous servir pour le reste de votre vie.",
      "Nous allons pendant cette phase réintégrer tous les aliments qui soi-disant « font grossir », en vous apprenant comment ne plus en avoir peur.",
    ],
    triade: true,
  },
  {
    numero: "4",
    titre: "Phase de maintien",
    duree: "Toute votre vie, on l'espère",
    contenu: [
      "Si ce module est par définition le plus important, il n'implique pas que vous deviez venir nous voir : les visites de ce module sont bien entendu optionnelles.",
      "Si certains souhaitent, une fois qu'ils ont appris à gérer toutes les situations, continuer à me rendre visite 3 ou 4 fois par an afin de garder la motivation pour continuer à faire les choses « comme il faut », c'est bien entendu avec plaisir.",
      "Quoi qu'il en soit, si pour une raison ou pour une autre vous repreniez quelques kilos, je serai bien entendu là pour vous aider à recadrer les choses.",
    ],
    triade: false,
  },
];

const TEMOIGNAGES = [
  {
    nom: "Chantal V",
    resultat: "− 5 à 6 kg en 2 mois et demi",
    texte:
      "Nutritionniste très professionnel et à l'écoute. J'avais pris des kilos disgracieux, surtout au niveau de la ceinture abdominale (54 ans). Mon objectif était de perdre 5 à 6 kilos : il fut atteint en 2 mois et demi. J'ai retrouvé un ventre plat, j'ai minci en douceur sans jamais avoir faim. Julien m'a simplement appris à manger équilibré. Je ne peux que vous le recommander.",
  },
  {
    nom: "Sophie S",
    resultat: "− 13 kg depuis début avril",
    texte:
      "Commencé début avril, je suis à − 13 kg. Rééquilibrage alimentaire et non « régime », efficace sans avoir faim. Julien est à l'écoute, une bonne écoute sans jugement, et toujours là quand on a besoin. Je le recommande à 100 % sans hésiter. À vos téléphones !",
  },
  {
    nom: "Marie L",
    resultat: "0 régime, 0 privation",
    texte:
      "Excellent nutritionniste ! 0 régime, 0 privation, mais que de bons conseils de rééquilibrage alimentaire avec de bons produits pour la santé ! Son programme est adapté en fonction de chacun, selon son mode de vie, son travail… et ça, c'est génial ! Je le recommande fortement, même juste pour retrouver un bien-être intérieur !",
  },
];

const LEGENDE_ASSIETTE: Array<[string, string]> = [
  ["Protéines", "#35714b"],
  ["Lipides", "#c9a96b"],
  ["Glucides", "#df8a2e"],
  ["Vitamines", "#7ba574"],
  ["Minéraux", "#a8c39b"],
  ["Fibres", "#4e8a63"],
  ["Eau", "#8fb8c9"],
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <div id="haut" className="overflow-x-clip">
      <Header />

      <main>
        {/* ============ HERO ============ */}
        <section className="relative px-5 pt-[120px] pb-16 sm:px-8 sm:pt-[140px] lg:pb-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
            style={{
              background:
                "linear-gradient(180deg, var(--color-celadon) 0%, rgba(234,241,230,0.4) 55%, transparent 100%)",
            }}
            aria-hidden="true"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow hero-rise" style={{ "--rise-delay": "0ms" } as React.CSSProperties}>
                <span className="eyebrow-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                Nutritionniste · Rééducateur en nutrition
              </p>
              <h1
                className="font-display hero-rise mt-5 text-[2.5rem] leading-[1.08] text-pine sm:text-[3.3rem] lg:text-[3.8rem]"
                style={{ "--rise-delay": "90ms" } as React.CSSProperties}
              >
                Bien manger est essentiel pour garder{" "}
                <span className="relative inline-block text-leaf">
                  la forme
                  <svg
                    viewBox="0 0 140 10"
                    className="absolute -bottom-1 left-0 w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 7 Q 70 1 137 6"
                      fill="none"
                      stroke="#df8a2e"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                et la santé.
              </h1>
              <p
                className="hero-rise mt-6 max-w-xl text-[1.05rem] leading-relaxed text-pine-soft"
                style={{ "--rise-delay": "180ms" } as React.CSSProperties}
              >
                La quantité doit s'allier à la qualité : une alimentation équilibrée doit couvrir
                les besoins de l'organisme, qui sont différents pour chacun. Mon objectif est de
                vous accompagner pour vous aider à vous sentir mieux dans votre peau, dans votre
                corps et dans votre tête.
              </p>
              <div
                className="hero-rise mt-8 flex flex-wrap items-center gap-4"
                style={{ "--rise-delay": "270ms" } as React.CSSProperties}
              >
                <a href="tel:+33639981234" className="btn btn-primary">
                  Prendre rendez-vous
                </a>
                <a href="#methode" className="btn btn-secondary">
                  Découvrir la méthode
                </a>
              </div>
              <p
                className="hero-rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-pine-soft"
                style={{ "--rise-delay": "360ms" } as React.CSSProperties}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
                  Fontaine-lès-Dijon — cabinet
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
                  Auxonne — Villers-les-Pots
                </span>
              </p>
            </div>

            <div
              className="hero-rise relative mx-auto w-full max-w-[380px] lg:max-w-[420px]"
              style={{ "--rise-delay": "200ms" } as React.CSSProperties}
            >
              <PlateRing className="absolute -top-10 -right-10 -z-10 w-[240px] opacity-70 sm:w-[280px]" />
              <div className="arch-mask relative aspect-[4/5] overflow-hidden border border-line bg-white shadow-[0_32px_64px_-32px_rgba(33,54,42,0.35)]">
                <Image
                  src="/photos/portrait-julien-mercier.jpg"
                  alt="Julien Mercier, nutritionniste rééducateur en nutrition"
                  fill
                  preload
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-top"
                />
              </div>
              <div className="card absolute -bottom-6 left-1/2 w-[88%] -translate-x-1/2 px-5 py-4 text-center shadow-[0_20px_40px_-24px_rgba(33,54,42,0.4)]">
                <p className="font-display text-[1.05rem] text-pine">Julien Mercier</p>
                <p className="mt-0.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-leaf">
                  Rééquilibrage alimentaire individualisé
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ OBJECTIFS ============ */}
        <section className="px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="objectifs-titre">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionEyebrow>Vos objectifs de départ</SectionEyebrow>
              <h2
                id="objectifs-titre"
                className="font-display mt-4 max-w-2xl text-[1.9rem] leading-snug text-pine sm:text-[2.3rem]"
              >
                En fonction de vos objectifs, un rééquilibrage alimentaire individualisé.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OBJECTIFS.map((objectif, i) => (
                <Reveal key={objectif.label} delay={i * 90}>
                  <div className="card card-hover h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-celadon text-leaf-deep">
                      {objectif.icon}
                    </span>
                    <h3 className="mt-4 text-[1.05rem] font-bold text-pine">{objectif.label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-pine-soft">{objectif.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120}>
              <p className="mt-8 max-w-3xl text-[1.02rem] leading-relaxed text-pine-soft">
                Tout au long de votre suivi, je vous apporterai mes conseils et je vous motiverai
                pour vous permettre de réussir pleinement et durablement.{" "}
                <strong className="font-bold text-pine">
                  Réussir sans trop de restrictions, sans frustration, sans faim
                </strong>{" "}
                — pour accéder au bien-être.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ============ APPROCHE ============ */}
        <section id="approche" className="px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="approche-titre">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
              <div>
                <Reveal>
                  <SectionEyebrow>À propos de mon approche</SectionEyebrow>
                  <h2
                    id="approche-titre"
                    className="font-display mt-4 text-[1.9rem] leading-snug text-pine sm:text-[2.3rem]"
                  >
                    « Les mots <em className="not-italic text-citrus">régimes</em> et{" "}
                    <em className="not-italic text-citrus">contraintes</em> sont aux antipodes de la
                    démarche que je vous propose. »
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-pine-soft">
                    <p>
                      Manger sainement et équilibré deviendra très vite une habitude et une
                      philosophie de vie. Aucun aliment n'est mauvais en soi : c'est la consommation
                      trop fréquente — ou au contraire insuffisante — de certains d'entre eux qui a
                      des conséquences défavorables sur l'équilibre alimentaire, la forme et la
                      santé.
                    </p>
                    <p>
                      Un de mes rôles est de vous accompagner et de vous aider à trouver votre
                      équilibre. Pour cela, je prendrai le temps d'apprendre à vous connaître, à
                      vous écouter, puis à mettre en place un plan d'action en identifiant vos
                      forces et vos faiblesses.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={180}>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {["Vous connaître", "Vous écouter", "Un plan d'action"].map((etape, i) => (
                      <div
                        key={etape}
                        className="rounded-2xl border border-celadon-deep bg-celadon px-4 py-3 text-center text-sm font-bold text-leaf-deep"
                      >
                        <span className="text-citrus">{i + 1}.</span> {etape}
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal delay={150} as="figure" className="relative">
                <div className="overflow-hidden rounded-[2rem] border border-line shadow-[0_32px_64px_-36px_rgba(33,54,42,0.4)]">
                  <Image
                    src="/photos/table-equilibree.jpg"
                    alt="Table d'aliments frais et équilibrés : légumes, yaourt, riz, huile d'olive"
                    width={1100}
                    height={757}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="card absolute -bottom-5 right-4 px-4 py-2.5 text-[0.78rem] font-bold text-leaf-deep sm:right-8">
                  Qualité <span className="text-citrus">+</span> quantité, adaptées à chacun
                </figcaption>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ ASSIETTE D'ÉQUILIBRE ============ */}
        <section
          className="bg-celadon px-5 py-16 sm:px-8 lg:py-24"
          aria-labelledby="assiette-titre"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <Reveal className="mx-auto w-full max-w-[480px]">
              <PlateRing labels animateOnReveal className="w-full" />
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:hidden">
                {LEGENDE_ASSIETTE.map(([label, couleur]) => (
                  <li key={label} className="flex items-center gap-2 text-sm font-semibold text-pine">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: couleur }}
                      aria-hidden="true"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div>
              <Reveal>
                <SectionEyebrow>L'assiette d'équilibre</SectionEyebrow>
                <h2
                  id="assiette-titre"
                  className="font-display mt-4 text-[1.9rem] leading-snug text-pine sm:text-[2.3rem]"
                >
                  Manger de tout, en quantité suffisante et adaptée.
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-6 text-[1.02rem] leading-relaxed text-pine-soft">
                  Manger équilibré, c'est manger de tout en quantité suffisante et adaptée, afin
                  d'apporter tous les éléments essentiels à votre organisme : des protéines, des
                  lipides, des glucides, des vitamines, des minéraux, des fibres et de l'eau.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-5 rounded-2xl border border-celadon-deep bg-paper px-5 py-4 text-[1.05rem] font-semibold leading-relaxed text-leaf-deep">
                  « Aucun aliment n'est mauvais en soi. »
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ MÉTHODE ============ */}
        <section id="methode" className="px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="methode-titre">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Reveal>
                  <SectionEyebrow>La Rééducation Nutritionnelle</SectionEyebrow>
                  <h2
                    id="methode-titre"
                    className="font-display mt-4 text-[1.9rem] leading-snug text-pine sm:text-[2.3rem]"
                  >
                    Un programme en 4 modules, pour toute la vie.
                  </h2>
                  <p className="mt-5 text-[1.02rem] leading-relaxed text-pine-soft">
                    Après avoir analysé vos goûts et votre mode de vie, je vous apprends à gérer
                    votre alimentation afin que vous puissiez atteindre le poids que vous souhaitez
                    — et que vous le mainteniez le reste de votre vie. C'est ça, la Rééducation
                    Nutritionnelle.
                  </p>
                </Reveal>
                <Reveal delay={120} as="figure" className="mt-8 hidden lg:block">
                  <div className="overflow-hidden rounded-[2rem] border border-line">
                    <Image
                      src="/photos/legumes-verts.jpg"
                      alt="Légumes verts, avocat et smoothie"
                      width={900}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Reveal>
              </div>

              <ol className="relative flex flex-col gap-6">
                <div
                  className="absolute top-8 bottom-8 left-[52px] w-px bg-line max-sm:hidden"
                  aria-hidden="true"
                />
                {MODULES.map((module, i) => (
                  <Reveal key={module.numero} as="li" delay={i * 80} className="relative">
                    <article className="card card-hover relative p-6 sm:p-8 sm:pl-24">
                      <span
                        className="font-display absolute top-8 left-6 hidden h-14 w-14 items-center justify-center rounded-full border-2 border-celadon-deep bg-celadon text-[1.35rem] text-leaf-deep sm:flex"
                        aria-hidden="true"
                      >
                        {module.numero}
                      </span>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="font-display text-[1.3rem] text-pine">
                          <span className="sm:hidden">Module {module.numero} — </span>
                          {module.titre}
                        </h3>
                        <span className="rounded-full bg-citrus-soft px-3 py-1 text-[0.72rem] font-bold uppercase tracking-wider text-citrus">
                          {module.duree}
                        </span>
                      </div>
                      <div className="mt-4 space-y-3 text-[0.98rem] leading-relaxed text-pine-soft">
                        {module.contenu.map((paragraphe) => (
                          <p key={paragraphe.slice(0, 32)}>{paragraphe}</p>
                        ))}
                      </div>
                      {module.triade && (
                        <div className="mt-5 grid gap-3 sm:grid-cols-3">
                          {[
                            ["Quoi ?", "manger"],
                            ["Combien ?", "en manger"],
                            ["Quand ?", "en manger"],
                          ].map(([question, complement]) => (
                            <div
                              key={question}
                              className="rounded-2xl bg-celadon px-4 py-3 text-center"
                            >
                              <p className="font-display text-[1.1rem] text-leaf-deep">{question}</p>
                              <p className="text-xs font-semibold text-pine-soft">({complement})</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ============ BANDEAU PHILOSOPHIE ============ */}
        <section className="relative overflow-hidden" aria-label="Philosophie">
          <Image
            src="/photos/bol-petit-dejeuner.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(252,251,247,0.97)_0%,rgba(252,251,247,0.85)_45%,rgba(252,251,247,0.35)_100%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <Reveal className="max-w-xl">
              <p className="font-display text-[1.7rem] leading-snug text-pine sm:text-[2.1rem]">
                « Manger sainement et équilibré deviendra très vite une habitude et une{" "}
                <span className="text-leaf">philosophie de vie</span>. »
              </p>
              <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-leaf">
                Julien Mercier
              </p>
            </Reveal>
          </div>
        </section>

        {/* ============ HONORAIRES ============ */}
        <section
          id="honoraires"
          className="px-5 py-16 sm:px-8 lg:py-24"
          aria-labelledby="honoraires-titre"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <div className="flex justify-center">
                <SectionEyebrow>Honoraires</SectionEyebrow>
              </div>
              <h2
                id="honoraires-titre"
                className="font-display mx-auto mt-4 max-w-xl text-[1.9rem] leading-snug text-pine sm:text-[2.3rem]"
              >
                Des séances simples et accessibles.
              </h2>
            </Reveal>
            <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
              <Reveal delay={60}>
                <div className="card card-hover relative h-full overflow-hidden p-8 text-center">
                  <span className="absolute inset-x-0 top-0 h-1.5 bg-leaf" aria-hidden="true" />
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-leaf">
                    Séance 1
                  </p>
                  <h3 className="font-display mt-3 text-[1.35rem] text-pine">Bilan nutritionnel</h3>
                  <p className="mt-1 text-sm font-semibold text-pine-soft">1 heure</p>
                  <p className="font-display mt-5 text-[3rem] leading-none text-leaf-deep">
                    50 <span className="text-[1.6rem]">€</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-pine-soft">
                    Antécédents, habitudes, objectifs : le point de départ de votre Rééducation
                    Nutritionnelle.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={140}>
                <div className="card card-hover relative h-full overflow-hidden p-8 text-center">
                  <span className="absolute inset-x-0 top-0 h-1.5 bg-citrus" aria-hidden="true" />
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-citrus">
                    Suivi
                  </p>
                  <h3 className="font-display mt-3 text-[1.35rem] text-pine">Séance de suivi</h3>
                  <p className="mt-1 text-sm font-semibold text-pine-soft">30 minutes</p>
                  <p className="font-display mt-5 text-[3rem] leading-none text-leaf-deep">
                    30 <span className="text-[1.6rem]">€</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-pine-soft">
                    Un suivi régulier pour entretenir votre motivation, étape après étape.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ TÉMOIGNAGES ============ */}
        <section
          id="temoignages"
          className="bg-celadon px-5 py-16 sm:px-8 lg:py-24"
          aria-labelledby="temoignages-titre"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionEyebrow>Témoignages</SectionEyebrow>
              <h2
                id="temoignages-titre"
                className="font-display mt-4 max-w-2xl text-[1.9rem] leading-snug text-pine sm:text-[2.3rem]"
              >
                Ils ont retrouvé leur équilibre, sans jamais avoir faim.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {TEMOIGNAGES.map((temoignage, i) => (
                <Reveal key={temoignage.nom} delay={i * 100}>
                  <figure className="card card-hover flex h-full flex-col p-7">
                    <span
                      className="font-display text-[2.6rem] leading-none text-citrus"
                      aria-hidden="true"
                    >
                      «
                    </span>
                    <blockquote className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-pine-soft">
                      {temoignage.texte}
                    </blockquote>
                    <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                      <span className="font-bold text-pine">{temoignage.nom}</span>
                      <span className="rounded-full bg-celadon px-3 py-1 text-[0.72rem] font-bold text-leaf-deep">
                        {temoignage.resultat}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="contact-titre">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Reveal>
                  <SectionEyebrow>Contact</SectionEyebrow>
                  <h2
                    id="contact-titre"
                    className="font-display mt-4 text-[1.9rem] leading-snug text-pine sm:text-[2.3rem]"
                  >
                    Prenons rendez-vous.
                  </h2>
                  <p className="mt-4 text-[1.02rem] leading-relaxed text-pine-soft">
                    Par téléphone, par email ou via le formulaire : parlons de vos objectifs et de
                    la manière d'y arriver, durablement.
                  </p>
                </Reveal>

                <Reveal delay={80}>
                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href="tel:+33639981234"
                      className="card card-hover flex items-center gap-4 p-5"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-celadon text-leaf-deep">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                          <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.9a1.5 1.5 0 0 1 1.48 1.25l.43 2.57a1.5 1.5 0 0 1-.86 1.62l-1.2.55a12.05 12.05 0 0 0 6.76 6.76l.55-1.2a1.5 1.5 0 0 1 1.62-.86l2.57.43A1.5 1.5 0 0 1 18 14.6v1.9a1.5 1.5 0 0 1-1.5 1.5A14.5 14.5 0 0 1 2 3.5Z" />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-leaf">
                          Téléphone
                        </span>
                        <span className="text-[1.05rem] font-bold text-pine">06 39 98 12 34</span>
                      </span>
                    </a>
                    <a
                      href="mailto:contact@example.com"
                      className="card card-hover flex items-center gap-4 p-5"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-celadon text-leaf-deep">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                          <path d="M3 4a2 2 0 0 0-2 2v.6l9 5.4 9-5.4V6a2 2 0 0 0-2-2H3Z" />
                          <path d="M19 8.9l-8.5 5.1a1 1 0 0 1-1 0L1 8.9V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.9Z" />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-leaf">
                          Email
                        </span>
                        <span className="block truncate text-[1.05rem] font-bold text-pine">
                          contact@example.com
                        </span>
                      </span>
                    </a>
                  </div>
                </Reveal>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <Reveal delay={140}>
                    <div className="card h-full p-5">
                      <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-leaf">
                        Cabinet — Fontaine-lès-Dijon
                      </p>
                      <p className="mt-2 text-sm leading-relaxed font-semibold text-pine">
                        12 rue des Lilas
                        <br />
                        21121 Fontaine-lès-Dijon
                      </p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=21121%20Fontaine-l%C3%A8s-Dijon"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-sm font-bold text-leaf underline decoration-citrus decoration-2 underline-offset-4 hover:text-leaf-deep"
                      >
                        Itinéraire
                      </a>
                    </div>
                  </Reveal>
                  <Reveal delay={200}>
                    <div className="card h-full p-5">
                      <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-citrus">
                        Cabinet — Auxonne
                      </p>
                      <p className="mt-2 text-sm leading-relaxed font-semibold text-pine">
                        45 route des Vergers
                        <br />
                        21130 Villers-les-Pots
                      </p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=21130%20Villers-les-Pots"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-sm font-bold text-leaf underline decoration-citrus decoration-2 underline-offset-4 hover:text-leaf-deep"
                      >
                        Itinéraire
                      </a>
                    </div>
                  </Reveal>
                </div>
              </div>

              <Reveal delay={120}>
                <div className="card p-7 sm:p-9">
                  <h3 className="font-display text-[1.35rem] text-pine">Écrivez-moi</h3>
                  <p className="mt-2 mb-6 text-sm text-pine-soft">
                    Je vous répondrai au plus vite pour convenir d'un premier rendez-vous.
                  </p>
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-line bg-cream px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-[1.15rem] text-pine">Julien Mercier</p>
              <p className="mt-1 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-leaf">
                Nutritionniste — rééducateur en nutrition
              </p>
            </div>
            <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Navigation pied de page">
              {[
                ["#approche", "L'approche"],
                ["#methode", "La méthode"],
                ["#honoraires", "Honoraires"],
                ["#temoignages", "Témoignages"],
                ["#contact", "Contact"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm font-semibold text-pine-soft transition-colors hover:text-leaf-deep"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-6 text-[0.82rem] text-pine-soft sm:flex-row">
            <p>
              Fontaine-lès-Dijon · Auxonne —{" "}
              <a href="tel:+33639981234" className="font-semibold hover:text-leaf-deep">
                06 39 98 12 34
              </a>{" "}
              ·{" "}
              <a href="mailto:contact@example.com" className="font-semibold hover:text-leaf-deep">
                contact@example.com
              </a>
            </p>
            <p>© {new Date().getFullYear()} Julien Mercier — Nutritionniste rééducateur en nutrition</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
