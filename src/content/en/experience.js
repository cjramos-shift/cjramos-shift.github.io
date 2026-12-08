// Texts for careerTimeline.js, by job id.
const experienceTexts = {
  smar: {
    role: 'Mid-level Full Stack Developer',
    sector: 'Public-sector tax',
    highlights: [
      ['Member of the Research and Development (R&D) team that maintains and evolves SMAR APD’s tax management system, working with Scrum.'],
      ['Work items managed in Azure DevOps (TFS): I take part in sprint planning, technical analysis, effort estimation (Story Points) and development of each sprint’s solutions.'],
      ['I fix bugs, deliver improvements and build new features requested by customers, support teams and business areas.'],
    ],
  },
  imendes: {
    role: 'Mid-level Systems Analyst',
    sector: 'Private-sector tax',
    highlights: [
      ['Analysis, development and maintenance of solutions based on requirements from business analysts, managed in Jira.'],
      ['Delivery of improvements, incident fixes and new features for enterprise systems.'],
    ],
  },
  'unimed-analyst': {
    role: 'Junior Systems Analyst',
    sector: 'Healthcare',
    highlights: [
      ['Development and maintenance of C# .NET Framework systems, improving features and performance.'],
      ['Built and supported APIs for system integration, improving communication between platforms.'],
      ['SQL Server database administration: queries, functions and stored procedures to optimize processes.'],
      ['Integrations with Pentaho Data Integration, expanding the automation of data processes.'],
      ['System documentation and standardization, ensuring consistency in future maintenance.'],
      [
        'Rollout of the Unimed SP Atende app to ',
        { emphasis: 'over 100,000 customers' },
        ': one of the people responsible for its integration, deployment and support.',
      ],
    ],
  },
  'unimed-intern': {
    role: 'Web Development Intern',
    sector: 'Healthcare',
    highlights: [
      ['Development of internal solutions and system support, reducing response time to IT requests.'],
      ['Analysis of processes and business rules to deliver solutions aligned with end users’ needs.'],
      ['Testing and acceptance of new features before release to users.'],
    ],
  },
};

export default experienceTexts;
