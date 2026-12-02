export type StartingPackage = {
  name: string;
  amount: number;
  description: string;
};

export const startingPackages: StartingPackage[] = [
  { name: "Starter", amount: 2500, description: "A focused, professional website for a small business." },
  { name: "Business", amount: 6000, description: "More pages, richer content and additional functionality." },
  { name: "Custom", amount: 9000, description: "A more involved website shaped around your requirements." },
];

export const serviceOffers = [
  {
    number: "01",
    title: "Website design & development",
    description: "Business websites, service-led sites and multi-page digital experiences, designed around what visitors need to understand and do.",
    details: ["Responsive layouts", "Clear content structure", "Forms and enquiry paths", "Deployment and launch support"],
  },
  {
    number: "02",
    title: "Web applications & custom tools",
    description: "Purpose-built interfaces for workflows that need more than static pages, from internal tools to customer-facing applications.",
    details: ["Dashboards and portals", "Data-driven interfaces", "API integrations", "Workflow and state logic"],
  },
  {
    number: "03",
    title: "AI integration & automation",
    description: "Practical AI features connected to a real workflow, with clear boundaries, useful feedback and safeguards appropriate to the task.",
    details: ["AI-assisted features", "Structured model outputs", "Vision and language workflows", "Human review and safety controls"],
  },
  {
    number: "04",
    title: "Software prototypes & technical R&D",
    description: "Early technical concepts turned into testable prototypes, helping establish what is feasible before a larger build is planned.",
    details: ["Proofs of concept", "Technical exploration", "Architecture and feasibility", "Prototype interfaces"],
  },
];

export const projectSteps = [
  { number: "01", title: "Understand the brief", description: "We discuss the problem, intended audience, useful outcomes and any constraints already known." },
  { number: "02", title: "Agree the scope", description: "I prepare a proposal that identifies deliverables, the working schedule and the project price." },
  { number: "03", title: "Build and review", description: "The work is developed in stages, with agreed review points to keep decisions visible." },
  { number: "04", title: "Approve and hand over", description: "We review the agreed deliverables, settle the final payment and complete the handover." },
];
