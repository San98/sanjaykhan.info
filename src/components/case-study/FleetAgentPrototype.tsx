import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  FileSpreadsheet,
  Gauge,
  History,
  Loader2,
  Play,
  Power,
  RotateCcw,
  ScrollText,
  ShieldCheck,
  Tags,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AUTHORITY,
  BASE_RATES,
  SCENARIOS,
  Scenario,
  VehicleRow,
  pct,
  sar,
} from '@/content/case-studies/fleetScenarios';

type StepId = 'intake' | 'validation' | 'claims' | 'pricing' | 'routing' | 'decision';
type StepStatus = 'waiting' | 'running' | 'done' | 'skipped';
type AuditEntry = { at: string; actor: string; action: string; hash: string };

const STEPS: { id: StepId; title: string; agent: string; icon: typeof FileSpreadsheet }[] = [
  { id: 'intake', title: 'Schedule intake', agent: 'Intake agent', icon: FileSpreadsheet },
  { id: 'validation', title: 'Vehicle validation', agent: 'Validation agent', icon: ShieldCheck },
  { id: 'claims', title: 'Claims experience', agent: 'Claims agent', icon: History },
  { id: 'pricing', title: 'Guidelines and pricing', agent: 'Pricing agent', icon: Tags },
  { id: 'routing', title: 'Limits and routing', agent: 'Supervisor', icon: Gauge },
  { id: 'decision', title: 'Decision and audit trail', agent: 'Underwriter', icon: UserCheck },
];

// ---------- derived logic (all illustrative) ----------

type RowCheck = { row: VehicleRow; issues: string[]; notes: string[] };

const checkRows = (s: Scenario): RowCheck[] => {
  const seen = new Map<string, number>();
  s.rows.forEach((r) => seen.set(r.chassis, (seen.get(r.chassis) ?? 0) + 1));
  return s.rows.map((row) => {
    const issues: string[] = [];
    const notes: string[] = [];
    if ((seen.get(row.chassis) ?? 0) > 1) issues.push('Duplicate chassis number');
    const gap = Math.abs(row.declaredValue - row.marketValue) / row.marketValue;
    if (gap > AUTHORITY.valueTolerance) issues.push(`Declared value ${(row.declaredValue / row.marketValue).toFixed(1)}× market`);
    if (BASE_RATES[row.category] === null) issues.push(`${row.category}: outside appetite`);
    if (!row.registryMatch) issues.push('Registry conflict on model year');
    if (row.extractionConfidence < 0.8) {
      if (row.verified) notes.push('Low-confidence read, confirmed by registry');
      else issues.push('Low-confidence read, not yet verified');
    }
    return { row, issues, notes };
  });
};

const lossStats = (s: Scenario) => {
  if (!s.lossHistory) return null;
  const premium = s.lossHistory.reduce((a, y) => a + y.premium, 0);
  const claims = s.lossHistory.reduce((a, y) => a + y.claims, 0);
  const lr = claims / premium;
  const largest = Math.max(...s.lossHistory.map((y) => y.largestClaim));
  const credibility = s.fleetSize >= AUTHORITY.experienceRatingFrom ? Math.min(1, s.fleetSize / 100) : 0;
  const modifier = 1 + credibility * (lr / AUTHORITY.targetLossRatio - 1);
  const burningCost = claims / (s.fleetSize * s.lossHistory.length);
  return { premium, claims, lr, largest, credibility, modifier, burningCost };
};

const priceRows = (s: Scenario) => {
  const stats = lossStats(s);
  const modifier = stats?.modifier ?? 1;
  const months = s.remainingMonths ?? 12;
  return s.rows.map((row) => {
    const rate = BASE_RATES[row.category];
    if (rate === null) return { row, rate: null, premium: null };
    const annual = Math.max(row.declaredValue * rate * modifier, AUTHORITY.minPremiumPerVehicle);
    return { row, rate, premium: (annual * months) / 12 };
  });
};

const route = (s: Scenario, killSwitch: boolean) => {
  const stats = lossStats(s);
  const maxValue = Math.max(...s.rows.map((r) => r.declaredValue));
  const authority =
    s.transaction === 'Mid-term addition'
      ? [{ name: 'Each vehicle within the agreed value cap (SAR 250,000)', pass: maxValue <= 250_000 }]
      : [
          { name: `Fleet size within ${AUTHORITY.maxVehicles} vehicles`, pass: s.fleetSize <= AUTHORITY.maxVehicles },
          { name: `Single vehicle value within ${sar(AUTHORITY.maxSingleValue)}`, pass: maxValue <= AUTHORITY.maxSingleValue },
          { name: `3-year loss ratio within ${pct(AUTHORITY.maxLossRatio)}`, pass: (stats?.lr ?? 0) <= AUTHORITY.maxLossRatio },
          {
            name: `Not in a boundary zone (experience rating starts at ${AUTHORITY.experienceRatingFrom} vehicles)`,
            pass: Math.abs(s.fleetSize - AUTHORITY.experienceRatingFrom) > AUTHORITY.boundaryBand,
          },
        ];
  const gatesFailed = s.gates.filter((g) => !g.pass);
  const triggersFired = s.triggers.filter((t) => t.fired);
  const authorityFailed = authority.filter((a) => !a.pass);
  const c = s.confidence.score;

  let outcome: { kind: 'auto' | 'signoff' | 'targeted' | 'full'; title: string; detail: string };
  if (killSwitch) {
    outcome = { kind: 'full', title: 'Kill switch on: sent to an underwriter', detail: 'Autonomy is switched off, so every case goes to a person regardless of checks or confidence.' };
  } else if (gatesFailed.length || triggersFired.length || authorityFailed.length) {
    outcome = {
      kind: 'full',
      title: 'Routed to an underwriter for full review',
      detail: `${gatesFailed.length} control gate(s) failed, ${triggersFired.length} escalation trigger(s) fired, ${authorityFailed.length} authority limit(s) exceeded. Confidence does not override these.`,
    };
  } else if (s.transaction === 'Mid-term addition') {
    outcome = { kind: 'auto', title: 'Decided within limits: endorsement issued', detail: 'All checks passed under the terms agreed at inception. One in ten auto-issued endorsements is sampled by an underwriter after issue.' };
  } else if (c >= 0.9) {
    outcome = { kind: 'signoff', title: 'Ready for underwriter sign-off', detail: 'High confidence: the underwriter signs off without re-checking every row. The account is sampled after issue.' };
  } else if (c >= 0.6) {
    outcome = { kind: 'targeted', title: 'Targeted review of flagged items', detail: 'Medium confidence: the underwriter reviews only the items the agents flagged.' };
  } else {
    outcome = { kind: 'full', title: 'Full manual underwriting', detail: 'Low confidence: the case goes back to traditional underwriting.' };
  }
  return { authority, gatesFailed, triggersFired, authorityFailed, outcome };
};

const sha256 = async (text: string) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

// ---------- small UI helpers ----------

const Pill = ({ tone, children }: { tone: 'ok' | 'warn' | 'bad' | 'info'; children: React.ReactNode }) => {
  const cls = {
    ok: 'bg-primary/10 text-primary',
    warn: 'bg-accent/10 text-accent',
    bad: 'bg-red-500/10 text-red-700',
    info: 'bg-muted text-muted-foreground',
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${cls}`}>{children}</span>;
};

const Check = ({ pass, children, note }: { pass: boolean; children: React.ReactNode; note?: string }) => (
  <li className="flex gap-2 py-1.5">
    {pass ? <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary shrink-0" /> : <XCircle className="w-4 h-4 mt-0.5 text-red-600 shrink-0" />}
    <span>
      <span className="text-foreground">{children}</span>
      {note && <span className="block text-xs text-muted-foreground">{note}</span>}
    </span>
  </li>
);

const Table = ({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) => (
  <div className="overflow-x-auto rounded-lg border border-border">
    <table className="w-full text-sm">
      <thead className="bg-muted/60">
        <tr>
          {head.map((h) => (
            <th key={h} className="text-left font-medium text-muted-foreground px-3 py-2 whitespace-nowrap">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t border-border align-top">
            {r.map((c, j) => (
              <td key={j} className="px-3 py-2">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ---------- main component ----------

const FleetAgentPrototype = () => {
  const [scenarioId, setScenarioId] = useState<Scenario['id']>('new-business');
  const [killSwitch, setKillSwitch] = useState(false);
  const [status, setStatus] = useState<Record<StepId, StepStatus>>(() => Object.fromEntries(STEPS.map((s) => [s.id, 'waiting'])) as Record<StepId, StepStatus>);
  const [selected, setSelected] = useState<StepId>('intake');
  const [running, setRunning] = useState(false);
  const [decision, setDecision] = useState<string | null>(null);
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const timers = useRef<number[]>([]);
  const stepper = useRef<HTMLOListElement>(null);
  const lastHash = useRef('0'.repeat(64));

  const scenario = SCENARIOS.find((s) => s.id === scenarioId)!;
  const checks = useMemo(() => checkRows(scenario), [scenario]);
  const stats = useMemo(() => lossStats(scenario), [scenario]);
  const prices = useMemo(() => priceRows(scenario), [scenario]);
  const routing = useMemo(() => route(scenario, killSwitch), [scenario, killSwitch]);

  const log = async (actor: string, action: string, seconds: number) => {
    const at = `+${seconds.toFixed(1)}s`;
    const hash = await sha256(lastHash.current + at + actor + action);
    lastHash.current = hash;
    setAudit((a) => [...a, { at, actor, action, hash }]);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStatus(Object.fromEntries(STEPS.map((s) => [s.id, 'waiting'])) as Record<StepId, StepStatus>);
    setSelected('intake');
    setRunning(false);
    setDecision(null);
    setAudit([]);
    lastHash.current = '0'.repeat(64);
  };

  useEffect(() => reset, []); // clear timers on unmount
  useEffect(() => {
    reset();
  }, [scenarioId, killSwitch]); // eslint-disable-line react-hooks/exhaustive-deps

  const summaryFor = (id: StepId): string => {
    const flagged = checks.filter((c) => c.issues.length).length;
    switch (id) {
      case 'intake':
        return `Read ${scenario.rows.length} sample rows of ${scenario.fleetSize}; mapped to standard fields`;
      case 'validation':
        return flagged ? `${flagged} row(s) flagged` : 'All rows validated';
      case 'claims':
        return stats ? `3-year loss ratio ${pct(stats.lr)}` : 'Skipped: terms agreed at inception';
      case 'pricing':
        return `Draft premium ${sar(prices.reduce((a, p) => a + (p.premium ?? 0), 0))} for sample rows`;
      case 'routing':
        return routing.outcome.title;
      default:
        return routing.outcome.kind === 'auto' ? 'Issued within limits' : 'Awaiting underwriter';
    }
  };

  const run = () => {
    reset();
    setRunning(true);
    let t = 0;
    STEPS.forEach((step) => {
      const skip = step.id === 'claims' && !stats;
      timers.current.push(
        window.setTimeout(() => {
          setStatus((s) => ({ ...s, [step.id]: skip ? 'skipped' : 'running' }));
          setSelected(step.id);
        }, t),
      );
      t += skip ? 400 : 900;
      const end = t;
      timers.current.push(
        window.setTimeout(() => {
          setStatus((s) => ({ ...s, [step.id]: skip ? 'skipped' : 'done' }));
          if (step.id !== 'decision') void log(step.agent, summaryFor(step.id), end / 1000);
          if (step.id === 'decision') {
            if (routing.outcome.kind === 'auto') {
              setDecision('Endorsement issued automatically');
              void log('Supervisor', 'Endorsement issued within agreed terms; queued for post-issue sampling', end / 1000 + 0.2);
            }
            setRunning(false);
          }
        }, end - 50),
      );
    });
  };

  const decide = (label: string) => {
    setDecision(label);
    void log('Underwriter (you)', label, 60 + audit.length * 4);
  };

  useEffect(() => {
    const ol = stepper.current;
    const el = ol?.querySelector<HTMLElement>(`[data-step="${selected}"]`);
    if (ol && el && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: el.offsetLeft - 12, behavior: 'smooth' });
  }, [selected]);

  const anyStarted = Object.values(status).some((s) => s !== 'waiting');
  const current = STEPS.find((s) => s.id === selected)!;

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
      {/* Controls */}
      <div className="p-4 sm:p-6 border-b border-border bg-muted/30">
        <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Sample accounts">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === scenarioId}
              onClick={() => setScenarioId(s.id)}
              disabled={running}
              className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                s.id === scenarioId ? 'bg-foreground text-background border-foreground' : 'bg-background text-foreground border-border hover:border-primary'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end gap-4 justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">{scenario.account}</p>
            <p className="text-sm text-muted-foreground">{scenario.summary}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setKillSwitch((k) => !k)}
              disabled={running}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium whitespace-nowrap ${
                killSwitch ? 'border-red-600 text-red-700 bg-red-500/10' : 'border-border text-muted-foreground'
              }`}
              aria-pressed={killSwitch}
            >
              <Power className="w-3.5 h-3.5" /> Kill switch {killSwitch ? 'on' : 'off'}
            </button>
            {anyStarted && (
              <Button variant="outline" size="sm" onClick={reset} disabled={running}>
                <RotateCcw className="w-4 h-4 mr-1" /> Reset
              </Button>
            )}
            <Button size="sm" onClick={run} disabled={running}>
              {running ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Play className="w-4 h-4 mr-1" />}
              {running ? 'Agents working…' : anyStarted ? 'Run again' : 'Run the agents'}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr]">
        {/* Stepper */}
        <ol ref={stepper} className="flex lg:flex-col overflow-x-auto lg:overflow-visible border-b lg:border-b-0 lg:border-r border-border p-3 gap-1">
          {STEPS.map((step, i) => {
            const st = status[step.id];
            const Icon = step.icon;
            return (
              <li key={step.id} className="shrink-0" data-step={step.id}>
                <button
                  onClick={() => st !== 'waiting' && setSelected(step.id)}
                  className={`w-full text-left flex gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                    selected === step.id && st !== 'waiting' ? 'bg-primary/10' : 'hover:bg-muted/60'
                  } ${st === 'waiting' ? 'opacity-50 cursor-default' : ''}`}
                >
                  <span className="mt-0.5">
                    {st === 'running' ? (
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    ) : st === 'done' ? (
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    ) : st === 'skipped' ? (
                      <CircleDashed className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground whitespace-nowrap">
                      {i + 1}. {step.title}
                    </span>
                    <span className="hidden lg:block text-xs text-muted-foreground">
                      {st === 'done' || st === 'skipped' ? summaryFor(step.id) : step.agent}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Detail */}
        <div className="p-4 sm:p-6 min-h-[420px]">
          {!anyStarted ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <Play className="w-8 h-8 text-primary" />
              <p className="font-medium text-foreground">Pick a sample account and run the agents.</p>
              <p className="text-sm text-muted-foreground max-w-md">
                Each specialist agent works on the schedule in turn. The supervisor then checks the limits and decides who handles the case. Everything is
                logged in a tamper-evident audit trail.
              </p>
            </div>
          ) : status[selected] === 'running' ? (
            <div className="flex items-center gap-3 text-muted-foreground py-12 justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-primary" /> {current.agent} is working…
            </div>
          ) : (
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h4 className="text-base font-semibold text-foreground">{current.title}</h4>
                <Pill tone="info">{current.agent}</Pill>
              </div>

              {selected === 'intake' && (
                <>
                  <p className="text-muted-foreground">
                    The broker's schedule arrives with inconsistent text. The intake agent maps every row to standard fields and scores how confident it is in each
                    read. Showing {scenario.rows.length} sample rows of {scenario.fleetSize}.
                  </p>
                  <Table
                    head={['Unit', 'As received', 'Mapped to', 'Category', 'Read confidence']}
                    rows={scenario.rows.map((r) => [
                      r.unit,
                      <span className="font-mono text-xs" dir="auto">
                        {r.raw}
                      </span>,
                      `${r.make} ${r.model} ${r.year}`,
                      r.category,
                      <Pill tone={r.extractionConfidence < 0.8 ? 'warn' : 'ok'}>{pct(r.extractionConfidence)}</Pill>,
                    ])}
                  />
                </>
              )}

              {selected === 'validation' && (
                <>
                  <p className="text-muted-foreground">
                    Each row is checked for duplicate chassis numbers, declared value against market value (±{pct(AUTHORITY.valueTolerance)}), appetite and registry
                    data.
                  </p>
                  <Table
                    head={['Unit', 'Vehicle', 'Chassis', 'Declared', 'Market', 'Result']}
                    rows={checks.map(({ row, issues, notes }) => [
                      row.unit,
                      `${row.make} ${row.model} ${row.year}`,
                      <span className="font-mono text-xs">{row.chassis}</span>,
                      sar(row.declaredValue),
                      sar(row.marketValue),
                      <div className="flex flex-col gap-1">
                        {issues.length === 0 && notes.length === 0 && <Pill tone="ok">OK</Pill>}
                        {issues.map((x) => (
                          <Pill key={x} tone="bad">
                            {x}
                          </Pill>
                        ))}
                        {notes.map((x) => (
                          <Pill key={x} tone="warn">
                            {x}
                          </Pill>
                        ))}
                      </div>,
                    ])}
                  />
                </>
              )}

              {selected === 'claims' &&
                (stats && scenario.lossHistory ? (
                  <>
                    <p className="text-muted-foreground">The claims agent builds the account's loss history and checks for large losses and trend changes.</p>
                    <Table
                      head={['Period', 'Premium', 'Claims', 'Loss ratio', 'Largest claim']}
                      rows={scenario.lossHistory.map((y) => [
                        y.year,
                        sar(y.premium),
                        sar(y.claims),
                        <Pill tone={y.claims / y.premium > AUTHORITY.maxLossRatio ? 'bad' : 'ok'}>{pct(y.claims / y.premium)}</Pill>,
                        <span className={y.largestClaim > 250_000 ? 'text-red-700 font-medium' : ''}>{sar(y.largestClaim)}</span>,
                      ])}
                    />
                    <div className="grid sm:grid-cols-3 gap-3">
                      <Stat label="3-year loss ratio" value={pct(stats.lr)} warn={stats.lr > AUTHORITY.maxLossRatio} />
                      <Stat label="Burning cost per vehicle-year" value={sar(stats.burningCost)} />
                      <Stat label="Experience modifier" value={`${stats.modifier >= 1 ? '+' : '−'}${Math.abs(Math.round((stats.modifier - 1) * 100))}%`} warn={stats.modifier > 1.1} />
                    </div>
                  </>
                ) : (
                  <p className="text-muted-foreground">
                    Skipped. For a mid-term addition the rates were agreed at inception, so the loss history is reviewed at renewal, not on each addition.
                  </p>
                ))}

              {selected === 'pricing' && (
                <>
                  <p className="text-muted-foreground">
                    {scenario.agreedTerms
                      ? `${scenario.agreedTerms} Premium is charged pro rata for the remaining ${scenario.remainingMonths} months.`
                      : `Illustrative base rates by category, adjusted by the experience modifier (credibility ${pct(stats?.credibility ?? 0)} for a ${scenario.fleetSize}-vehicle fleet). Vehicles outside appetite are not priced.`}
                  </p>
                  <Table
                    head={['Unit', 'Category', 'Insured value', 'Base rate', 'Draft premium']}
                    rows={prices.map((p) => [
                      p.row.unit,
                      p.row.category,
                      sar(p.row.declaredValue),
                      p.rate === null ? <Pill tone="bad">Refer</Pill> : `${(p.rate * 100).toFixed(1)}%`,
                      p.premium === null ? '—' : sar(p.premium),
                    ])}
                  />
                  <p className="text-xs text-muted-foreground">Rates and premiums are invented for this demo. They are not a real tariff.</p>
                </>
              )}

              {selected === 'routing' && (
                <div className="space-y-5">
                  <OutcomeBanner kind={routing.outcome.kind} title={routing.outcome.title} detail={routing.outcome.detail} />
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <p className="font-medium text-foreground mb-1">Control gates</p>
                      <ul>
                        {scenario.gates.map((g) => (
                          <Check key={g.name} pass={g.pass} note={g.note}>
                            {g.name}
                          </Check>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Authority limits</p>
                      <ul>
                        {routing.authority.map((a) => (
                          <Check key={a.name} pass={a.pass}>
                            {a.name}
                          </Check>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Escalation triggers</p>
                      <ul>
                        {scenario.triggers.map((t) => (
                          <Check key={t.name} pass={!t.fired} note={t.note}>
                            {t.name}
                          </Check>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-2">Agent confidence</p>
                      <Bar label="Overall" value={scenario.confidence.score} strong />
                      <Bar label="Specialists agree" value={scenario.confidence.agreement} />
                      <Bar label="Source data quality" value={scenario.confidence.dataQuality} />
                      <Bar label="Similar past cases" value={scenario.confidence.precedent} />
                      <p className="text-xs text-muted-foreground mt-2">Tiers: above 90% sign-off · 60–90% targeted review · below 60% full manual.</p>
                    </div>
                  </div>
                </div>
              )}

              {selected === 'decision' && (
                <div className="space-y-5">
                  <OutcomeBanner kind={routing.outcome.kind} title={routing.outcome.title} detail={routing.outcome.detail} />
                  {routing.outcome.kind !== 'auto' && (
                    <div className="rounded-lg border border-border p-4">
                      <p className="font-medium text-foreground mb-3">You are the underwriter. What do you decide?</p>
                      <div className="flex flex-wrap gap-2">
                        {(routing.outcome.kind === 'full' && !killSwitch
                          ? ['Approve renewal with loading', 'Refer to senior underwriter', 'Decline renewal']
                          : ['Sign off the quote', 'Amend terms', 'Refer to senior underwriter']
                        ).map((label) => (
                          <Button key={label} variant={decision === label ? 'default' : 'outline'} size="sm" onClick={() => decide(label)} disabled={!!decision}>
                            {label}
                          </Button>
                        ))}
                      </div>
                      {decision && <p className="text-xs text-muted-foreground mt-3">Recorded against your name in the audit trail below.</p>}
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <ScrollText className="w-4 h-4" /> Audit trail (append-only, hash-chained)
                    </p>
                    <ol className="space-y-1.5 font-mono text-xs">
                      {audit.map((e, i) => (
                        <li key={i} className="grid grid-cols-[52px_1fr] sm:grid-cols-[52px_140px_1fr_110px] gap-x-3 gap-y-0.5 rounded-md bg-muted/50 px-3 py-2">
                          <span className="text-muted-foreground">{e.at}</span>
                          <span className="text-foreground font-semibold">{e.actor}</span>
                          <span className="col-span-2 sm:col-span-1 font-sans text-foreground">{e.action}</span>
                          <span className="col-span-2 sm:col-span-1 text-muted-foreground sm:text-right" title={e.hash}>
                            #{e.hash.slice(0, 10)}
                          </span>
                        </li>
                      ))}
                    </ol>
                    <p className="text-xs text-muted-foreground mt-2">
                      Each entry's hash includes the previous one, so editing any past entry breaks every hash after it.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Stat = ({ label, value, warn }: { label: string; value: string; warn?: boolean }) => (
  <div className="rounded-lg border border-border p-3">
    <p className="text-xs text-muted-foreground">{label}</p>
    <p className={`text-lg font-semibold ${warn ? 'text-red-700' : 'text-foreground'}`}>{value}</p>
  </div>
);

const Bar = ({ label, value, strong }: { label: string; value: number; strong?: boolean }) => (
  <div className="mb-2">
    <div className="flex justify-between text-xs mb-1">
      <span className={strong ? 'font-semibold text-foreground' : 'text-muted-foreground'}>{label}</span>
      <span className="text-foreground">{pct(value)}</span>
    </div>
    <div className="h-2 rounded-full bg-muted overflow-hidden">
      <div
        className={`h-full rounded-full ${value >= 0.9 ? 'bg-primary' : value >= 0.6 ? 'bg-accent' : 'bg-red-600'}`}
        style={{ width: `${Math.round(value * 100)}%` }}
      />
    </div>
  </div>
);

const OutcomeBanner = ({ kind, title, detail }: { kind: string; title: string; detail: string }) => {
  const tone =
    kind === 'full' ? 'border-red-600/40 bg-red-500/5' : kind === 'targeted' ? 'border-accent/40 bg-accent/5' : 'border-primary/40 bg-primary/5';
  const Icon = kind === 'full' ? AlertTriangle : kind === 'auto' ? CheckCircle2 : UserCheck;
  return (
    <div className={`rounded-lg border p-4 flex gap-3 ${tone}`}>
      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${kind === 'full' ? 'text-red-700' : kind === 'targeted' ? 'text-accent' : 'text-primary'}`} />
      <div>
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-muted-foreground">{detail}</p>
      </div>
    </div>
  );
};

export default FleetAgentPrototype;
