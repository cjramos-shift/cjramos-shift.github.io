// Groups from the CV ("Competências"); years only where the CV states them.
const skillGroups = [
  {
    id: 'back-end',
    title: 'Back end',
    items: [
      { name: 'C#' },
      { name: '.NET Framework 4.7/4.8', years: 4 },
      { name: '.NET Core 3.1, 6 and 8', years: 2 },
      { name: 'ASP.NET MVC' },
      { name: 'Entity Framework' },
      { name: 'REST APIs and Web Services' },
      { name: 'RabbitMQ', years: 2 },
      { name: 'Java' },
      { name: 'Node.js' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [{ name: 'SQL Server / T-SQL', years: 5 }, { name: 'Oracle PL/SQL' }, { name: 'MySQL' }],
  },
  {
    id: 'front-end',
    title: 'Front end',
    items: [
      { name: 'JavaScript' },
      { name: 'React', years: 1 },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'SASS' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'data-integration',
    title: 'Data and integration',
    items: [{ name: 'Pentaho Data Integration' }, { name: 'Power BI' }],
  },
  {
    id: 'tools-practices',
    title: 'Tools and practices',
    items: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'Azure DevOps (TFS)' }, { name: 'Jira' }, { name: 'Scrum' }],
  },
  {
    id: 'personal-projects',
    title: 'Also used in personal projects',
    items: [
      { name: 'TypeScript' },
      { name: '.NET 10' },
      { name: 'SQLite' },
      { name: 'Vite' },
      { name: 'xUnit' },
      { name: 'Godot (C#)' },
    ],
  },
];

export default skillGroups;
