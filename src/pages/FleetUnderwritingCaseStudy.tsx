import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Info } from 'lucide-react';
import Navigation, { LINKEDIN_URL } from '@/components/Navigation';
import Footer from '@/components/Footer';
import FleetAgentPrototype from '@/components/case-study/FleetAgentPrototype';
import ArchitectureDiagram from '@/components/case-study/ArchitectureDiagram';
import { getPost } from '@/content/blog/posts';

const Section = ({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-24 py-12 sm:py-16 border-t border-border">
    <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">{kicker}</p>
    <h2 className="font-display text-3xl sm:text-4xl font-medium text-foreground mb-6">{title}</h2>
    {children}
  </section>
);

const P = ({ children }: { children: React.ReactNode }) => <p className="text-lg text-foreground/85 leading-relaxed mb-4 max-w-3xl">{children}</p>;

const stack = [
  ['Agent orchestration', 'LangGraph (Python)', 'Explicit state graph: every step, hand-off and retry is visible and testable, which suits a regulated flow.'],
  ['Language and vision models', 'A frontier LLM via API, plus document AI for OCR', 'Reads messy Excel, PDF and scanned schedules in Arabic and English. Swappable behind one interface.'],
  ['Rules and guardrails', 'Versioned rules engine (e.g. JSON rules in Git, evaluated in code)', 'Authority limits and control gates must be deterministic and auditable, never left to the model.'],
  ['Tool access', 'MCP servers behind an API gateway', 'One governed door to policy, rating, claims, CRM and registries. Per-agent permissions, read-only by default.'],
  ['Data and audit', 'PostgreSQL (append-only, hash-chained audit table) and object storage', 'Familiar, cheap to run, and the audit trail can be verified independently.'],
  ['Evaluation and observability', 'LangSmith or MLflow', 'Traces, themed datasets, per-category scoring and the release gate in one place.'],
  ['Underwriter workbench', 'React and TypeScript web app', 'Review queue, side-by-side evidence, approve, amend or refer in one screen.'],
  ['Hosting and security', 'In-region cloud, SSO, encryption, CI/CD', 'Keeps customer data in the region where residency rules require it; every deploy passes the evaluation gate.'],
];

const phases = [
  {
    name: 'Phase 1 · Assist',
    scope: 'Schedule intake and vehicle validation only. Agents prepare a clean schedule and a list of issues; underwriters do everything else.',
    exit: 'Extraction and validation scores meet the agreed bar on real and simulated schedules for every category.',
  },
  {
    name: 'Phase 2 · Augment',
    scope: 'Add claims experience, pricing drafts and routing. The agent recommends; the underwriter accepts or overrides, and overrides are tracked.',
    exit: 'Override rate is low and stable, and no boundary test has regressed across several releases.',
  },
  {
    name: 'Phase 3 · Decide within limits',
    scope: 'Let the agent issue standard mid-term additions on leasing accounts within terms agreed at inception, with post-issue sampling.',
    exit: 'Signed authority, a tested kill switch, and sampling results reviewed by underwriting and compliance.',
  },
];

const risks = [
  ['The model misreads a schedule row', 'Per-field confidence, registry cross-checks, and low-confidence fields verified by a person before pricing.'],
  ['The agent oversteps its authority', 'Deterministic limits and control gates outside the model; adverse decisions always go to a person.'],
  ['Quality drops after a model or prompt change', 'Release gate on themed datasets; any boundary regression blocks the change.'],
  ['Results drift in live use', 'Monitoring on loss ratio, overrides and referrals, with a kill switch a named person can use immediately.'],
  ['Customer data leaves the region', 'In-region hosting, data minimisation in prompts, and no training on customer data.'],
  ['Underwriters do not trust it', 'They own the rubric, see the evidence behind every draft, and can override anything.'],
];

const measures = [
  'Time from RFQ to quote',
  'Share of schedule rows validated without manual edits',
  'Underwriter override and referral-overturn rates',
  'Endorsement error rate on leasing additions',
  'Loss ratio by cohort for agent-assisted accounts',
];

const FleetUnderwritingCaseStudy = () => {
  useEffect(() => {
    document.title = 'Case study: AI agents for fleet underwriting | Sanjay Khan';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" /> All projects
          </Link>

          {/* Hero */}
          <header className="pb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">Concept case study · Corporate motor underwriting</p>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-tight text-foreground mb-6 max-w-4xl">
              A team of AI agents for fleet and leasing underwriting
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mb-8">
              How I would design, build and govern agents that take the swivel-chair data work off underwriters, while every decision stays inside written limits
              and on the record.
            </p>
            <div className="grid sm:grid-cols-4 gap-4 max-w-4xl mb-8">
              {[
                ['My role', 'Concept, design and prototype'],
                ['Domain', 'Corporate motor: fleet and leasing'],
                ['Prototype', 'Interactive, synthetic data'],
                ['Stack', 'LangGraph, MCP, PostgreSQL, React'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-xs text-muted-foreground mb-1">{k}</p>
                  <p className="text-sm font-medium text-foreground">{v}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#prototype" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:bg-primary transition-colors">
                Try the prototype <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#architecture" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary">
                See the architecture
              </a>
            </div>
            <div className="mt-8 flex gap-3 rounded-xl border border-border bg-muted/40 p-4 max-w-3xl text-sm text-muted-foreground">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
              <p>
                This is a concept, not a description of a live system at any company. All accounts, vehicles, rates and figures in the prototype are invented. The
                design draws on my experience with corporate motor underwriting, rating and pricing engines, and policy admin systems.
              </p>
            </div>
          </header>

          <Section id="problem" kicker="01 · The problem" title="Underwriting time goes into data, not judgment">
            <P>
              A broker sends a request for quotation with a fleet schedule: an Excel file with hundreds or thousands of vehicles, columns named differently every
              time, missing values and repeated chassis numbers. Someone cleans it by hand, pulls the loss history, rates it, checks it against guidelines and refers
              it if it is over authority. For leasing clients, new vehicles arrive every week and each becomes an endorsement keyed in by hand.
            </P>
            <P>
              The goal is not to replace the underwriter. It is to move the data work to agents, keep the underwriter on the decisions that need judgment, and be
              able to prove what happened on every account.
            </P>
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              {[
                ['Speed', 'Quotes and endorsements without days of re-keying.'],
                ['Control', 'Written limits the agent cannot cross, checked in code, not left to the model.'],
                ['Evidence', 'A tamper-evident record of every step, linked to outcomes.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-border bg-card p-5">
                  <p className="font-semibold text-foreground mb-1">{t}</p>
                  <p className="text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="prototype" kicker="02 · Live prototype" title="Run the agents on a sample account">
            <P>
              Choose one of three fictional accounts and run the agents. Watch each specialist work, see which limits and triggers apply, then make the call as the
              underwriter. Try the kill switch to see every case go back to a person.
            </P>
            <div className="mt-6">
              <FleetAgentPrototype />
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              The prototype runs entirely in your browser with scripted agent outputs, so it shows the flow and the controls rather than a live AI model.
            </p>
          </Section>

          <Section id="design" kicker="03 · System design" title="Specialists prepare, the underwriter decides">
            <P>
              A supervisor coordinates five specialist agents, each with one job and a narrow set of tools: schedule intake, vehicle validation, claims experience,
              guidelines and pricing, and quality review. The supervisor assembles one underwriting pack. When specialists disagree, it does not pick a winner; it
              sends the case to a person.
            </P>
            <img src="/blog/fleet-underwriting-part-1/2-agent-design.png" alt="Agent design: a supervisor, five specialist agents, and the underwriter as the decision point" className="w-full max-w-3xl rounded-xl border border-border bg-white my-6" loading="lazy" />
            <P>
              Routing follows a fixed order. Control gates run first, then escalation triggers, then authority limits and boundary zones. Only cases that pass all
              three reach the confidence tiers, so a confident agent still cannot skip a hard check.
            </P>
            <img src="/blog/fleet-underwriting-part-1/3-routing-and-limits.png" alt="Routing: control gates, escalation triggers and authority limits come before confidence tiers" className="w-full max-w-3xl rounded-xl border border-border bg-white my-6" loading="lazy" />
          </Section>

          <Section id="architecture" kicker="04 · Architecture" title="An agent layer beside the core, not inside it">
            <P>
              The agents never write to core systems directly. They reach policy admin, rating, claims, CRM and registries through one governed gateway, and the
              limits sit in a deterministic rules layer the model cannot change. Because the layer sits outside the core, it survives a core replacement.
            </P>
            <div className="my-8">
              <ArchitectureDiagram />
            </div>
          </Section>

          <Section id="stack" kicker="05 · Technical stack" title="Proven, replaceable components">
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">Layer</th>
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">Choice</th>
                    <th className="text-left font-medium text-muted-foreground px-4 py-3">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {stack.map(([layer, choice, why]) => (
                    <tr key={layer} className="border-t border-border align-top">
                      <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">{layer}</td>
                      <td className="px-4 py-3 text-foreground">{choice}</td>
                      <td className="px-4 py-3 text-muted-foreground">{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="governance" kicker="06 · Testing and governance" title="The agent we ship is the agent we test">
            <P>
              Real anonymised schedules and simulated accounts run through the same agent that goes live. Results are scored by category, never averaged, against a
              rubric owned by underwriting, actuarial and compliance. Any regression on a boundary test blocks the release.
            </P>
            <img src="/blog/fleet-underwriting-part-2/1-eval-loop.png" alt="Evaluation loop with a business-owned rubric and a release gate" className="w-full max-w-3xl rounded-xl border border-border bg-white my-6" loading="lazy" />
            <P>
              Every decision leaves a six-step record, from the request to the core-system write, with the human approver named. Records are linked to outcomes such as
              loss ratio at renewal and overturned referrals, and a named person can switch autonomy off at any time.
            </P>
            <img src="/blog/fleet-underwriting-part-2/2-audit-trail.png" alt="Audit trail of one decision, linked to outcomes, with a kill switch" className="w-full max-w-3xl rounded-xl border border-border bg-white my-6" loading="lazy" />
          </Section>

          <Section id="delivery" kicker="07 · Delivery" title="Three phases, each with an exit test">
            <div className="grid md:grid-cols-3 gap-4">
              {phases.map((p, i) => (
                <div key={p.name} className="rounded-xl border border-border bg-card p-5 flex flex-col">
                  <p className="text-sm font-semibold text-primary mb-2">{p.name}</p>
                  <p className="text-foreground mb-4">{p.scope}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 mt-auto">Move on when</p>
                  <p className="text-sm text-muted-foreground">{p.exit}</p>
                  {i < phases.length - 1 && <span className="sr-only">then</span>}
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">What I would measure</h3>
                <ul className="space-y-2">
                  {measures.map((m) => (
                    <li key={m} className="flex gap-3 text-foreground/85">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Risks and how the design handles them</h3>
                <dl className="space-y-3">
                  {risks.map(([r, m]) => (
                    <div key={r}>
                      <dt className="font-medium text-foreground">{r}</dt>
                      <dd className="text-muted-foreground">{m}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Section>

          <section className="py-12 border-t border-border">
            <div className="rounded-2xl bg-foreground text-background p-6 sm:p-10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm opacity-70 mb-2">
                  <BookOpen className="w-4 h-4" /> Read the full thinking
                </p>
                <p className="font-display text-2xl sm:text-3xl">Agentic AI in Insurance: Practical Use Cases</p>
                <p className="opacity-70 mt-2">A two-part series on designing and testing this agent.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                {getPost('corporate-motor-underwriting-ai-agents') ? (
                  <Link to="/blog/corporate-motor-underwriting-ai-agents" className="rounded-full bg-background text-foreground px-5 py-2.5 text-sm font-medium text-center hover:bg-primary hover:text-white transition-colors">
                    Part 1: The design
                  </Link>
                ) : (
                  <span className="rounded-full bg-background/10 px-5 py-2.5 text-sm text-center opacity-80">Part 1 publishes 12 December</span>
                )}
                {getPost('testing-ai-underwriting-agents') ? (
                  <Link to="/blog/testing-ai-underwriting-agents" className="rounded-full border border-background/40 px-5 py-2.5 text-sm font-medium text-center hover:bg-background/10 transition-colors">
                    Part 2: Testing and governance
                  </Link>
                ) : (
                  <span className="rounded-full border border-background/20 px-5 py-2.5 text-sm text-center opacity-80">Part 2 publishes 19 December</span>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Want to talk about agentic AI in underwriting?{' '}
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Connect on LinkedIn
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FleetUnderwritingCaseStudy;
