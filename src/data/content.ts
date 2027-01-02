export type Project = {
  slug: string
  legacy?: string
  title: string
  type: 'Personal' | 'Enterprise'
  context: string
  summary: string
  tags: string[]
  problem: string
  contribution: string
  approach: string
  result: string
  showcase?: {
    image: string
    alt: string
    demo: string
    source: string
    action: string
  }
}

export const projects: Project[] = [
  {
    slug: 'exceptionos',
    title: 'ExceptionOS',
    type: 'Personal',
    context: 'Incident recovery · 2027',
    summary: 'A console for investigating uncertain refunds. Follow the evidence from a lost payment acknowledgement to a verified recovery.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'MCP'],
    problem: 'A payment provider processes a refund, but the confirmation never arrives. The order still says pending. How can a support team resolve the mismatch without paying twice?',
    contribution: 'I built a local incident simulator with independent workers for the ledger, orders and policy. The 3D view lets you inspect the evidence each worker collected, then replay a decision one event at a time.',
    approach: 'The verifier checks the amount, currency, payment and reference against a receipt. A separate policy check controls which corrections can run. When proof is missing, the case waits. After a correction the system reads the records again.',
    result: 'Across 60 synthetic rules-based trials, both worker configurations made the correct decision in all 30 of their cases. Each verified 21 completions and held or blocked the other nine. The audit found no duplicate effects. These results cover the local test scenarios only.',
    showcase: {
      image: './assets/exceptionos.png',
      alt: 'ExceptionOS showing ledger, orders and policy workers investigating a simulated refund',
      demo: 'https://subarna-sutradhar.github.io/exceptionos/',
      source: 'https://github.com/subarna-sutradhar/exceptionos',
      action: 'Recorded replay',
    },
  },
  {
    slug: 'logicforge',
    legacy: 'logicforge',
    title: 'LogicForge AI',
    type: 'Personal',
    context: 'Rule verification · 2026',
    summary: 'A tool for tracing changes in spreadsheet calculations back to the rules that caused them, separating approved changes from bugs.',
    tags: ['TypeScript', 'React', 'Python', 'Regression testing'],
    problem: 'When a spreadsheet becomes software, one order can contain an approved policy change and a broken calculation. A difference in the final total doesn’t tell a reviewer which rule to fix.',
    contribution: 'I built a comparison workspace that puts the original calculation, policy target and migrated value side by side. A dependency graph connects each discrepancy to the inputs and rules behind it.',
    approach: 'In the synthetic shipping example, express delivery drops from 15 to zero while a regional fee rises from 4 to 6. Only the regional fee has an approved change. The reviewer can restore the shipping rule and run verification again.',
    result: 'In the seeded example of 1,250 orders, repairing the shipping rule clears 236 regressions while keeping 233 intentional changes. Reviewers can export the results for inspection.',
    showcase: {
      image: './assets/logicforge.png',
      alt: 'LogicForge AI migration overview with rule dependencies and a breakdown of verification results',
      demo: 'https://subarna-sutradhar.github.io/logicforge-ai/',
      source: 'https://github.com/subarna-sutradhar/logicforge-ai',
      action: 'Try demo',
    },
  },
  {
    slug: 'itsm',
    legacy: '0',
    title: 'AI-Powered ITSM Analytics',
    type: 'Enterprise',
    context: 'ServiceNow ticket analysis',
    summary: 'A natural-language interface for exploring recurring themes, effort and volume across ServiceNow ITSM tickets.',
    tags: ['LLM APIs', 'Prompt engineering', 'Python', 'SQL'],
    problem: 'Monthly ticket descriptions held clues about recurring support work. Comparing those patterns over time meant making sense of free text and structured records together.',
    contribution: 'I built a classification workflow and a chatbot that turns natural-language questions into SQL queries and executes them against the ticket data.',
    approach: 'I passed ticket descriptions as JSON to an LLM API, using system and user prompts to classify them. I grouped the results to analyse effort and ticket volume over time.',
    result: 'The team could review recurring themes and investigate changes in effort and volume by asking questions in plain language.',
  },
  {
    slug: 'esg',
    legacy: '1',
    title: 'ESG & CSRD automation',
    type: 'Enterprise',
    context: 'Sustainability reporting',
    summary: 'Moving annual energy and emissions calculations from spreadsheets into tested data models.',
    tags: ['dbt', 'Snowflake', 'SQL', 'Reconciliation'],
    problem: 'Each business unit had its own baseline, energy mix and applicable sources. A correct total could still hide a discrepancy in one component.',
    contribution: 'I extended existing dbt and Snowflake models for annual reporting, translating spreadsheet logic for energy consumption, Scope 2 emissions and renewable energy coverage into SQL.',
    approach: 'I tested changes in isolation, traced upstream dependencies and reconciled individual components against Excel. I investigated discrepancies with stakeholders and ran regression checks before review.',
    result: 'The team gained a repeatable way to calculate and check business-unit figures while retaining the distinctions between reporting rules.',
  },
  {
    slug: 'supply-chain',
    legacy: '2',
    title: 'Supply-chain migration',
    type: 'Enterprise',
    context: 'SAS to Python',
    summary: 'Rebuilding legacy SAS workflows in Python while preserving business logic and database behaviour.',
    tags: ['Python', 'Pandas', 'NumPy', 'PostgreSQL'],
    problem: 'Legacy supply-chain workflows needed to move off SAS without changing the transformations or the tables used downstream.',
    contribution: 'I converted SAS processing steps into Python and SQL, including the logic for creating and updating PostgreSQL tables.',
    approach: 'I compared the business rules, intermediate transformations and final outputs against the existing process and checked how each run changed the destination tables.',
    result: 'The migrated workflows gave the team a Python implementation with outputs and database operations checked against the legacy process.',
  },
  {
    slug: 'assets',
    legacy: '3',
    title: 'Software asset dashboard',
    type: 'Enterprise',
    context: 'Data integration & reporting',
    summary: 'Connecting daily data pipelines to product and system views in a Streamlit dashboard.',
    tags: ['Streamlit', 'Dagster', 'Snowflake', 'dbt'],
    problem: 'Software asset information was scattered across multiple sources. A replacement for a legacy tool needed to present that information consistently at both product and system level.',
    contribution: 'I worked on the ingestion of vCenter and RVTools exports and contributed to Streamlit views for product families, products and systems.',
    approach: 'I worked with a daily Dagster schedule and a pipeline that moved Excel exports through GitLab into raw and staging layers in Snowflake. dbt models prepared the data for the dashboard.',
    result: 'The dashboard brought daily source updates together so users could move from a product family to the individual systems behind it.',
  },
  {
    slug: 'scribe',
    legacy: '4',
    title: 'Scribe',
    type: 'Personal',
    context: 'Document Q&A · 2024',
    summary: 'A conversational PDF assistant that retrieves relevant passages before answering a question.',
    tags: ['RAG', 'LangChain', 'Mistral', 'Ollama', 'Chainlit'],
    problem: 'A keyword search can miss the right paragraph when a reader uses different language from the author.',
    contribution: 'I built a personal PDF assistant to explore retrieval-augmented generation with a local language model.',
    approach: 'LangChain handles retrieval using embeddings and semantic search. Relevant passages provide context to Mistral through Ollama, with Chainlit providing the conversation interface.',
    result: 'The experiment gave me a way to ask questions across a long document and examine how the retrieved context shaped the response.',
  },
]
