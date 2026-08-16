import { WaitlistForm } from "./components/WaitlistForm";
import {
  Polaroid,
  PhotoStrip,
  Stamp,
  VerifiedSeal,
  MarkerCaption,
  BoothMeta,
} from "./components/polaroid";

const REAL = [
  { src: "/photos/fade-real-1.jpg", alt: "A verified member laughing at home", focal: "50% 30%" },
  { src: "/photos/fade-real-2.jpg", alt: "A verified member on a city street", focal: "42% 26%" },
  { src: "/photos/fade-real-3.jpg", alt: "A verified member in a coffee shop", focal: "52% 30%" },
  { src: "/photos/fade-real-4.jpg", alt: "A verified member in a park", focal: "47% 28%" },
];

export default function Page() {
  return (
    <main className="min-h-screen pb-24 md:pb-0">
      <Hero />
      <Pain />
      <Proof />
      <Strip />
      <SocialProof />
      <Faq />
      <FinalCta />
      <Footer />
      <StickyCta />
    </main>
  );
}

function Hero() {
  return (
    <section id="top" className="px-5 pt-8 pb-14 sm:pt-14 max-w-6xl mx-auto">
      <header className="flex items-center justify-between mb-10 sm:mb-14">
        <span className="display text-2xl tracking-tight">FADE</span>
        <BoothMeta>Roll #0001</BoothMeta>
      </header>

      <div className="grid md:grid-cols-2 gap-14 md:gap-10 items-center">
        <div className="fade-up">
          <Stamp className="mb-5">No bots · verified only</Stamp>
          <h1 className="display text-6xl sm:text-7xl lg:text-8xl">
            Done matching with bots?
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-ink/80 max-w-md">
            Fade is a dating app where everyone is verified. No bots, no catfish, no
            AI personas. If you can&apos;t prove you&apos;re real, you can&apos;t join.
          </p>
          <div className="mt-7">
            <WaitlistForm />
          </div>
        </div>

        <div className="fade-up">
          <HeroCluster />
        </div>
      </div>
    </section>
  );
}

/* Photos tossed on the table — real people, taped down, one already verified. */
function HeroCluster() {
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[320px] sm:h-[500px] sm:max-w-[420px]">
      <div className="absolute left-0 top-0 w-[140px] sm:w-[168px]">
        <Polaroid
          {...REAL[1]}
          rotate={-7}
          tape
          priority
          caption={<MarkerCaption>sat 8:14pm</MarkerCaption>}
          sizes="168px"
        />
      </div>
      <div className="absolute right-0 top-12 sm:top-16 w-[136px] sm:w-[162px]">
        <Polaroid
          {...REAL[2]}
          rotate={6}
          caption={<MarkerCaption>no filter</MarkerCaption>}
          sizes="162px"
        />
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 w-[160px] sm:w-[190px]">
        <Polaroid
          {...REAL[0]}
          rotate={-2}
          seal
          tape
          priority
          caption={<MarkerCaption>Maya, 22</MarkerCaption>}
          sizes="190px"
        />
      </div>
    </div>
  );
}

function Pain() {
  const pains = [
    {
      src: "/photos/fade-fake-3.jpg",
      alt: "A corrupted, AI-generated profile photo",
      focal: "50% 35%",
      cap: "it was a bot",
      note: "Not real",
      rot: -3,
    },
    {
      src: "/photos/fade-fake-1.jpg",
      alt: "A computer-generated face used as a fake profile photo",
      focal: "50% 28%",
      cap: "her photos were AI",
      note: "Generated",
      rot: 2,
    },
    {
      src: "/photos/fade-fake-2.jpg",
      alt: "An artificial, over-retouched fake profile photo",
      focal: "50% 25%",
      cap: "3 different people",
      note: "Catfish",
      rot: -1,
    },
  ];
  return (
    <section className="px-5 py-16 sm:py-20 max-w-5xl mx-auto">
      <BoothMeta>The problem</BoothMeta>
      <h2 className="display text-4xl sm:text-5xl mt-2">Half your matches aren&apos;t real.</h2>
      <p className="mt-4 text-lg text-ink/80 max-w-xl">
        Open any dating app and half the people aren&apos;t people. Bots, catfish,
        AI-generated faces. You text for a week before you realize it&apos;s not a
        human. We got tired of it, so we built the app where that can&apos;t happen.
      </p>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
        {pains.map((p, i) => (
          <div key={i} className="fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
            <Polaroid
              src={p.src}
              alt={p.alt}
              focal={p.focal}
              fake
              tape
              note={p.note}
              rotate={p.rot}
              caption={<MarkerCaption>{p.cap}</MarkerCaption>}
              className="max-w-[230px] mx-auto"
              sizes="(max-width: 640px) 70vw, 230px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function Proof() {
  const steps = [
    { t: "Take a live selfie", d: "We check it's you, not a photo of a photo." },
    { t: "A person reviews it", d: "Then you're in. No bot gets past this." },
    { t: "You only see verified people", d: "Bots can't get past step one." },
  ];
  return (
    <section className="px-5 py-16 sm:py-20 max-w-5xl mx-auto">
      <BoothMeta>How it works</BoothMeta>
      <h2 className="display text-4xl sm:text-5xl mt-2">Everyone on here is verified.</h2>
      <div className="mt-10 grid sm:grid-cols-3 gap-5">
        {steps.map((s, i) => (
          <div key={i} className="polaroid p-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="display text-3xl text-verified-red">{i + 1}</span>
              <BoothMeta>Step {i + 1}</BoothMeta>
            </div>
            <h3 className="text-xl font-semibold">{s.t}</h3>
            <p className="text-ink/75 mt-1">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Strip() {
  return (
    <section className="px-5 py-16 sm:py-20 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <BoothMeta>The strip</BoothMeta>
          <h2 className="display text-4xl sm:text-5xl mt-2 text-balance">Your matches, on a strip.</h2>
          <p className="mt-4 text-lg text-ink/80 max-w-md">
            No grid of headshots. Matches show up as a photo-booth strip — one real
            person per frame.
          </p>
        </div>
        <div className="flex items-start justify-center gap-5 sm:gap-8">
          <PhotoStrip
            photos={[REAL[1], REAL[2]]}
            rotate={-3}
            className="w-[145px] sm:w-[168px]"
          />
          <PhotoStrip
            photos={[REAL[3], REAL[0]]}
            rotate={3}
            className="w-[145px] sm:w-[168px] mt-10"
          />
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const people = [
    { ...REAL[0], name: "Maya, 22", rot: -2 },
    { ...REAL[1], name: "Devin, 24", rot: 2 },
    { ...REAL[2], name: "Sof, 21", rot: -1 },
  ];
  return (
    <section className="px-5 py-16 sm:py-20 max-w-5xl mx-auto">
      <BoothMeta>Real people</BoothMeta>
      <h2 className="display text-4xl sm:text-5xl mt-2">Verified one by one.</h2>
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-6">
        {people.map((p, i) => (
          <div key={i} className="fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
            <Polaroid
              src={p.src}
              alt={p.alt}
              focal={p.focal}
              seal
              tape
              rotate={p.rot}
              caption={<MarkerCaption>{p.name}</MarkerCaption>}
              className="max-w-[210px] mx-auto"
              sizes="(max-width: 640px) 45vw, 210px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const qa = [
    ["Is this free?", "Free in beta. There will always be a free tier."],
    ["How do you know I'm real?", "A live selfie and a human review. We don't store your ID."],
    ["What if I'm shy?", "You control who sees your photos. Verifying isn't the same as having a public profile."],
    ["Isn't this just Hinge?", "Hinge lets anyone on. We don't let bots on at all."],
  ];
  return (
    <section className="px-5 py-16 sm:py-20 max-w-3xl mx-auto">
      <BoothMeta>Questions</BoothMeta>
      <h2 className="display text-4xl sm:text-5xl mt-2 mb-8">Good questions.</h2>
      <div className="divide-y divide-ink/10">
        {qa.map(([q, a], i) => (
          <div key={i} className="py-5">
            <p className="font-semibold text-lg">{q}</p>
            <p className="text-ink/75 mt-1">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-5 py-20 max-w-3xl mx-auto text-center">
      <h2 className="display text-5xl sm:text-6xl">Match with people, not bots.</h2>
      <p className="mt-4 text-lg text-ink/80">Join the waitlist. Get verified first.</p>
      <div className="mt-8">
        <WaitlistForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-5 py-10 border-t border-ink/10">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="display text-xl">FADE</span>
        <BoothMeta>Only real people on here.</BoothMeta>
        <BoothMeta>© {new Date().getFullYear()}</BoothMeta>
      </div>
    </footer>
  );
}

function StickyCta() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 p-3 bg-paper/95 backdrop-blur border-t border-ink/10 z-50">
      <a
        href="#top"
        className="block w-full bg-verified-red text-white text-center font-semibold py-3 rounded-md"
      >
        Save my spot
      </a>
    </div>
  );
}
