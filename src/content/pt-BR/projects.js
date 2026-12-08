// Texts for projectCatalog.js, by project id.
const projectTexts = {
  cadin: {
    name: 'API CADIN Municipal',
    tagline: 'Consultas SQL dinâmicas e seguras para atender cada município sem novas implementações.',
    highlights: [
      ['API que executa dinamicamente consultas SQL previamente cadastradas pela equipe de suporte, recebendo parâmetros em formato chave-valor.'],
      ['Valida as informações e executa as consultas de forma segura e padronizada.'],
      ['Atende às necessidades de cada município ', { emphasis: 'sem novas implementações' }, '.'],
    ],
  },
  tasy: {
    name: 'Integração Tasy × Painel de Leitos',
    tagline: 'Status dos leitos em tempo real nas TVs do hospital.',
    highlights: [
      ['Integração entre o sistema de gestão hospitalar Tasy (Philips) e o painel de leitos SPSP, exibindo leitos ocupados, em limpeza e disponíveis.'],
      [{ emphasis: 'Criação de 3 APIs' }, ' em .NET Framework 4.8 consultando views específicas no banco Oracle.'],
      ['Painel automatizado com ', { emphasis: 'status em tempo real' }, ' nas TVs do hospital, otimizando o controle de limpeza e liberação de leitos.'],
    ],
  },
  acervo: {
    name: 'Acervo',
    tagline: 'POC de gerenciamento de conteúdos para estudo e anotação.',
    highlights: [
      ['Organização por Grupo › Categoria, ', { emphasis: 'editor WYSIWYG' }, ' com armazenamento em Markdown, anexos (links, imagens e arquivos) e busca textual insensível a acentos e maiúsculas.'],
      ['Back-end em .NET 10 com ASP.NET Core e EF Core + SQLite; erros padronizados (ProblemDetails) e upload com verificação de assinatura binária.'],
      ['Front-end em React 19 com TypeScript, Vite e editor Tiptap.'],
      [{ emphasis: 'Clean Architecture nas duas pontas' }, ', com regra de dependência verificada automaticamente, e 64 métodos de teste (xUnit) no back-end.'],
    ],
  },
  reparatudo: {
    name: 'ReparaTudo',
    tagline: 'Sistema de gestão de ordens de serviço (projeto pessoal).',
    highlights: [
      ['Sistema completo em ASP.NET Core 8 (MVC, Entity Framework, MySQL) para portfólio da empresa, solicitação de orçamentos e gestão de ordens de serviço.'],
      ['Cadastro de clientes, histórico, anexos e controle de status; autenticação por cookie com BCrypt.'],
      ['Geração de ', { emphasis: 'contratos em PDF' }, ' personalizáveis pelo administrador e assinados pelos técnicos no sistema.'],
      ['Armazenamento de anexos e contratos via FTP integrado à base de dados.'],
    ],
  },
  soturno: {
    name: 'Soturno',
    tagline: 'RPG roguelite por turnos com mecânica de extração.',
    highlights: [
      ['Dungeon crawler em pixel art isométrica: entrar na masmorra, explorar, lutar e ', { emphasis: 'sair vivo' }, ' para manter o espólio, voltando à vila entre as expedições.'],
      ['Regras do jogo isoladas do motor em camadas (Domain, Application, Infrastructure), com ', { emphasis: '155 métodos de teste' }, ' (xUnit).'],
      ['Masmorras procedurais, save/load, itens com raridades e afixos e sistema de magias.'],
    ],
  },
  pokedex: {
    name: 'Pokédex',
    tagline: 'Um dos meus primeiros projetos: uma Pokédex que consome a PokéAPI.',
    highlights: [
      ['Listagem em grade, detalhes de cada Pokémon e aba de status, com dados buscados da PokéAPI via fetch.'],
      ['Layout responsivo feito com HTML, CSS e JavaScript.'],
    ],
  },
};

export default projectTexts;
