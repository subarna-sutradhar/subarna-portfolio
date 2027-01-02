export type Project = {
  number: string
  label: string
  title: string
  text: string
  tags: string[]
  accent: 'lavender' | 'mint' | 'blue' | 'peach'
  tabId?: string
} & ({
  story: {
    visual: 'shipping' | 'refund'
    questionTitle: string
    exampleTitle: string
    subtitle: string
    category: string
    year: string
    question: string
    explanation: string
    example: string
    actions: { label: string; href: string }[]
  }
} | {
  problem: string
  contribution: string
  approach: string
  outcome: string
})

export const projects: Project[] = [
  { number: '01', label: 'Enterprise AI', title: 'AI-Powered ITSM Analytics', text: 'A natural-language interface for exploring ServiceNow ITSM Tickets, designed around clear prompts, grounded SQL and useful patterns in the work.', tags: ['LLM APIs', 'Python', 'SQL'], accent: 'lavender', problem: 'Data from ServiceNow ITSM Tickets was useful but difficult to explore quickly through conventional analysis.', contribution: 'Built the classification and query experience around JSON inputs, LLM prompts, grouped results and a natural-language-to-SQL flow.', approach: 'Combined prompt design, Python processing and SQL execution while keeping the work grounded in a defined analytical purpose.', outcome: 'Made recurring patterns in ticket themes, effort and volume easier to inspect without exposing internal data or claiming autonomous agents.' },
  { number: '02', label: 'Sustainability data', title: 'Turning complex reporting logic into reliable systems.', text: 'Extended dbt and Snowflake models for business-unit-specific ESG and CSRD calculations, with reconciliation and regression testing built into the workflow.', tags: ['dbt', 'Snowflake', 'Validation'], accent: 'mint', problem: 'Annual sustainability reporting required complex business-unit rules, shared factors and source reconciliation.', contribution: 'Translated approved Excel logic into SQL and dbt models covering energy, emissions, baselines, PPA coverage and applicable sources.', approach: 'Isolated Snowflake test workflows, investigated source discrepancies, reconciled components against Excel and validated changes through regression testing and stakeholder review.', outcome: 'Created a more maintainable and testable calculation workflow while keeping proprietary formulas and data private.' },
  { number: '03', label: 'Workflow modernisation', title: 'Replacing legacy workflows with maintainable Python.', text: 'Migrated supply-chain workflows from SAS to Python while validating transformations, outputs and PostgreSQL table operations against existing business logic.', tags: ['Python', 'Pandas', 'PostgreSQL'], accent: 'blue', problem: 'Legacy SAS workflows needed a maintainable implementation without losing established business logic.', contribution: 'Converted transformations and table operations into Python using Pandas, NumPy and SQL.', approach: 'Compared business rules, transformations, outputs and PostgreSQL updates throughout the migration.', outcome: 'Moved the workflow toward a clearer Python implementation with behavior checked against the existing process.' },
  { number: '04', label: 'Product systems', title: 'A clearer view of software assets.', text: 'Contributed to a Streamlit dashboard product family that brings together source systems, daily orchestration and transformed data for product and system views.', tags: ['Streamlit', 'Dagster', 'dbt'], accent: 'peach', problem: 'Software asset information was spread across source systems and a legacy asset-management experience.', contribution: 'Focused on vCenter and RVTools Excel inputs, GitLab-to-Snowflake RAW/STAGE flows and Streamlit product and system views.', approach: 'Worked within Dagster scheduling and dbt transformation patterns to bring source data into a more coherent dashboard experience.', outcome: 'Helped shape a clearer product family for exploring asset data while keeping internal network details, screenshots and client information private.' },
  {
    number: '05',
    tabId: 'project-tab-logicforge',
    label: 'LogicForge AI',
    title: 'LogicForge AI',
    text: 'I built LogicForge AI to compare calculations before and after a migration, trace discrepancies to specific business rules and distinguish approved changes from unintended regressions.',
    tags: ['Business rules', 'Regression testing', 'Data reconciliation', 'Dependency mapping'],
    accent: 'blue',
    story: {
      category: 'Personal project',
      visual: 'shipping',
      questionTitle: 'Which changes were intentional?',
      exampleTitle: 'A shipping fee disappears',
      year: '2026',
      subtitle: 'Business Rule Migration & Verification',
      question: 'When I moved spreadsheet calculations into data models, I had to answer a question every time the numbers changed. Did the business approve a new rule, or did the migration introduce a bug?',
      explanation: 'I built LogicForge AI to make that investigation easier. Reviewers can compare original and migrated values side by side, inspect the rule behind a discrepancy and follow its dependencies to see which other calculations it affects.',
      example: 'LogicForge flags the change as a regression and points the reviewer to the shipping rule.',
      actions: [
        { label: 'Try live demo', href: 'https://subarna-sutradhar.github.io/logicforge-ai/' },
        { label: 'View on GitHub', href: 'https://github.com/subarna-sutradhar/logicforge-ai' },
      ],
    },
  },
  { number: '06', tabId: 'project-tab-4', label: 'Personal project · Scribe', title: 'A more natural way to ask a document a question.', text: 'A RAG-based PDF Q&A assistant built as a personal experiment with LangChain, Mistral, Ollama and Chainlit. A focused exploration of retrieval and useful answers.', tags: ['RAG', 'LangChain', 'Chainlit'], accent: 'lavender', problem: 'Long PDF documents can make it difficult to locate a specific answer and understand the relevant context.', contribution: 'Built a personal RAG-based assistant that accepts documents and supports question answering through a conversational interface.', approach: 'Explored document retrieval, embeddings and local model interaction using LangChain, Mistral, Ollama and Chainlit.', outcome: 'Created a focused learning project for understanding how retrieval can make document exploration more natural. It is a personal experiment, not an enterprise deployment.' },
  {
    number: '07',
    tabId: 'project-tab-exceptionos',
    label: 'ExceptionOS',
    title: 'ExceptionOS',
    text: 'I built ExceptionOS to investigate refunds when a payment provider stops responding. The console shows what each system recorded and whether it’s safe to retry, correct the order or wait for more evidence.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'MCP', 'React'],
    accent: 'mint',
    story: {
      visual: 'refund',
      category: 'Personal project',
      year: '2027',
      subtitle: 'Refund Investigation & Recovery',
      questionTitle: 'Did the refund go through?',
      question: 'A timeout can mean the payment failed or that the confirmation was lost. Retrying too soon could refund the customer twice.',
      explanation: 'Independent workers check the ledger, order and policy in parallel. A verifier matches the receipt to the payment before a policy check allows a correction. The timeline lets you replay each decision and inspect the evidence behind it.',
      exampleTitle: 'One refund, one correction',
      example: 'In synthetic case EX-1042, the provider processed ₹15,000 but the order still showed pending. ExceptionOS verified the receipt, updated the order and checked the result without issuing another refund.',
      actions: [
        { label: 'Watch recorded demo', href: 'https://subarna-sutradhar.github.io/exceptionos/' },
        { label: 'View on GitHub', href: 'https://github.com/subarna-sutradhar/exceptionos' },
      ],
    },
  },
]
