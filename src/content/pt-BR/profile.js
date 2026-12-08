// Rich text: plain strings, plus { emphasis } for highlighted words.
const profile = {
  role: 'Desenvolvedor Full Stack',
  location: 'Araraquara – SP',
  workModel: 'Híbrido e remoto',
  summary: [
    'Desenvolvedor Full Stack com ',
    { emphasis: 'mais de 5 anos de experiência' },
    ' em sistemas corporativos nas áreas de saúde, tributário privado e tributário público. Atuo do banco de dados à interface: C# .NET, SQL Server (T-SQL), Oracle (PL/SQL) e MySQL no back-end; JavaScript, React e Bootstrap no front-end. Especializado em criação de APIs e integrações entre sistemas, sustentação e evolução de sistemas em times ágeis (Scrum) e implantação de aplicações em larga escala, como o app Unimed SP Atende, para ',
    { emphasis: 'mais de 100 mil clientes' },
    '.',
  ],
  workAreas: ['Saúde', 'Tributário privado', 'Tributário público'],
  degree: 'Bacharelado em Ciência da Computação',
  languages: [{ language: 'Inglês', level: 'Intermediário avançado (B2), proficiência profissional' }],
};

export default profile;
