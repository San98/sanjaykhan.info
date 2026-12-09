*This is a design proposal, not a description of a live system. It draws on my years working on corporate motor underwriting, rating and pricing engines, and policy admin systems, and on recent published research.*

Corporate motor is where I'd start with agentic AI in underwriting. Not because it's simple, but because so much of the work is data handling that nobody enjoys and everybody depends on.

Anyone who has worked on fleet and leasing accounts knows the routine. A broker emails a request for quotation with a fleet schedule attached: an Excel file with hundreds or thousands of vehicles, columns named differently every time, some values missing, some chassis numbers repeated. Someone cleans it by hand. Someone pulls the claims history and works out the burning cost. The underwriter rates it, checks it against guidelines, refers it upward if it's over their authority, and sends a quote. If it's a leasing company, the work doesn't stop at issue. New vehicles arrive every week, and each one becomes an endorsement keyed in by hand.

McKinsey's latest report on AI in Asia–Pacific insurance operations describes underwriting in general the same way: one of the slowest and least transparent parts of the value chain, with manual data collection and decisions that depend on which underwriter picks up the file. It also describes the alternative: senior underwriters running a team of agents that handle intake, data enrichment, guideline checks, draft decisions and quality review.

![Today the underwriter does the data work; with agents, the judgment](/blog/fleet-underwriting-part-1/1-today-vs-agents.png)

I agree with the direction. But I don't think building the agent is the hard part anymore. The hard part is proving, before go-live and every day after, that it stays inside the lines an insurer has to hold: authority limits, approved rates, fair treatment, and a clear record of who decided what.

This piece is how I would design it. The structure borrows from a case study I liked: [how Numan built an eval-first AI health coach](https://www.langchain.com/blog/how-numan-built-an-eval-first-ai-health-coach-with-langgraph-and-langsmith). Their coach had to stay useful without ever crossing into diagnosis or prescribing. Different industry, same problem. An agent is only useful if you can prove it won't cross the line.

## Where underwriting AI pilots fall short

Most underwriting AI pilots I've seen look great in the demo and stall before scale. BCG found that only 38% of P&C insurers report realising AI value at scale across core workflows ([BCG, 2026](https://www.bcg.com/assets/2026/executive-perspectives-ai-first-companies-win-the-future-property-casualty-insurance.pdf)). In fleet underwriting, three patterns explain most of that gap.

**The demo schedule is too clean.** A pilot is tested on a few tidy fleet schedules the project team prepared. Real ones arrive with merged cells, Arabic and English mixed in one column, vehicle values that don't match the model year, and the same chassis number listed twice. The agent has never seen those.

**One average score hides the failures that matter.** A pilot reports "96% of vehicles extracted correctly" and everyone relaxes. On a 2,000-vehicle schedule, 4% is 80 vehicles. If those include the heavy trucks or the highest-value cars, the quote is wrong where it matters most.

**The routing is binary.** Traditional automation either accepts the case or drops it into a manual queue. There is no middle. So the agent is either trusted with everything, which no compliance team will accept, or with almost nothing, which delivers no value.

The fix is not a better model. It's a better design around the model: clear limits on what the agent may do, tests built around those limits, and a record of every decision.

## The design: specialists prepare, the underwriter decides

The agent is not one model doing everything. It's a supervisor coordinating a small team of specialists, each with one job and a narrow set of tools. For a fleet or leasing account, I'd split the work like this.

![Specialist agents prepare, the underwriter decides](/blog/fleet-underwriting-part-1/2-agent-design.png)

- **Schedule intake** reads the fleet schedule in whatever shape it arrives, Excel, PDF or a broker's email, maps the columns to a standard format and standardises makes, models and vehicle categories. It flags any row it read with low confidence.
- **Vehicle validation** checks every row: chassis numbers, plates, model years and declared values against market value. It catches duplicates and vehicles that already sit on another active policy. In Saudi Arabia this can draw on national vehicle and accident registries such as Najm.
- **Claims experience** builds the account's loss history year by year: frequency, severity, burning cost, and any large losses that need a closer look.
- **Guidelines and pricing** checks appetite and guidelines, for example excluded vehicle types, agency repair rules by vehicle age, and minimum premiums. It then runs the rating engine with the experience adjustment and drafts the quote terms.
- **Quality review** checks the other agents' work for contradictions before anything reaches a person.

The supervisor assembles the results into one underwriting pack: the cleaned schedule, the gaps, the loss history, the proposed rate and terms, and the reasons. When two specialists disagree, for example the broker's loss history looks clean but the accident registry shows recent accidents on vehicles in the schedule, the supervisor doesn't pick a winner. It sends the case to an underwriter.

Two design choices matter more than the agents themselves.

**The underwriter holds the pen.** Agents read, check and draft. Binding cover, and the final write to the policy admin system, stays with a named person or with a rule that person's team has approved in advance.

**The agents sit beside the core, not inside it.** They connect to policy, claims and CRM systems through one governed gateway that controls which agent can call which system. McKinsey makes the same point: insurers moving fastest are layering agents over the systems they already run rather than waiting for a core replacement. Having lived through policy admin migrations, I'd add a practical reason. If the agent layer is built outside the core, it survives the day the core is swapped.

## The line the agent never crosses

Before building anything, write down exactly what the agent may and may not do. In my experience this one page is worth more than any model choice. It's also what your auditor, your regulator and your own underwriters will ask to see first.

I'd use four levels of autonomy and decide, product by product, which level each one starts at.

| Level | What the agent does | What people do |
| --- | --- | --- |
| Assist | Extracts data, sorts documents, prepares summaries | Make every decision and approval |
| Augment | Recommends a decision and routes the case | Accept or override each recommendation; overrides are tracked |
| Decide within limits | Decides cases inside pre-approved authority limits | Review a sample after issue; handle every exception |
| Execute | Decides, binds and writes to the core system | Monitor in real time, with the power to switch it off |

Most insurers should start at Assist or Augment everywhere. The clearest first candidate for "Decide within limits" is mid-term additions on leasing accounts. The rate and terms per vehicle category are already agreed at inception, so an agent can add a standard vehicle within those terms and a value cap, and refer anything else. That alone removes a large share of the manual endorsement work.

**Authority limits.** Like a junior underwriter, the agent gets a written authority. For fleets that means a maximum number of vehicles, total sum insured and single-vehicle value, a loss-ratio ceiling for the account's history, and excluded vehicle types such as heavy trucks, hazardous goods carriers or rental fleets. Anything outside goes to a person.

**Control gates before every decision.** Automatic checks run before the agent may decide anything: customer eligibility and sanctions screening, valid registration for every vehicle, rate plan compliance, the financier recorded as loss payee where a vehicle is leased or financed, and a complete schedule. If any gate fails, the agent stops and the case goes to an underwriter.

**Cases that always go to a person.** Some situations are never the agent's call, whatever its confidence:

1. Adverse outcomes: declines, non-renewals, restrictive terms and material loadings. A client who gets bad news should get it from a decision a person made.
2. Complex accounts: large fleets, mixed vehicle types, bespoke wordings, or broker requests to deviate from the rate or terms.
3. Data problems: duplicate chassis numbers, values far from market value, schedules that contradict the registry.
4. Agents that disagree with each other.
5. Large losses in the account's history, or a sharp change in claims frequency.
6. Fields extracted with low confidence, for example from scanned or handwritten documents. These are checked by a person before any pricing runs.

**Confidence decides the level of review.** For everything that passes the gates, the agent scores its own confidence, combining how much the specialists agree, how good the source data is, and how close the case is to past precedent. One proposed design, the [NEXUS paper](https://www.preprints.org/manuscript/202602.2017/v1), suggests three tiers: above 90% for sign-off without re-checking, 60–90% for targeted review of the flagged items, and below 60% for full manual underwriting. It's a single-author preprint, so treat those numbers as a starting point to calibrate, not a benchmark.

![Every case ends with a person, or a rule a person approved](/blog/fleet-underwriting-part-1/3-routing-and-limits.png)

The order matters. The hard checks come first, and a confident agent still can't skip them.

One more check I'd add from pricing work: **boundary zones.** A fleet's rate can change sharply around certain lines, for example the fleet size at which its own loss history starts to count in the price, or the edge between two rating bands. An account sitting right on such a line can flip with a small change in one input. Those cases should go to a person even when the agent is confident. It turns a silent borderline error into a visible, recorded review.

## Next: proving it stays inside the lines

Writing the limits down is the easy part. The harder question is how you prove the agent respects them on every account, after every model update, guideline change and new rating factor, for years.

That's [Part 2](/blog/testing-ai-underwriting-agents): how to test the agent the way it actually runs, who should own the definition of a correct decision, how renewals and rate changes fit in, and why every decision the agent touches should be kept as a business record.

For those working in corporate motor, fleet and leasing: where would you let an agent start in your book? Mid-term additions, schedule clean-up, or renewal analysis?

## Sources

- McKinsey & Company, *AI in Asia: Reimagining insurance operations through agentic AI*, November 2026.
- [How Numan built an eval-first AI health coach with LangGraph and LangSmith](https://www.langchain.com/blog/how-numan-built-an-eval-first-ai-health-coach-with-langgraph-and-langsmith), LangChain blog.
- [AI-First Companies Win the Future: Property and Casualty Insurance](https://www.bcg.com/assets/2026/executive-perspectives-ai-first-companies-win-the-future-property-casualty-insurance.pdf), BCG, March 2026.
- [NEXUS: A Multi-Agent Architectural Position Paper for Autonomous Insurance](https://www.preprints.org/manuscript/202602.2017/v1), Azariah Jebin, Preprints.org, February 2026 (not peer-reviewed).
