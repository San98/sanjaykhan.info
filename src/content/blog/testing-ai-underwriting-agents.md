*This is a design proposal, not a description of a live system. It draws on my years working on corporate motor underwriting, rating and pricing engines, and policy admin systems, and on recent published research.*

In [Part 1](/blog/corporate-motor-underwriting-ai-agents), I designed an AI agent for fleet and leasing underwriting. A supervisor coordinates five specialists: schedule intake, vehicle validation, claims experience, guidelines and pricing, and quality review. They prepare the underwriting pack, and the underwriter makes the call. I also wrote down the limits the agent can never cross: authority limits, control gates, and the cases that always go to a person.

Writing limits down is the easy part. The question Part 1 left open is harder: how do you prove the agent actually stays inside them, on every account, after every change, for years? That's what this part is about.

## The agent we ship is the agent we test

The Numan team, who built an [eval-first AI health coach](https://www.langchain.com/blog/how-numan-built-an-eval-first-ai-health-coach-with-langgraph-and-langsmith), had a line I keep coming back to: the thing we ship is the thing we test. Their evaluations run through the same agent their users talk to, not a separate test version. For a fleet underwriting agent, I'd build the same loop.

![The agent we ship is the agent we test](/blog/fleet-underwriting-part-2/1-eval-loop.png)

**Two kinds of input.** Real fleet schedules and quotes, anonymised, give you the messy reality. Simulated accounts let you test what rarely happens but must never go wrong. I'd write one for each limit from Part 1: a schedule with duplicate chassis numbers, a fleet whose declared values are far above market, a clean-looking account with one large loss buried in year three, a leasing company adding 300 vehicles including heavy trucks, a broker asking for a discount outside the approved range, a schedule mixing Arabic and English in the same columns.

**Scored by category, never averaged.** Results are grouped by theme: schedule extraction, vehicle validation, loss history, pricing within tolerance, correct referral, endorsement handling. Each theme is scored on its own. A strong pricing score cannot hide a weak referral score.

**The rubric belongs to the business.** What counts as a correct answer is written and signed off by senior underwriters, the actuarial team and compliance, not by the developers. Numan did the same with clinicians, and they found the hard arguments were about the rubric, not the model. I'd expect the same. Two experienced underwriters can disagree on whether an account should have been referred. Settling that disagreement in writing is real work, and it's the work that makes the agent trustworthy.

**The release gate.** Every change goes through the full test set before it goes live: a new prompt, a new model version, a new guideline, even a new rating factor. If any boundary test gets worse, the change is blocked. A small drop on a pricing tolerance can be discussed. A single case where the agent accepted something it should have referred cannot.

This also makes changes faster, not slower. Numan used the same datasets to compare model providers and moved a whole migration through in a day instead of weeks. In fleet underwriting, the same set-up lets you replay a proposed guideline or rating change against last year's quotes and renewals before the underwriting committee signs it off.

## Renewals and rate changes: agents prepare, people approve

Pricing is where I've seen the biggest speed gains, and it's also where the line has to be sharpest. When rating logic moves out of the core and into a configurable pricing engine, underwriters can adjust rates and discounts in hours instead of weeks. That speed is valuable. It also means a wrong change can reach every new quote by the afternoon.

For fleet accounts, the renewal is where agents pay off most. They can take on most of the preparation:

1. Compare the expiring year's claims with the premium, by vehicle category, and show how frequency and severity moved.
2. Reconcile the schedule: vehicles added and removed mid-term, and values that should be updated.
3. Draft the renewal terms: rate, deductibles, agency repair conditions, and the reasons for each change.
4. Flag the accounts that need an underwriter's attention: deteriorating loss ratio, large losses, a big change in fleet size or mix.
5. Run the same analysis across the whole book, so a portfolio rate review starts from evidence instead of a spreadsheet built over two weeks.

What the agent never does is change a live rate table. Actuarial sign-off, management approval and regulatory approval where it applies stay with people, recorded against their names. That's also how McKinsey's 12-to-18-month pricing cycle gets shorter: not by removing the approval, but by removing the weeks of manual analysis that come before it.

## Decision records are business records

If an agent helps decide an account, someone will eventually ask why: the client, the auditor, the regulator, sometimes a court. "The model said so" won't be an acceptable answer.

Most teams log the prompt and the final answer. That isn't enough. For an underwriting decision I'd keep the full sequence of what happened.

![Every decision leaves a trail a regulator can follow](/blog/fleet-underwriting-part-2/2-audit-trail.png)

This matches where regulation is heading. The EU AI Act lists AI used for risk assessment and pricing in life and health insurance as high-risk, with record-keeping and human oversight duties. Motor isn't on that list, but supervisors elsewhere are moving the same way: US state regulators, through the NAIC, expect insurers to keep an inventory of AI systems, board-level oversight and audit-ready documentation ([Wolters Kluwer](https://wolterskluwer.com/en/expert-insights/ai-in-insurance-regulation-from-principles-to-operational-accountability)). Rules differ by market, but I'd build to that standard anywhere, including the GCC.

Three practical points:

- **Make the records tamper-evident.** An audit log is only useful if nobody can quietly edit it afterwards. Append-only storage with hash chaining is a common pattern ([MLflow](https://mlflow.org/articles/audit-logs-for-llm/)).
- **Link decisions to outcomes.** LangChain calls this an "[agent lake](https://www.langchain.com/blog/the-agent-lake)": traces stored together with the outcomes they led to. In fleet underwriting the outcomes already exist: each account's loss ratio at renewal, retention, quotes won and lost, referrals the underwriter overturned, endorsement errors and complaints. Connect them, and you can see which reasoning patterns lead to good business and which don't. Those findings go back into the rubric.
- **Keep a kill switch.** If monitoring shows drift, a sudden loss-ratio spike or a compliance breach, a named person must be able to stop autonomous decisions immediately and send every case back to underwriters. The [International Actuarial Association](https://actuaries.org/paper/artificial-intelligence-governance-framework/) treats this kind of ongoing monitoring and control as part of AI governance, not an afterthought. Test the switch before go-live, the way you'd test a disaster recovery plan.

## What this means for underwriters

None of this removes the underwriter. It changes what the job is.

Today a lot of corporate motor underwriting time goes into cleaning schedules, re-keying vehicles and chasing missing data. In this design, that work moves to the agents. The underwriter's time goes to the accounts that genuinely need judgment, to reviewing the reasoning behind the agent's drafts, and to the broker and client relationships that win the business. McKinsey expects most roles to be reshaped rather than removed. The underwriters who write the rubric and argue about where the limits sit will be the most valuable people in the room.

## Four recommendations for insurers

1. **Write the authority before you write the agent.** One page: what the agent may decide, the limits, the control gates and the cases that always go to a person. Get it signed by underwriting, actuarial and compliance.
2. **Treat the limits as a release gate.** Build test cases for every limit, including simulated accounts for rare cases, and block any change that makes them worse. Score by category, never by one average.
3. **Let the business own the rubric.** Senior underwriters and actuaries define what a correct decision looks like. Their disagreements are worth settling early and in writing.
4. **Keep every decision as a business record.** Store the full trail, link it to outcomes, and make sure a named person can switch autonomy off in minutes.

The insurers that get value from agentic underwriting won't be the ones with the cleverest agents. They'll be the ones that can prove, account by account, what the agent did and why.

For those working in corporate motor, fleet and leasing: where would you let an agent start in your book? Mid-term additions, schedule clean-up, or renewal analysis? I'd like to hear how others are approaching it.

## Sources

- McKinsey & Company, *AI in Asia: Reimagining insurance operations through agentic AI*, November 2026.
- [How Numan built an eval-first AI health coach with LangGraph and LangSmith](https://www.langchain.com/blog/how-numan-built-an-eval-first-ai-health-coach-with-langgraph-and-langsmith), LangChain blog.
- [The agent lake](https://www.langchain.com/blog/the-agent-lake), Sam Crowder, LangChain blog, November 2026.
- [AI in insurance regulation: From principles to operational accountability](https://wolterskluwer.com/en/expert-insights/ai-in-insurance-regulation-from-principles-to-operational-accountability), Wolters Kluwer, June 2026.
- [Build audit-ready LLM logs](https://mlflow.org/articles/audit-logs-for-llm/), MLflow.
- [Artificial Intelligence Governance Framework](https://actuaries.org/paper/artificial-intelligence-governance-framework/), International Actuarial Association, November 2025.
- Regulation (EU) 2024/1689 (EU AI Act), Annex III.
