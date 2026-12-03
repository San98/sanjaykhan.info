import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Mail, ShieldCheck, Database, Workflow, Network } from 'lucide-react';
import Navigation, { LINKEDIN_URL } from '@/components/Navigation';
import Footer from '@/components/Footer';

const profileImage = '/sanjay-khan.jpg';

const stats = [
  { value: '10+', label: 'years in general insurance' },
  { value: '45%', label: 'fewer false positives in claims fraud detection' },
  { value: '5', label: 'lines of business: Motor, Health, Travel, Cyber, Med-Mal' },
  { value: '24', label: 'lines of business on the Reliance General rating engine I modelled' },
];

const highlights = [
  {
    icon: ShieldCheck,
    title: 'AI-driven claims fraud detection',
    body: 'Led the replacement of a legacy fraud system (FRISS) with an AI-driven platform, cutting false positives by 45%.',
  },
  {
    icon: Network,
    title: 'Core system modernization',
    body: 'Took Motor from a legacy core system to a new Policy Administration System, from proof of concept through go-live.',
  },
  {
    icon: Database,
    title: 'Enterprise master data',
    body: 'Led a company-wide MDM platform giving one consistent view of data across insurance lines and operational systems.',
  },
  {
    icon: Workflow,
    title: 'Rating & distribution',
    body: 'Integrated iFoundry and FICO Blaze rating with web, agents, aggregators, bancassurance, leasing and government platforms.',
  },
];

const experience = [
  {
    period: '2021 – Present',
    role: 'Product Manager, Motor',
    company: 'Al Rajhi Takaful',
    place: 'Riyadh',
  },
  {
    period: '2016 – 2021',
    role: 'Business Analyst',
    company: 'ValueMomentum (clients: Reliance General, ICICI Lombard)',
    place: 'Hyderabad',
  },
];

const expertise = [
  'Core system modernization',
  'Digital transformation',
  'Insurance product lifecycle',
  'Pricing & underwriting systems',
  'Claims & fraud analytics',
  'Policy administration (Duck Creek, Guidewire)',
  'Rating engines (iFoundry, FICO Blaze)',
  'Digital & partner distribution',
  'GenAI process automation',
  'Regulatory alignment (KSA)',
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <header className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.4fr_1fr] gap-14 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-primary mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Open to product & InsurTech leadership roles
            </p>
            <h1 className="text-4xl sm:text-6xl font-medium leading-[1.05] text-foreground mb-6">
              I build insurance products that work, from pricing engine to customer channel.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
              I'm Sanjay Khan, a product manager with 10+ years in general insurance, focused on
              <strong className="text-foreground font-medium"> core system modernization</strong> and
              <strong className="text-foreground font-medium"> digital transformation</strong>. I lead motor products
              at Al Rajhi Takaful in Riyadh, where I've moved Motor onto a new policy administration system,
              digitised sales and claims journeys, and delivered AI fraud detection.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition-opacity"
              >
                View resume <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 font-medium text-foreground hover:border-foreground/40 transition-colors"
              >
                Get in touch
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" /> Riyadh, Saudi Arabia</span>
              <a href="mailto:snj.khan@gmail.com" className="inline-flex items-center gap-2 hover:text-foreground">
                <Mail className="w-4 h-4" /> snj.khan@gmail.com
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-64 sm:w-80 lg:w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-primary opacity-90 rotate-3" />
            <img
              src={profileImage}
              alt="Portrait of Sanjay Khan"
              className="relative w-full aspect-[4/5] object-cover rounded-[1.75rem] border-4 border-background"
            />
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="border-y border-border bg-card">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl sm:text-5xl text-primary mb-2">{s.value}</div>
              <div className="text-sm text-muted-foreground leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">Selected work</p>
            <h2 className="text-3xl sm:text-4xl font-medium text-foreground">
              Programmes I've led at Al Rajhi Takaful
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((h) => (
              <article key={h.title} className="rounded-2xl border border-border bg-card p-8 shadow-elegant">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <h.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-medium text-foreground mb-3">{h.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{h.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience + expertise */}
      <section className="py-24 bg-secondary/60 border-y border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">Experience</p>
            <h2 className="text-3xl font-medium text-foreground mb-10">Where I've worked</h2>
            <ol className="relative border-l border-foreground/15 space-y-10">
              {experience.map((e) => (
                <li key={e.role} className="pl-8 relative">
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary" />
                  <p className="text-sm text-muted-foreground mb-1">{e.period} · {e.place}</p>
                  <h3 className="text-xl font-medium text-foreground">{e.role}</h3>
                  <p className="text-muted-foreground">{e.company}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-6">
              <Link to="/story" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
                Read it as a comic <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/resume" className="inline-flex items-center gap-2 text-muted-foreground font-medium hover:text-foreground hover:gap-3 transition-all">
                Full resume <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">Expertise</p>
            <h2 className="text-3xl font-medium text-foreground mb-10">What I bring</h2>
            <div className="flex flex-wrap gap-3">
              {expertise.map((x) => (
                <span key={x} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground">
                  {x}
                </span>
              ))}
            </div>
            <div className="mt-10 rounded-2xl bg-card border border-border p-6">
              <p className="text-sm font-medium text-foreground mb-2">Certifications</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                CII Award in General Insurance (W01) · CII Insurance Underwriting Process (IF3) ·
                Insurance Foundations Professional, Financial Academy KSA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Automation teaser */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">Side projects</p>
            <h2 className="text-3xl sm:text-4xl font-medium text-foreground mb-5">
              Hands-on with AI automation
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Outside my day job I build n8n workflows that apply generative AI to insurance operations,
              including claims intake, fraud triage with image analysis, and document screening.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 font-medium hover:bg-primary transition-colors"
            >
              See the workflows <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <img
            src="/lovable-uploads/21fcc2e6-bcf3-4c48-bbb0-90ece3de4286.png"
            alt="Fraud analysis automation workflow in n8n"
            className="w-full rounded-2xl border border-border shadow-elegant"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-gradient-primary text-white px-8 py-14 sm:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-medium mb-3">Let's talk.</h2>
              <p className="text-white/80 text-lg max-w-xl">
                Open to product management and InsurTech leadership roles in Saudi Arabia, and to
                conversations about insurance digital transformation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:snj.khan@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-6 py-3 font-medium hover:bg-white/90">
                <Mail className="w-4 h-4" /> Email me
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-medium hover:bg-white/10">
                LinkedIn <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
