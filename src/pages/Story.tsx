import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navigation, { LINKEDIN_URL } from '@/components/Navigation';
import Footer from '@/components/Footer';

const profileImage = '/sanjay-khan.jpg';

type Chapter = {
  year: string;
  chapter: string;
  title: string;
  caption: string;
  bubble?: string;
  sfx?: string;
  color: string; // panel background
  art: ReactNode;
};

/* ---------- Small comic "art" pieces (pure SVG, no external assets) ---------- */

const Ink = ({ children, viewBox = '0 0 200 140' }: { children: ReactNode; viewBox?: string }) => (
  <svg viewBox={viewBox} className="w-full h-full" stroke="#111" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true">
    {children}
  </svg>
);

const GradCap = () => (
  <Ink>
    <path d="M30 70 L100 40 L170 70 L100 100 Z" fill="#111" />
    <path d="M60 84 V112 Q100 132 140 112 V84" fill="#fff" />
    <path d="M170 70 V104" />
    <circle cx="170" cy="108" r="6" fill="#f5c400" />
    <path d="M18 30 l10 6 M182 26 l-10 8 M100 14 v12" />
  </Ink>
);

const Documents = () => (
  <Ink>
    <rect x="40" y="22" width="80" height="100" rx="4" fill="#fff" transform="rotate(-8 80 72)" />
    <rect x="80" y="18" width="80" height="100" rx="4" fill="#fff" />
    <path d="M94 42 h52 M94 58 h52 M94 74 h36 M94 90 h46" />
    <circle cx="150" cy="104" r="14" fill="#22c55e" />
    <path d="M143 104 l5 5 l9 -10" stroke="#fff" />
  </Ink>
);

const Engine = () => (
  <Ink>
    <circle cx="80" cy="72" r="34" fill="#fff" />
    <circle cx="80" cy="72" r="12" fill="#111" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <rect key={a} x="74" y="28" width="12" height="14" fill="#111" transform={`rotate(${a} 80 72)`} />
    ))}
    <circle cx="140" cy="48" r="20" fill="#fff" />
    <circle cx="140" cy="48" r="6" fill="#111" />
    <text x="122" y="120" fontSize="26" fill="#111" stroke="none" fontFamily="Bangers, Impact, sans-serif">×24</text>
  </Ink>
);

const Plane = () => (
  <Ink>
    <path d="M14 112 Q100 40 186 30" strokeDasharray="8 10" />
    <path d="M120 46 l40 -10 l14 4 l-12 8 l-38 8 z" fill="#fff" />
    <path d="M140 42 l-6 -18 l10 0 l14 16" fill="#fff" />
    <text x="14" y="134" fontSize="18" stroke="none" fill="#111" fontFamily="Bangers, Impact, sans-serif">HYDERABAD</text>
    <text x="120" y="134" fontSize="18" stroke="none" fill="#111" fontFamily="Bangers, Impact, sans-serif">RIYADH</text>
  </Ink>
);

const PricingEngine = () => (
  <Ink>
    <rect x="10" y="50" width="50" height="46" fill="#9ca3af" />
    <path d="M18 62 h34 M18 74 h34 M18 86 h22" />
    <path d="M20 44 l4 -10 M44 44 l-2 -12" />
    <text x="14" y="118" fontSize="16" fill="#111" stroke="none" fontFamily="Bangers, Impact, sans-serif">LEGACY</text>
    <path d="M70 73 h30" strokeWidth={8} />
    <path d="M94 59 l14 14 l-14 14" strokeWidth={8} />
    <circle cx="152" cy="68" r="30" fill="#fff" />
    <circle cx="152" cy="68" r="10" fill="#0d9488" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <rect key={a} x="146" y="30" width="12" height="12" fill="#111" transform={`rotate(${a} 152 68)`} />
    ))}
    <text x="122" y="122" fontSize="16" fill="#111" stroke="none" fontFamily="Bangers, Impact, sans-serif">IFOUNDRY</text>
    <path d="M186 22 l6 -8 M190 36 l8 -2" />
  </Ink>
);

const Migration = () => (
  <Ink>
    <rect x="14" y="40" width="56" height="64" fill="#9ca3af" />
    <path d="M22 56 h40 M22 72 h40 M22 88 h40" />
    <path d="M80 72 h40" strokeWidth={8} />
    <path d="M112 56 l16 16 l-16 16" strokeWidth={8} fill="none" />
    <rect x="134" y="34" width="56" height="76" rx="6" fill="#fff" />
    <path d="M146 54 h32 M146 70 h32 M146 86 h20" stroke="#0d9488" />
    <path d="M28 30 l6 -10 M50 28 l-2 -12" />
  </Ink>
);

const Magnifier = () => (
  <Ink>
    <circle cx="86" cy="62" r="40" fill="#fff" />
    <path d="M114 92 L160 130" strokeWidth={14} />
    <path d="M66 50 l16 16 M82 50 l-16 16" stroke="#dc2626" strokeWidth={6} />
    <path d="M90 70 l8 8 l16 -18" stroke="#16a34a" strokeWidth={6} />
  </Ink>
);

const Database = () => (
  <Ink>
    <ellipse cx="100" cy="34" rx="46" ry="14" fill="#fff" />
    <path d="M54 34 V106 Q100 128 146 106 V34" fill="#fff" />
    <path d="M54 58 Q100 80 146 58 M54 82 Q100 104 146 82" />
    <path d="M14 30 h24 M14 70 h24 M14 110 h24 M162 30 h24 M162 70 h24 M162 110 h24" />
  </Ink>
);

const Channels = () => (
  <Ink>
    <circle cx="100" cy="70" r="22" fill="#111" />
    <text x="100" y="77" textAnchor="middle" fontSize="18" fill="#fff" stroke="none" fontFamily="Bangers, Impact, sans-serif">RATE</text>
    {[
      [30, 24], [170, 24], [20, 76], [180, 76], [44, 122], [156, 122],
    ].map(([x, y], i) => (
      <g key={i}>
        <path d={`M100 70 L${x} ${y}`} />
        <circle cx={x} cy={y} r="12" fill="#fff" />
      </g>
    ))}
  </Ink>
);

const Robot = () => (
  <Ink>
    <rect x="60" y="34" width="80" height="62" rx="10" fill="#fff" />
    <circle cx="84" cy="62" r="8" fill="#111" />
    <circle cx="116" cy="62" r="8" fill="#111" />
    <path d="M86 82 h28" />
    <path d="M100 34 V18" />
    <circle cx="100" cy="14" r="6" fill="#f43f5e" />
    <path d="M60 64 H40 M140 64 h20" />
    <rect x="72" y="100" width="56" height="28" rx="6" fill="#fff" />
    <path d="M24 40 q-8 24 0 48 M176 40 q8 24 0 48" />
  </Ink>
);

const Mountain = () => (
  <Ink>
    <path d="M10 128 L70 46 L100 86 L130 30 L190 128 Z" fill="#fff" />
    <path d="M130 30 V6" />
    <path d="M130 8 h26 l-8 8 l8 8 h-26" fill="#f43f5e" />
    <circle cx="44" cy="30" r="12" fill="#f5c400" />
  </Ink>
);

/* ---------- Story content (facts from the resume) ---------- */

const chapters: Chapter[] = [
  {
    year: '2014',
    chapter: 'Chapter 1',
    title: 'The engineer',
    caption: 'It starts with a B.Tech in Civil Engineering from IIIT-Nuzvid (RGUKT). Structures, loads, risk… useful training for what came next.',
    bubble: 'Everything is a system. Even risk.',
    color: '#fde68a',
    art: <GradCap />,
  },
  {
    year: '2016',
    chapter: 'Chapter 2',
    title: 'Enter insurance',
    caption: 'Joins ValueMomentum in Hyderabad as a Business Analyst. First mission: ICICI Lombard, with 7 lines of business and 40 products to support.',
    bubble: 'BRDs, BRS, UAT… bring it on!',
    sfx: 'CLICK!',
    color: '#bae6fd',
    art: <Documents />,
  },
  {
    year: 'Mission',
    chapter: 'Chapter 3',
    title: 'Master of the rating engine',
    caption: 'For Reliance General, models premium logic in the iFoundry rating engine across 24 lines of business: Motor, Health, Marine and more.',
    sfx: 'WHIRR!',
    color: '#ddd6fe',
    art: <Engine />,
  },
  {
    year: '2021',
    chapter: 'Chapter 4',
    title: 'A new city',
    caption: 'Moves to Riyadh to become Product Manager for Motor at Al Rajhi Takaful. Bigger stage, bigger stakes.',
    bubble: 'Riyadh, here we go!',
    sfx: 'WHOOSH!',
    color: '#fecaca',
    art: <Plane />,
  },
  {
    year: 'Mission',
    chapter: 'Chapter 5',
    title: 'Rebuilding the pricing engine',
    caption: 'First big mission in Riyadh, and a critical one: modernizing the legacy pricing engine onto the advanced iFoundry rating platform, the system every motor quote depends on.',
    bubble: 'Every quote runs through this. No pressure!',
    sfx: 'VROOM!',
    color: '#fef08a',
    art: <PricingEngine />,
  },
  {
    year: 'Mission',
    chapter: 'Chapter 6',
    title: 'Out with the legacy core',
    caption: 'Takes Motor from a legacy core system to a new Policy Administration System, from proof of concept all the way to go-live.',
    sfx: 'KA-CHUNK!',
    color: '#a7f3d0',
    art: <Migration />,
  },
  {
    year: 'Mission',
    chapter: 'Chapter 7',
    title: 'The fraud hunt',
    caption: 'Replaces the legacy FRISS fraud system with an AI-driven platform. Result: 45% fewer false positives, so genuine customers get through faster.',
    bubble: 'Minus 45% false alarms!',
    sfx: 'POW!',
    color: '#fed7aa',
    art: <Magnifier />,
  },
  {
    year: 'Mission',
    chapter: 'Chapter 8',
    title: 'One source of truth',
    caption: 'Leads the enterprise Master Data Management platform, so every line of business and system sees the same, accurate data.',
    color: '#bfdbfe',
    art: <Database />,
  },
  {
    year: 'Mission',
    chapter: 'Chapter 9',
    title: 'Everywhere customers are',
    caption: 'Wires iFoundry and FICO Blaze rating into web sales, agent portals, aggregators, bancassurance, leasing partners and government platforms.',
    sfx: 'ZAP!',
    color: '#fbcfe8',
    art: <Channels />,
  },
  {
    year: 'After hours',
    chapter: 'Chapter 10',
    title: 'Building with AI',
    caption: 'Off the clock he builds n8n workflows that put generative AI to work on claims intake, fraud triage and document screening.',
    bubble: 'What if the robot reads the claim form?',
    color: '#e9d5ff',
    art: <Robot />,
  },
];

/* ---------- Reveal-on-scroll wrapper ---------- */

const Reveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${shown ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-10'}`}
    >
      {children}
    </div>
  );
};

/* ---------- Panel ---------- */

const Panel = ({ c, index }: { c: Chapter; index: number }) => {
  const tilt = index % 2 === 0 ? 'lg:-rotate-[0.6deg]' : 'lg:rotate-[0.6deg]';
  return (
    <article className={`comic-panel relative ${tilt}`} style={{ background: c.color }}>
      <div className="halftone absolute inset-0 pointer-events-none" />
      <div className="relative grid sm:grid-cols-[1fr_1.1fr] gap-0">
        <div className="relative h-48 sm:h-auto sm:min-h-[260px] border-b-4 sm:border-b-0 sm:border-r-4 border-black p-6 flex items-center justify-center">
          <div className="w-full max-w-[220px] aspect-[200/140]">{c.art}</div>
          {c.sfx && <span className="comic-sfx absolute top-3 right-3">{c.sfx}</span>}
        </div>
        <div className="p-5 sm:p-6 flex flex-col">
          <div className="comic-caption self-start mb-4">{c.chapter} · {c.year}</div>
          <h3 className="comic-title text-3xl sm:text-4xl mb-3">{c.title}</h3>
          <p className="comic-body text-[15px] leading-relaxed text-black/85">{c.caption}</p>
          {c.bubble && (
            <div className="comic-bubble mt-5 self-start">{c.bubble}</div>
          )}
        </div>
      </div>
    </article>
  );
};

/* ---------- Page ---------- */

const Story = () => {
  return (
    <div className="min-h-screen bg-[#fffaf0]">
      <Navigation />

      {/* Cover */}
      <header className="pt-28 pb-14 sm:pt-32">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="comic-panel relative bg-[#facc15] overflow-hidden">
              <div className="halftone absolute inset-0 pointer-events-none" />
              <div className="relative grid md:grid-cols-[1.2fr_1fr] items-stretch">
                <div className="p-7 sm:p-10 flex flex-col justify-center">
                  <div className="comic-caption self-start mb-5">Issue #1 · A true story</div>
                  <h1 className="comic-title text-5xl sm:text-7xl leading-[0.95] mb-5">
                    The Insurance<br />Product Manager
                  </h1>
                  <p className="comic-body text-lg text-black/85 max-w-md">
                    From civil engineering in India to building motor insurance products in Riyadh.
                    Ten years, ten chapters. Scroll down!
                  </p>
                </div>
                <div className="relative border-t-4 md:border-t-0 md:border-l-4 border-black h-[min(calc(100vw-48px),560px)] md:h-auto md:min-h-[320px]">
                  <img src={profileImage} alt="Sanjay Khan" className="comic-photo absolute inset-0 w-full h-full object-cover object-[center_30%]" />
                  <div className="comic-bubble absolute top-5 left-5 max-w-[70%]">Hi, I'm Sanjay!</div>
                  <span className="comic-sfx absolute bottom-5 right-5 text-4xl">10+ YRS!</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Timeline */}
      <main className="pb-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 relative">
          <div className="absolute left-[38px] sm:left-[46px] top-0 bottom-0 w-1.5 bg-black rounded-full hidden md:block" aria-hidden="true" />
          <ol className="space-y-10 sm:space-y-12">
            {chapters.map((c, i) => (
              <li key={c.title} className="md:pl-24 relative">
                <div className="hidden md:flex absolute left-0 top-6 w-[82px] sm:w-[98px] justify-center" aria-hidden="true">
                  <span className="comic-year">{c.year === 'Mission' || c.year === 'After hours' ? '★' : c.year}</span>
                </div>
                <Reveal delay={60}>
                  <Panel c={c} index={i} />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </main>

      {/* To be continued */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="comic-panel relative bg-[#0f172a] text-white overflow-hidden">
              <div className="halftone halftone-light absolute inset-0 pointer-events-none" />
              <div className="relative grid md:grid-cols-[1fr_1.3fr] items-center">
                <div className="h-48 md:h-full p-6 bg-[#38bdf8] border-b-4 md:border-b-0 md:border-r-4 border-black flex items-center justify-center">
                  <div className="w-full max-w-[220px] aspect-[200/140]"><Mountain /></div>
                </div>
                <div className="p-7 sm:p-10">
                  <div className="comic-caption self-start mb-4 inline-block">Chapter 11 · Next</div>
                  <h2 className="comic-title text-4xl sm:text-5xl text-[#facc15] mb-4">To be continued…</h2>
                  <p className="comic-body text-lg text-white/85 mb-7">
                    The next chapter: leading product and digital insurance in Saudi Arabia.
                    Want to be in it? Let's talk.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to="/contact" className="comic-btn bg-[#facc15] text-black">
                      Get in touch <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="comic-btn bg-white text-black">
                      LinkedIn
                    </a>
                    <Link to="/resume" className="comic-btn bg-white text-black">
                      Plain-text resume
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Story;
