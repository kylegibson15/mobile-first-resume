export interface Experience {
  title: string;
  company: string;
  division: string;
  period: string;
  current: boolean;
  bullets: string[];
  tech: string[];
}

export interface Education {
  school: string;
  degree: string;
  location: string;
  note?: string;
}

export const profile = {
  name: 'Kyle Gibson',
  title: 'Lead Software Engineer',
  subtitle: 'Data-intensive platforms, search, and AI agents engineers can trust',
  tagline:
    'Building data-intensive platforms and the products on top of them — from the platform that designs and simulates a lunar lander to the AI agents that answer from its source of truth.',
  bio: 'Engineering lead with 8+ years building data-intensive platforms and the products people use on top of them. Leads the five-person Blue Origin team that owns the platform that designs and simulates the lunar lander for NASA\'s Human Landing System program, and built an MCP-connected AI agent on its source-of-truth engineering application, on data where a wrong answer is not acceptable. Founded AmigoWeGo and took it from zero to a live iOS and web product.',
  location: 'Denver, Colorado',
  email: 'kylegibson15@gmail.com',
  phone: '(270) 577-3957',
  linkedin: 'https://www.linkedin.com/in/kylegibson15',
  github: 'https://github.com/kylegibson15',
};

// Kept in sync with the three Anthropic resumes of December 2026 (Internal
// Products, Memory & Search, Deployment). Their bracketed gaps — agent usage,
// deploy frequency and rollback, before-and-after numbers, index size, data
// size and downtime — are left out here until Kyle supplies the figures.
export const experience: Experience[] = [
  {
    title: 'Lead Engineer',
    company: 'Blue Origin',
    division: 'Lunar Data, AI & Applications · Lunar Permanence',
    period: '2024 – Present',
    current: true,
    bullets: [
      'Lead the five-person team that owns the platform that designs and simulates the lunar lander for NASA\'s Human Landing System program, automating vehicle design, simulation and performance tracking across every subsystem.',
      'Built the source-of-truth application for technical performance measures and design parameters from scratch, after engineers said scattered Excel copies were causing design errors. Every systems engineering team across the lunar program now uses it.',
      'Keep the program\'s CUI data under role-level access control on a git-style architecture with a full change history, so every change is attributable and reversible. Worked with Security and Export Control to get the system approved to manage CUI in AWS GovCloud under ITAR/EAR and NIST 800-171.',
      'Defined penetration-testing infrastructure with NASA counterparts, giving NASA pentesters a sandboxed deployment on AWS WorkSpaces, and work with Blue Origin\'s NASA representative, who presents data from the system to NASA.',
      'Built a few AI agents, including one on the source-of-truth application that connects through MCP and answers technical performance measure and design parameter questions for engineers across the lunar program.',
      'Keep that agent accurate and safe on CUI and export-controlled data. A test suite pairs each question with a SQL query that verifies the expected answer, every request runs under the user\'s own auth token so the agent sees only the data that user may access, and guardrails keep it on task. It cross-references other internal tools, flags contradictions and points engineers to who can confirm. Evals are next.',
      'Moved high-volume, interdependent analysis and simulation jobs to an event-driven architecture on Kubernetes with Terraform, so work fans out instead of queueing. End-to-end simulation time fell by 40%.',
      'Ship to production through a Gitflow workflow with a feature flag service (including Unleash) and mostly fully automated deployments with product verification in the loop. Automated unit, integration, synthetic, load and end-to-end tests cover most changes, and Datadog monitoring and alerting catch issues before users see them.',
      'Through our AI Champions groups, help engineers adopt AI and learn to build with it, and encourage non-software engineers to build interactive report web pages in place of static reports, so data is easier to share and explain.',
      'Promoted from Software Engineer III to Lead Engineer on the same program.',
    ],
    tech: [
      'AWS GovCloud',
      'CUI / ITAR',
      'AI Agents',
      'MCP',
      'Agent Test Suite',
      'Python',
      'TypeScript',
      'React',
      'Terraform',
      'Kubernetes',
      'AWS',
      'DynamoDB',
      'PostgreSQL',
      'SQS/SNS',
      'Gitflow',
      'Feature Flags (Unleash)',
      'Datadog',
    ],
  },
  {
    title: 'Software Engineer II/III',
    company: 'Blue Origin',
    division: 'Enterprise Technology',
    period: '2022 – 2024',
    current: false,
    bullets: [
      'Ran platform services that other teams built on, including the user and file services, in Java and Python at 99.999% availability for space vehicle manufacturing, and was part of the team\'s on-call rotation.',
      'Built a search service on AWS OpenSearch with event-based index updates, giving teams one search that combines structured search with k-NN vector search.',
      'Used product and system metrics to decide what to change. Full page-load times showed some APIs were sending too much data, so I split them into finer-grained APIs and added progressive loading and rendering, making pages faster and feel faster. Backend load metrics let us scale ahead of expected spikes, and API performance metrics showed when to further normalize a SQL database.',
      'Led the migration of a production PostgreSQL database to AWS RDS Aurora: wrote the plan, built the infrastructure and metrics, and cut over with minimal disruption.',
      'Designed the load-testing strategy for tier 1 services.',
      'Owned multiple platform services for several business units on AWS and Kubernetes with Terraform and Datadog.',
    ],
    tech: [
      'Java',
      'Python',
      'AWS',
      'OpenSearch',
      'k-NN Vector Search',
      'SQS/SNS',
      'PostgreSQL',
      'RDS Aurora',
      'Terraform',
      'Kubernetes',
      'Datadog',
      'Load Testing',
      'On-call',
    ],
  },
  {
    title: 'Sr. Full Stack Software Engineer',
    company: 'Alteryx',
    division: 'Data Science R&D',
    period: '2020 – 2022',
    current: false,
    bullets: [
      'Lead engineer on an R&D team on AWS, Docker and Kubernetes; set designs and mentored engineers.',
      'Built an orchestration solution for ETL and data engineering workloads on Apache Airflow and Prefect.',
      'Worked the full stack, from API design and authentication to data visualization and frontend architecture, in Go, Rust, Python, Swift and TypeScript.',
      'Led R&D into network graphs that draw connections between disparate ideas in data science workflows.',
    ],
    tech: ['Go', 'Rust', 'Python', 'Swift', 'TypeScript', 'AWS', 'Docker', 'Kubernetes', 'Apache Airflow', 'Prefect'],
  },
  {
    title: 'Software Engineer',
    company: 'Alteryx',
    division: 'Broomfield, Colorado',
    period: '2019 – 2020',
    current: false,
    bullets: [
      'Designed, built and shipped Data Profiling, which lets users explore and get insights from their data, and presented it to the C-suite and shareholders.',
    ],
    tech: ['C++', 'C#', 'TypeScript', 'React'],
  },
  {
    // Concurrent with Blue Origin, so `current` stays false: one "Now" badge, on the day job.
    title: 'Founder & Engineer',
    company: 'Giskard Labs LLC',
    division: 'Independent products',
    period: '2026 – Present',
    current: false,
    bullets: [
      'Took AmigoWeGo, a group trip-planner, from zero to the App Store as a solo engineer (about 20 users): Rust and PostGIS backend, React and SwiftUI clients generated from one OpenAPI contract.',
      'Built sqllm, natural-language questions over SQL tables, with a 40-question evaluation comparing local models against Claude on a pass bar set before any run.',
    ],
    tech: ['Rust', 'PostGIS', 'React', 'SwiftUI', 'OpenAPI', 'LLM Evaluation'],
  },
];

export const education: Education[] = [
  {
    school: 'University of Colorado Boulder',
    degree: 'MS Computer Science, autonomous and cyber-physical systems',
    location: 'Colorado',
    note: 'expected December 2027',
  },
  {
    school: 'Galvanize',
    degree: 'Full Stack Immersive',
    location: 'Denver, Colorado',
    note: '2018',
  },
  {
    school: 'University of Louisville',
    degree: 'BS Kinesiology and Physiology',
    location: 'Kentucky',
    note: '2016',
  },
];
