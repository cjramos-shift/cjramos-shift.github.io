// Texts for projectCatalog.js, by project id.
const projectTexts = {
  cadin: {
    name: 'CADIN Municipal API',
    tagline: 'Dynamic, secure SQL queries that serve each municipality without new development.',
    highlights: [
      ['API that dynamically runs SQL queries previously registered by the support team, receiving parameters as key-value pairs.'],
      ['Validates the input and runs the queries in a secure, standardized way.'],
      ['Meets each municipality’s needs ', { emphasis: 'without new development' }, '.'],
    ],
  },
  tasy: {
    name: 'Tasy × Bed Tracking Dashboard Integration',
    tagline: 'Real-time bed status on the hospital’s TV screens.',
    highlights: [
      ['Integration between the Tasy hospital management system (Philips) and the SPSP bed dashboard, showing occupied, cleaning and available beds.'],
      [{ emphasis: 'Built 3 APIs' }, ' in .NET Framework 4.8 querying specific views in the Oracle database.'],
      ['Automated dashboard with ', { emphasis: 'real-time status' }, ' on the hospital’s TVs, improving control over bed cleaning and release.'],
    ],
  },
  acervo: {
    name: 'Acervo',
    tagline: 'Proof of concept for managing study content and notes.',
    highlights: [
      ['Content organized by Group › Category, a ', { emphasis: 'WYSIWYG editor' }, ' stored as Markdown, attachments (links, images and files) and accent- and case-insensitive text search.'],
      ['.NET 10 back end with ASP.NET Core and EF Core + SQLite; standardized errors (ProblemDetails) and uploads checked by binary signature.'],
      ['React 19 front end with TypeScript, Vite and the Tiptap editor.'],
      [{ emphasis: 'Clean Architecture on both ends' }, ', with the dependency rule checked automatically, and 64 test methods (xUnit) on the back end.'],
    ],
  },
  reparatudo: {
    name: 'ReparaTudo',
    tagline: 'Service order management system (personal project).',
    highlights: [
      ['Complete ASP.NET Core 8 system (MVC, Entity Framework, MySQL) for a company showcase, quote requests and service order management.'],
      ['Customer records, history, attachments and status tracking; cookie authentication with BCrypt.'],
      ['Generation of ', { emphasis: 'PDF contracts' }, ' that the administrator can customize and technicians sign in the system.'],
      ['Attachments and contracts stored over FTP, linked to the database.'],
    ],
  },
  soturno: {
    name: 'Soturno',
    tagline: 'Turn-based roguelite RPG with an extraction mechanic.',
    highlights: [
      ['Isometric pixel-art dungeon crawler: enter the dungeon, explore, fight and ', { emphasis: 'get out alive' }, ' to keep the loot, returning to the village between expeditions.'],
      ['Game rules isolated from the engine in layers (Domain, Application, Infrastructure), with ', { emphasis: '155 test methods' }, ' (xUnit).'],
      ['Procedural dungeons, save/load, items with rarities and affixes, and a spell system.'],
    ],
  },
  pokedex: {
    name: 'Pokédex',
    tagline: 'One of my first projects: a Pokédex powered by the PokéAPI.',
    highlights: [
      ['Grid listing, details for each Pokémon and a stats tab, with data fetched from the PokéAPI.'],
      ['Responsive layout built with HTML, CSS and JavaScript.'],
    ],
  },
};

export default projectTexts;
