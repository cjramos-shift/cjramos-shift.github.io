// Texts for careerTimeline.js, by job id.
const experienceTexts = {
  smar: {
    role: 'Desenvolvedor Full Stack Pleno',
    sector: 'Tributário público',
    highlights: [
      ['Integro a equipe de Pesquisa e Desenvolvimento (P&D) responsável pela sustentação e evolução do sistema tributário da SMAR APD, com metodologia Scrum.'],
      ['Demandas gerenciadas no Azure DevOps (TFS): participo do planejamento, análise técnica, estimativa de esforço (Story Points) e desenvolvimento das soluções de cada sprint.'],
      ['Corrijo bugs, implemento melhorias e desenvolvo novas funcionalidades solicitadas por clientes, equipes de suporte e áreas de negócio.'],
    ],
  },
  imendes: {
    role: 'Analista de Sistemas Pleno',
    sector: 'Tributário privado',
    highlights: [
      ['Análise, desenvolvimento e manutenção de soluções a partir de demandas dos analistas de negócio, gerenciadas no Jira.'],
      ['Implementação de melhorias, correção de incidentes e criação de novas funcionalidades para sistemas corporativos.'],
    ],
  },
  'unimed-analyst': {
    role: 'Analista de Sistemas Júnior',
    sector: 'Saúde',
    highlights: [
      ['Desenvolvimento e manutenção de sistemas em C# .NET Framework, aprimorando funcionalidades e desempenho.'],
      ['Criação e suporte de APIs para integração de sistemas, melhorando a comunicação entre plataformas.'],
      ['Administração de banco de dados SQL Server: queries, funções e procedures para otimizar processos.'],
      ['Integrações com Pentaho Data Integration, ampliando a automação de processos de dados.'],
      ['Documentação e padronização de sistemas, garantindo consistência em futuras manutenções.'],
      [
        'Implantação do aplicativo Unimed SP Atende para ',
        { emphasis: 'mais de 100 mil clientes' },
        ': um dos responsáveis pela integração, implantação e sustentação.',
      ],
    ],
  },
  'unimed-intern': {
    role: 'Estagiário de Desenvolvimento Web',
    sector: 'Saúde',
    highlights: [
      ['Desenvolvimento de soluções internas e suporte a sistemas, reduzindo o tempo de resposta às demandas de TI.'],
      ['Análise de processos e regras de negócio para entregas alinhadas às necessidades do usuário final.'],
      ['Testes e homologação de novas funcionalidades antes da liberação aos usuários.'],
    ],
  },
};

export default experienceTexts;
