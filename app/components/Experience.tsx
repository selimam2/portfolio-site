const jobs = [
  {
    company: "Shoplogix Inc.",
    location: "Oakville, ON",
    roles: [
      {
        title: "Software Engineer",
        period: "Sept 2025 – Present",
        bullets: [
          "Designed and delivered the serverless replacement for our legacy Lua (Iguana) integration platform: 5+ scripts became 3 Python services on AWS Lambda, with the automated tests, CI/CD, structured logging and code review it lacked.",
          "Built idempotency, retry and validation logic for duplicate, dropped and malformed ERP messages.",
          "Built 3 ERP integrations and have maintained 20+ in production (7+ live today) on Iguana, automating bidirectional work order and production data exchange between customer systems and the Shoplogix platform.",
          "Primary dev contact for 5+ enterprise accounts across textile, automotive, and confectionery verticals, supporting onboarding and ongoing reliability.",
          "Scope and estimate customer-funded feature requests, and work with Sales, Professional Services and leadership on the quote.",
          "Use AI-assisted development to quickly understand legacy Lua and third-party integration code, speeding up diagnosis of live failures across the 20+ integrations I have maintained (7+ live today).",
        ],
      },
      {
        title: "Software Engineer Co-op",
        period: "Sept 2024 – Dec 2024",
        bullets: [
          "Built data pipelines using SQS, C#, and REST APIs to aggregate analytics from 10 endpoints across 100+ SaaS servers.",
          "Reorganized PostgreSQL tables and added targeted indexes to centralize distributed data.",
          "Redesigned state management in a React application to eliminate data inconsistencies during import operations.",
          "Built automated repair processes for servers stuck in corrupted update states, cutting recovery time by 90%.",
        ],
      },
      {
        title: "Software Engineer Co-op",
        period: "Jan 2023 – Apr 2023",
        bullets: [
          "Refactored a legacy BI plugin using jQuery and optimized DOM manipulation, enabling multilingual support for 7+ languages.",
          "Integrated historical speed data into real-time machine views via REST APIs and Redux, enabling trend-based performance analysis.",
          "Developed unit and integration tests for the frontend (Jest) and backend APIs (Moq) to catch regressions and stabilize core workflows.",
        ],
      },
    ],
  },
  {
    company: "Cineplex Entertainment",
    location: "Toronto, ON",
    roles: [
      {
        title: "Software Engineer Co-op",
        period: "May 2022 – Sept 2022",
        bullets: [
          "Secured API infrastructure by implementing role-based access controls, request validation, and logging in Azure API Management.",
          "Automated payroll data transfers to Workday by scripting API calls with Power Automate, cutting manual processing time by 50%.",
          "Centralized 300+ engineering documents by parsing HTML from OneNote into structured Azure DevOps wiki articles via Python.",
        ],
      },
    ],
  },
  {
    company: "University of Waterloo",
    location: "Waterloo, ON",
    roles: [
      {
        title: "Teaching Assistant",
        period: "Sept 2021 – Dec 2021",
        bullets: [
          "Developed automated grading scripts and Selenium-based web scraping tools to streamline code submission review for 400+ students.",
        ],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-3xl mx-auto px-6 py-20 border-t border-zinc-100 dark:border-zinc-800">
      <h2 className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tracking-widest uppercase mb-12">
        Work Experience
      </h2>

      <div className="space-y-14">
        {jobs.map((job) => (
          <div key={job.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-6">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{job.company}</h3>
              <span className="sr-only">, </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{job.location}</span>
            </div>

            <div className="space-y-8">
              {job.roles.map((role) => (
                <div key={role.title + role.period}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
                    <h4 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{role.title}</h4>
                    <span className="sr-only"> · </span>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 font-mono">{role.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {role.bullets.map((bullet, i) => (
                      <li key={i} className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-zinc-300 dark:before:text-zinc-600">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
