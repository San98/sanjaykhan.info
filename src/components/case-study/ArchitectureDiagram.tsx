// Reference architecture for the fleet underwriting agent (concept).
const C = {
  ink: 'hsl(var(--foreground))',
  quiet: 'hsl(var(--muted-foreground))',
  line: 'hsl(var(--border))',
  edge: 'hsl(var(--muted-foreground) / 0.7)',
  primary: 'hsl(var(--primary))',
  accent: 'hsl(var(--accent))',
  tint: 'hsl(var(--muted) / 0.7)',
};

type BoxProps = { x: number; y: number; w: number; h: number; title: string; lines?: string[]; tone?: 'plain' | 'primary' | 'accent' | 'tint' };

const Box = ({ x, y, w, h, title, lines = [], tone = 'plain' }: BoxProps) => {
  const stroke = tone === 'primary' ? C.primary : tone === 'accent' ? C.accent : C.edge;
  const fill = tone === 'primary' ? 'hsl(var(--primary) / 0.08)' : tone === 'accent' ? 'hsl(var(--accent) / 0.08)' : tone === 'tint' ? C.tint : 'hsl(var(--card))';
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={tone === 'plain' || tone === 'tint' ? 1.2 : 2} />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + w / 2} y={y + 40 + i * 15} textAnchor="middle" fontSize={11.5} fill={C.quiet}>
          {l}
        </text>
      ))}
    </g>
  );
};

const Label = ({ x, y, children, anchor = 'start' }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} fontSize={11} fontWeight={600} letterSpacing={1.2} fill={C.quiet} textAnchor={anchor}>
    {children}
  </text>
);

const ArchitectureDiagram = () => (
  <div className="overflow-x-auto rounded-2xl border border-border bg-card p-3 sm:p-5">
    <svg viewBox="0 0 1000 690" className="w-full min-w-[760px] h-auto" role="img" aria-label="Reference architecture for the fleet underwriting agent" fontFamily="Inter, system-ui, sans-serif">
      <defs>
        <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={C.edge} />
        </marker>
        <marker id="arch-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={C.accent} />
        </marker>
      </defs>

      {/* column labels */}
      <Label x={20} y={30}>CHANNELS</Label>
      <Label x={230} y={30}>AGENT LAYER (BESIDE THE CORE)</Label>
      <Label x={810} y={30}>PEOPLE AND CONTROL</Label>

      {/* connectors (drawn first, under boxes) */}
      <g fill="none" stroke={C.edge} strokeWidth={1.3}>
        <path d="M190 105H226" markerEnd="url(#arch-arrow)" />
        <path d="M190 185H210V105H226" />
        <path d="M190 265H210V185" />
        <path d="M500 125V146" markerEnd="url(#arch-arrow)" />
        <path d="M500 366V386" markerEnd="url(#arch-arrow)" />
        <path d="M500 436V456" markerEnd="url(#arch-arrow)" />
        <path d="M500 506V526" markerEnd="url(#arch-arrow)" />
        <path d="M770 200H806" markerEnd="url(#arch-arrow)" markerStart="url(#arch-arrow)" />
        <path d="M770 300H806" markerEnd="url(#arch-arrow)" strokeDasharray="5 4" />
        <path d="M770 340H790V420H806" markerEnd="url(#arch-arrow)" strokeDasharray="5 4" />
        <path d="M810 510H782V411H774" markerEnd="url(#arch-arrow-accent)" stroke={C.accent} />
      </g>
      <text x={788} y={192} fontSize={10.5} fill={C.quiet} textAnchor="middle">
        packs
      </text>
      <text x={788} y={293} fontSize={10.5} fill={C.quiet} textAnchor="middle">
        traces
      </text>
      <text x={895} y={562} fontSize={10.5} fill={C.accent} textAnchor="middle">
        can switch autonomy off
      </text>

      {/* channels */}
      <Box x={20} y={80} w={170} h={50} title="Broker email" lines={['RFQs and schedules']} />
      <Box x={20} y={160} w={170} h={50} title="Broker portal" lines={['uploads, quote requests']} />
      <Box x={20} y={240} w={170} h={50} title="Leasing client API" lines={['mid-term additions']} />

      {/* intake */}
      <Box x={230} y={75} w={540} h={50} title="Intake and document AI" lines={['OCR, Excel and PDF parsing, Arabic/English field mapping, per-field confidence']} />

      {/* orchestration container */}
      <rect x={230} y={146} width={540} height={220} rx={12} fill="hsl(var(--primary) / 0.04)" stroke={C.primary} strokeWidth={1.5} />
      <text x={246} y={168} fontSize={11} fontWeight={600} letterSpacing={1.2} fill={C.primary}>
        ORCHESTRATION · LANGGRAPH STATE GRAPH
      </text>
      <Box x={400} y={182} w={200} h={52} title="Supervisor agent" lines={['plans, assembles the pack']} tone="primary" />
      <g fill="none" stroke={C.edge} strokeWidth={1.2}>
        <path d="M500 234V250H302V266" />
        <path d="M500 250H698V266" />
        <path d="M401 250V266" />
        <path d="M500 250V266" />
        <path d="M599 250V266" />
      </g>
      <Box x={246} y={266} w={92} h={84} title="Intake" lines={['schedule', 'mapping']} />
      <Box x={346} y={266} w={102} h={84} title="Validation" lines={['chassis, value,', 'registry']} />
      <Box x={456} y={266} w={88} h={84} title="Claims" lines={['loss history,', 'burning cost']} />
      <Box x={552} y={266} w={98} h={84} title="Pricing" lines={['guidelines,', 'rating engine']} />
      <Box x={658} y={266} w={96} h={84} title="Quality" lines={['cross-checks', 'contradictions']} />

      {/* guardrails */}
      <Box x={230} y={386} w={540} h={50} title="Guardrails (deterministic, versioned rules)" lines={['authority limits · control gates · escalation triggers · confidence tiers']} tone="accent" />

      {/* gateway */}
      <Box x={230} y={456} w={540} h={50} title="Governed tool gateway" lines={['MCP servers behind an API gateway · per-agent permissions · read-only by default']} />

      {/* systems */}
      <Label x={230} y={522}>EXISTING SYSTEMS (UNCHANGED)</Label>
      <Box x={230} y={530} w={100} h={66} title="Policy admin" lines={['quotes, issue']} tone="tint" />
      <Box x={340} y={530} w={100} h={66} title="Rating engine" lines={['tariffs, rules']} tone="tint" />
      <Box x={450} y={530} w={100} h={66} title="Claims" lines={['loss history']} tone="tint" />
      <Box x={560} y={530} w={90} h={66} title="CRM" lines={['broker, client']} tone="tint" />
      <Box x={660} y={530} w={110} h={66} title="Registries" lines={['vehicle, accident,', 'sanctions']} tone="tint" />

      {/* right column */}
      <Box x={810} y={160} w={170} h={84} title="Underwriter workbench" lines={['review queue,', 'approve · amend · refer', 'React web app']} tone="primary" />
      <Box x={810} y={262} w={170} h={92} title="Evaluation" lines={['traces, datasets,', 'per-category scoring,', 'release gate', 'LangSmith or MLflow']} />
      <Box x={810} y={380} w={170} h={78} title="Audit ledger" lines={['append-only,', 'hash-chained records', 'PostgreSQL']} />
      <Box x={810} y={476} w={170} h={68} title="Monitoring" lines={['drift, loss ratio,', 'kill switch']} tone="accent" />

      {/* platform band */}
      <rect x={20} y={620} width={960} height={50} rx={10} fill={C.tint} stroke={C.line} />
      <text x={500} y={642} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        Platform
      </text>
      <text x={500} y={659} textAnchor="middle" fontSize={11.5} fill={C.quiet}>
        In-region cloud hosting for data residency · encryption at rest and in transit · role-based access · CI/CD with the evaluation gate
      </text>
    </svg>
  </div>
);

export default ArchitectureDiagram;
