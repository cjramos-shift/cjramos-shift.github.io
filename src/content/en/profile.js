// Rich text: plain strings, plus { emphasis } for highlighted words.
const profile = {
  role: 'Full Stack Developer',
  location: 'Araraquara, SP – Brazil',
  workModel: 'Hybrid and remote',
  summary: [
    'Full Stack Developer with ',
    { emphasis: 'over 5 years of experience' },
    ' in enterprise systems for healthcare, private-sector tax and public-sector tax. I work from the database to the interface: C# .NET, SQL Server (T-SQL), Oracle (PL/SQL) and MySQL on the back end; JavaScript, React and Bootstrap on the front end. Specialized in building APIs and system integrations, maintaining and evolving systems in agile teams (Scrum), and rolling out large-scale applications such as the Unimed SP Atende app, used by ',
    { emphasis: 'over 100,000 customers' },
    '.',
  ],
  workAreas: ['Healthcare', 'Private-sector tax', 'Public-sector tax'],
  degree: 'Bachelor’s degree in Computer Science',
  languages: [{ language: 'English', level: 'Upper-intermediate (B2), professional working proficiency' }],
};

export default profile;
