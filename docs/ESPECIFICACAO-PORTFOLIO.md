# Portfólio — Cláudio Ramos · Especificação

| Item | Valor |
|---|---|
| Documento | Especificação técnica e funcional |
| Versão | **1.4** (todas as dúvidas respondidas · Fase 4 implementada — ver §12.7) |
| Nome do projeto | **Portfólio "VaporOS"** (ND-01 ✅) |
| Repositório / URL | `cjramos-shift.github.io` → **`https://cjramos-shift.github.io/`** (ID-01 = A) |
| Pasta local | `D:\Repositorio\cjramos-shift.github.io` |
| Data | 08/12/2026 |
| Status | 🟢 **Fase 4 (contato) entregue** (§12.7) — falta você publicar o Apps Script ([guia](CONTATO-APPS-SCRIPT.md)) para o teste de ponta a ponta (AC06); depois, Fase 5 (polimento) |
| Stack | React **19.3.1** · Vite **8.4.1** · **JavaScript** · CSS Modules · GitHub Pages (todas aprovadas — §8) |
| Ambiente verificado | Node.js **24.11.0** · npm **11.6.1** |

> **Regra de trabalho deste documento**
> Cada fase só começa com as dúvidas que a afetam respondidas. Eu **não** implemento com lacunas, **não** instalo biblioteca não aprovada e **não** quebro o padrão definido aqui para "entregar rápido". Ao fim de cada fase há um registro (§12) e uma pausa para sua validação. Premissas novas podem ser aprovadas em bloco com *"premissas ok"*.

## Histórico de revisões

| Versão | O que mudou |
|---|---|
| 1.0 | Primeira versão da especificação |
| 1.1 | **(a)** Respostas ID-01 a ID-08 e premissas ND aplicadas · **(b)** **Currículo (PDF) passa a ser a fonte de verdade** do conteúdo: estágio, Pentaho, projeto **Tasy × Painel de Leitos**, competências com anos de experiência, **formação** e **idiomas** (§2) · **(c)** Site **bilíngue pt-BR/inglês** (ID-08 = B): nova decisão AD13, premissas **ND-16 a ND-23** · **(d)** Nova dúvida **ID-09** (telefone no PDF) · **(e)** Pasta renomeada para `cjramos-shift.github.io` · **(f)** **Fase 1 implementada** e **§12 Registro de implementação** |
| 1.2 | **ND-16 a ND-23 aprovadas** ("pode seguir com todas as premissas adotadas") · **ID-09 = A** (PDF publicado como está, com telefone) · **Fase 2 implementada** (§12.5) |
| 1.4 | Fase 3 aprovada ("Aprovado, siga") · **Fase 4 implementada** (§12.7) · novas premissas **ND-24 a ND-27** · §5.4 (assinatura do adaptador e local da URL), RNF07 e RNF08 atualizados |
| 1.3 | Fase 2 aprovada ("Aprovado, siga") · **Fase 3 implementada** (§12.6) · §5.2 atualizada com os arquivos reais (`personalDetails.js`, `careerTimeline.js`, `projectCatalog.js`, `avatar.jpg`, componentes de `ui/`) |

### Como suas decisões alteraram a especificação

| Sua decisão | Onde e como foi aplicada |
|---|---|
| **ID-01 = A** (site de usuário) | Repositório `cjramos-shift.github.io`, `base: '/'` no Vite, pasta local renomeada |
| **ID-02 = A** (Apps Script + planilha) | Adaptador `sendContactMessage` para Apps Script com envio `text/plain` (§5.4); passo a passo do script entra na Fase 4 |
| **ID-03** (dados) | E-mail `cjramos96@protonmail.com`, Araraquara – SP, híbrido e remoto, LinkedIn e GitHub (§2.1). **Telefone não aparece no site** |
| **ID-04** (currículo) | PDF recebido; só pt-BR; nome `curriculo-claudio-ramos.pdf` |
| **ID-09 = A** | O PDF é publicado **como está** (com telefone), por sua decisão; o site continua sem exibir o telefone |
| **ND-16 a ND-23** | Aprovadas: i18n sem biblioteca (AD13), tradução minha com sua revisão, teste de paridade, idioma inicial, **seções na URL em inglês** (`#about`…), Open Graph em pt-BR, botão do currículo em inglês indicando PDF em português, nomes próprios não traduzidos |
| **ID-05** (5a–5e) | Todas as dependências aprovadas; **JavaScript**; VT323 + Atkinson Hyperlegible auto-hospedadas (§8) |
| **ID-06** (ReparaTudo) | **Destacado com link para o repositório**, por sua decisão (projeto pessoal, nunca comercializado). Limpeza do repositório permanece só como recomendação (§11) |
| **ID-07** (CADIN) | Publicação autorizada; stack **C# .NET + SQL Server**; texto qualitativo (sem métrica) |
| **ID-08 = B** (bilíngue) | AD13 (i18n sem biblioteca), estrutura de conteúdo por idioma, alternância de idioma, ND-16 a ND-23 |
| **ND-04** (foto) | Avatar do GitHub, **copiado para o projeto** (`public/images/avatar.png`), sem requisição ao GitHub em tempo de execução |
| **ND-05** (IA) | Nota de transparência em **Soturno** e **Acervo** |
| **ND-09** (formação/idiomas) | Agora informados pelo currículo → **incluídos** em Sobre mim |
| Demais ND | Aceitas como recomendadas (sua observação: "as que não respondi podem ser consideradas com a sua recomendação") |

## Sumário

1. [Entendimento da demanda](#1-entendimento-da-demanda)
2. [Conteúdo do portfólio](#2-conteúdo-do-portfólio)
3. [Requisitos funcionais](#3-requisitos-funcionais)
4. [Requisitos não funcionais](#4-requisitos-não-funcionais)
5. [Arquitetura](#5-arquitetura)
6. [UI/UX](#6-uiux)
7. [Padrões de código](#7-padrões-de-código)
8. [Dependências](#8-dependências)
9. [Plano de implementação, critérios de aceite e riscos](#9-plano-de-implementação-critérios-de-aceite-e-riscos)
10. [Dúvidas](#10-dúvidas)
11. [Recomendações fora do escopo](#11-recomendações-fora-do-escopo)
12. [Registro de implementação](#12-registro-de-implementação)

---

## 1. Entendimento da demanda

### 1.1 O que será construído

Um **site estático de portfólio profissional**, publicado no **GitHub Pages** e divulgado no LinkedIn, cuja interface imita um **sistema operacional retrô com estética vaporwave** ("VaporOS"): área de trabalho com papel de parede, ícones, janelas que abrem, fecham, minimizam e podem ser arrastadas, barra de tarefas e menu Iniciar. Cada "programa" do sistema é uma seção do portfólio (Sobre mim, Experiência, Habilidades, Projetos, Currículo, Contato). O site é **bilíngue (pt-BR e inglês)**.

O objetivo é ser **bonito, apresentável e fácil de navegar, sem exagero**: a estética retrô fica na moldura (janelas, ícones, papel de parede); o conteúdo dentro das janelas é **limpo, legível e direto**, porque quem lê é um recrutador com pouco tempo.

### 1.2 Público e cenário de uso

| Quem | Como chega | O que precisa em até ~30 segundos |
|---|---|---|
| Recrutador(a) / RH | Link no perfil ou em mensagem do LinkedIn, **frequentemente pelo celular** | Nome, cargo, resumo, tecnologias principais, **baixar o currículo**, **contato** |
| Tech lead / entrevistador(a) | Link no currículo ou no LinkedIn, em geral no computador | Projetos com **detalhes técnicos** e link para o código |
| Recrutador(a) internacional | Link com `?lang=en` ou navegador em inglês | O mesmo, em inglês |

Consequência de projeto: **a primeira tela já mostra o essencial** (janela "Sobre mim" aberta automaticamente com nome, cargo, resumo e botões de ação). Explorar o "sistema operacional" é um bônus, nunca uma exigência para achar a informação.

### 1.3 Escopo (dentro)

| # | Item |
|---|---|
| 1 | Área de trabalho retrô/vaporwave com ícones, janelas, barra de tarefas e menu Iniciar |
| 2 | Seções: **Sobre mim** (descrição, dados pessoais, formação, idiomas), **Experiência**, **Habilidades**, **Projetos** (profissionais e GitHub), **Currículo** (download do PDF), **Contato** |
| 3 | **Formulário de contato** via Google Apps Script → planilha + e-mail de aviso, e links diretos (e-mail, LinkedIn, GitHub) |
| 4 | **Modo portátil** (celular/tablet estreito): mesma metáfora de SO, com janelas em tela cheia |
| 5 | **Dois idiomas** (pt-BR e inglês) com alternância na barra de tarefas e no menu Iniciar |
| 6 | Links diretos para seções (ex.: `…/#projects`, `…/?lang=en#projects`) para usar no LinkedIn |
| 7 | Pré-visualização correta ao compartilhar o link (Open Graph) e conteúdo mínimo sem JavaScript |
| 8 | Publicação automatizada no GitHub Pages a cada `push` na branch `main` |
| 9 | UI/UX segundo os 6 princípios pedidos (§6.9) e Clean Code (§7) |

### 1.4 Fora do escopo (a menos que você peça)

Back-end próprio · banco de dados · painel administrativo · blog · player de música/sons · tela de *boot* · jogos/easter eggs · tema claro/escuro alternável · busca no site · analytics/rastreamento · busca dos repositórios pela API do GitHub em tempo de execução (AD8) · **currículo em inglês** (ID-04: só pt-BR) · Open Graph por idioma (ND-21).

### 1.5 Como interpretei os termos

| Termo do enunciado | Interpretação adotada |
|---|---|
| "Navegação semelhante a um sistema operacional" | Ícones na área de trabalho + menu Iniciar + barra de tarefas; cada seção abre como **janela**. No celular, os ícones viram uma grade de "apps" e a janela ocupa a tela |
| "Não muito exagerado" | Efeitos (grade, sol, scanlines) **só no papel de parede**; janelas com texto limpo; sem sons, sem animações longas, sem tela de *boot* |
| "Dados pessoais e contatos" | Exatamente os do ID-03: cidade/UF, modalidade de trabalho, e-mail, LinkedIn, GitHub |
| "Descrição profissional" | Resumo do currículo + áreas de atuação + formação + idiomas |
| "Baixar meu currículo" | Botão que baixa o **PDF fornecido** (pt-BR) |
| "Projetos hospedados no GitHub" | Cartões **curados** com descrição técnica, stack e links (repositório e demo, quando houver) |
| "Enviar e-mail ou alimentar uma planilha" | Apps Script: grava na planilha **e** envia e-mail de aviso (ID-02 = A) |
| "HTML, CSS, JS e React" | React + JavaScript; HTML/CSS próprios, **sem** framework CSS (AD7) |

---

## 2. Conteúdo do portfólio

> **Fonte de verdade: o currículo em PDF** (recebido em 07/12/2026). Recrutadores vão comparar o site com o PDF que baixam, então os dois não podem se contradizer. Os textos ficam em **módulos de conteúdo por idioma** (`src/content/pt-BR/`, `src/content/en/`), separados dos componentes (AD2, AD13). Abaixo, a versão pt-BR; a versão em inglês é traduzida por mim e revisada por você (ND-17).

### 2.1 Perfil

| Campo | Valor |
|---|---|
| Nome | **Cláudio Ramos** |
| Cargo | **Desenvolvedor Full Stack** · *Full Stack Developer* |
| Localização | **Araraquara – SP** |
| Modalidade | **Híbrido e remoto** |
| E-mail | **cjramos96@protonmail.com** |
| LinkedIn | **https://www.linkedin.com/in/claudiojcramos/** |
| GitHub | **https://github.com/cjramos-shift** |
| Foto | Avatar do GitHub, copiado para `public/images/avatar.png` (ND-04) |
| Áreas de atuação | Saúde · Tributário privado · Tributário público |
| Telefone | **Não exibido no site** (ID-03); ver ID-09 sobre o PDF |

**Resumo profissional** (texto do currículo):

> Desenvolvedor Full Stack com **mais de 5 anos de experiência** em sistemas corporativos nas áreas de saúde, tributário privado e tributário público. Atuo do banco de dados à interface: C# .NET, SQL Server (T-SQL), Oracle (PL/SQL) e MySQL no back-end; JavaScript, React e Bootstrap no front-end. Especializado em criação de APIs e integrações entre sistemas, sustentação e evolução de sistemas em times ágeis (Scrum) e implantação de aplicações em larga escala, como o app Unimed SP Atende, para **mais de 100 mil clientes**.

**Formação:** Bacharelado em Ciência da Computação — Universidade Paulista (UNIP), Araraquara · 01/2017 – 06/2021.
**Idiomas:** Inglês — intermediário avançado (B2), proficiência profissional.

### 2.2 Experiência (texto do currículo)

**Desenvolvedor Full Stack Pleno — SMAR APD** · Ribeirão Preto, SP · **07/2025 – atual** · Tributário público
- Integro a equipe de Pesquisa e Desenvolvimento (P&D) responsável pela sustentação e evolução do sistema tributário da SMAR APD, com metodologia Scrum.
- Demandas gerenciadas no Azure DevOps (TFS): participo do planejamento, análise técnica, estimativa de esforço (Story Points) e desenvolvimento das soluções de cada sprint.
- Corrijo bugs, implemento melhorias e desenvolvo novas funcionalidades solicitadas por clientes, equipes de suporte e áreas de negócio.
- Desenvolvi a API CADIN Municipal (link para o projeto, §2.4).

**Analista de Sistemas Pleno — IMendes** · Ribeirão Preto, SP · **01/2025 – 07/2025** · Tributário privado
- Análise, desenvolvimento e manutenção de soluções a partir de demandas dos analistas de negócio, gerenciadas no Jira.
- Implementação de melhorias, correção de incidentes e criação de novas funcionalidades para sistemas corporativos.

**Analista de Sistemas Júnior — Unimed Araraquara** · Araraquara, SP · **07/2021 – 01/2025** · Saúde
- Desenvolvimento e manutenção de sistemas em C# .NET Framework, aprimorando funcionalidades e desempenho.
- Criação e suporte de APIs para integração de sistemas, melhorando a comunicação entre plataformas.
- Administração de banco de dados SQL Server: queries, funções e procedures para otimizar processos.
- Integrações com Pentaho Data Integration, ampliando a automação de processos de dados.
- Documentação e padronização de sistemas, garantindo consistência em futuras manutenções.
- Implantação do aplicativo Unimed SP Atende para **mais de 100 mil clientes**: um dos responsáveis pela integração, implantação e sustentação.
- Desenvolvi a Integração Tasy × Painel de Leitos (link para o projeto, §2.4).

**Estagiário de Desenvolvimento Web — Unimed Araraquara** · Araraquara, SP · **12/2019 – 06/2021** · Saúde
- Desenvolvimento de soluções internas e suporte a sistemas, reduzindo o tempo de resposta às demandas de TI.
- Análise de processos e regras de negócio para entregas alinhadas às necessidades do usuário final.
- Testes e homologação de novas funcionalidades antes da liberação aos usuários.

### 2.3 Habilidades (grupos do currículo)

| Grupo | Itens (anos de experiência quando informados no currículo) |
|---|---|
| Back-end | C# · .NET Framework 4.7/4.8 (4 anos) · .NET Core 3.1, 6 e 8 (2 anos) · ASP.NET MVC · Entity Framework · APIs REST e Web Services · RabbitMQ (2 anos) · Java · Node.js |
| Banco de dados | SQL Server / T-SQL (5 anos) · Oracle PL/SQL · MySQL |
| Front-end | JavaScript · React (1 ano) · HTML · CSS · SASS · Bootstrap |
| Dados e integração | Pentaho Data Integration · Power BI |
| Ferramentas e práticas | Git · GitHub · Azure DevOps (TFS) · Jira · Scrum |
| **Também utilizei em projetos pessoais** | TypeScript · .NET 10 · SQLite · Vite · xUnit · Godot (C#) — *grupo adicional, não presente no currículo (ND-03)* |

Sem barras ou porcentagens de "nível"; os anos do currículo já são a informação objetiva.

### 2.4 Projetos

**Ordem de exibição (ND-03):** profissionais primeiro (CADIN → Tasy), depois GitHub (Acervo → ReparaTudo → Soturno → Pokédex).

#### Profissional — API CADIN Municipal · SMAR APD · tributário público
- API que executa dinamicamente consultas SQL previamente cadastradas pela equipe de suporte, recebendo parâmetros em formato **chave-valor**.
- Valida as informações e executa as consultas de forma **segura e padronizada**.
- Atende às necessidades de cada município **sem novas implementações**.
- **Stack:** C# .NET · SQL Server. Sem link (código da empresa).

#### Profissional — Integração Tasy × Painel de Acompanhamento de Leitos · Unimed Araraquara · saúde
- Integração entre o sistema de gestão hospitalar **Tasy (Philips)** e o painel de leitos SPSP, exibindo leitos ocupados, em limpeza e disponíveis.
- Criação de **3 APIs** em .NET Framework 4.8 consultando views específicas no banco Oracle.
- Painel automatizado com **status em tempo real** nas TVs do hospital, otimizando o controle de limpeza e liberação de leitos.
- **Stack:** C# · .NET Framework 4.8 · Oracle. Sem link (código da empresa).

#### GitHub — Acervo (`acervo-gerenciador`) · out/2026
- POC de gerenciamento de conteúdos para estudo e anotação: organização por Grupo › Categoria, **editor WYSIWYG** com armazenamento em Markdown, anexos (links, imagens, arquivos) e **busca textual** insensível a acentos e maiúsculas.
- **Back-end:** .NET 10 · ASP.NET Core · EF Core + SQLite · erros padronizados (ProblemDetails) · upload com verificação de assinatura binária.
- **Front-end:** React 19 · TypeScript · Vite · editor Tiptap.
- **Arquitetura:** Clean Architecture **nas duas pontas**, com regra de dependência verificada · 64 métodos de teste (xUnit) no back-end.
- **Transparência (ND-05):** *desenvolvido com IA generativa (Claude) como par de programação; especificação e decisões revisadas e aprovadas por mim.*
- Link: repositório.

#### GitHub — ReparaTudo · Sistema de gestão de ordens de serviço · projeto pessoal · 2024–2025
- Sistema completo em **ASP.NET Core 8** (MVC, Entity Framework, MySQL) para portfólio da empresa, solicitação de orçamentos e gestão de ordens de serviço.
- Cadastro de clientes, histórico, anexos e controle de status; autenticação por cookie com **BCrypt**.
- Geração de **contratos em PDF** personalizáveis pelo administrador e assinados pelos técnicos no sistema.
- Armazenamento de anexos e contratos via **FTP** integrado à base de dados.
- Link: repositório (ID-06).

#### GitHub — Soturno · nov–dez/2026 · *em desenvolvimento*
- **RPG dungeon crawler roguelite** por turnos, com mecânica de **extração** (entrar, explorar, lutar, sair vivo para manter o espólio) e retorno à vila entre expedições; pixel art em visão isométrica.
- **Stack:** Godot 4.7 (.NET) · C#.
- **Arquitetura:** regras do jogo isoladas do motor em camadas (`Domain`, `Application`, `Infrastructure`) + projeto Godot · **155 métodos de teste** (xUnit) · masmorras procedurais, save/load, itens com raridades e afixos, sistema de magias.
- **Transparência (ND-05):** mesma nota do Acervo.
- Link: repositório.

#### GitHub — Pokédex · 2021 (atualizado em 2024)
- Um dos primeiros projetos: Pokédex consumindo a **PokéAPI** com listagem em grade, detalhes, aba de status e layout responsivo.
- **Stack:** HTML · CSS · JavaScript (`fetch`) · Bootstrap 4 · Font Awesome.
- Links: repositório e **demo ao vivo** (`https://cjramos-shift.github.io/pokedex/` — continua funcionando com o site de usuário).

### 2.5 Regras de conteúdo

| ID | Regra |
|---|---|
| RC01 | Textos vivem **somente** em `src/content/` (conteúdo) e `src/i18n/` (rótulos da interface); componentes não contêm texto fixo (DRY) |
| RC02 | Experiências em ordem **cronológica inversa**; a atual fica aberta por padrão |
| RC03 | Todo projeto tem: nome, período, contexto (profissional/pessoal), resumo de 1 linha, destaques técnicos, stack e links (quando houver) |
| RC04 | Projetos profissionais **nunca** exibem código, nomes de clientes/municípios ou dados internos |
| RC05 | Dados pessoais exibidos são **exatamente** os do ID-03 |
| RC06 | Links externos abrem em nova aba com `rel="noopener noreferrer"` e indicação visual/textual de link externo |
| RC07 | Conteúdo do site **consistente com o PDF**: ao atualizar o currículo, atualizar `src/content/` (e vice-versa) |
| RC08 | Os dois idiomas têm **a mesma estrutura** de conteúdo (mesmas chaves, mesma quantidade de itens) — verificado por teste automatizado (ND-18) |

---

## 3. Requisitos funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF01 | Exibir a **área de trabalho** com papel de parede, ícones das seções e barra de tarefas | Must |
| RF02 | Abrir a janela **Sobre mim** automaticamente ao carregar (quando a URL não indicar outra seção) | Must |
| RF03 | Abrir uma seção por **clique simples**, toque ou **Enter/Espaço** no ícone (AD9) | Must |
| RF04 | Janelas com **fechar**, **minimizar** e **trazer para frente** (foco); **uma instância por seção** (AD5) | Must |
| RF05 | **Arrastar** janelas pela barra de título (somente modo área de trabalho); a janela nunca sai inteira da tela | Should |
| RF06 | **Barra de tarefas** com botão Iniciar, um botão por janela aberta, **seletor de idioma (PT/EN)** e relógio | Must |
| RF07 | **Menu Iniciar** listando todas as seções em texto + troca de idioma | Must |
| RF08 | **Sobre mim**: foto, nome, cargo, resumo, áreas de atuação, botões de ação (Projetos, Baixar currículo, Contato), dados pessoais, formação e idiomas | Must |
| RF09 | **Experiência**: linha do tempo com cada emprego **recolhido** (cargo, empresa, período) e detalhes ao expandir | Must |
| RF10 | **Habilidades**: tecnologias agrupadas (§2.3) | Must |
| RF11 | **Projetos**: "explorador de arquivos" com pastas *Profissionais* e *GitHub*; o **detalhe aparece na mesma janela** com caminho (*breadcrumb*) e botão Voltar (AD10) | Must |
| RF12 | **Currículo**: janela com resumo do arquivo e botão **Baixar PDF**; em inglês, o rótulo informa que o arquivo está em português | Must |
| RF13 | **Contato**: links diretos (e-mail com botão copiar, LinkedIn, GitHub) e **formulário** | Must |
| RF14 | Formulário com validação, estados *enviando / enviado / erro*, *honeypot* e aviso de privacidade (LGPD) | Must |
| RF15 | **Modo portátil** (< 900 px): grade de apps; janela em tela cheia, uma por vez, com botão Voltar | Must |
| RF16 | **Link direto** por seção via hash (ND-20: `#about`, `#experience`, `#skills`, `#projects`, `#resume`, `#contact`). Área de trabalho: a janela em foco **substitui** o hash (`replaceState`). Modo portátil: cada janela aberta **empilha** uma entrada (`pushState`), para o Voltar do sistema fechá-la | Should |
| RF17 | Pré-visualização no LinkedIn (título, descrição e imagem Open Graph) e conteúdo essencial em `<noscript>` | Must |
| RF18 | Página 404 do GitHub Pages redirecionando para a área de trabalho | Could |
| RF19 | **Idioma**: inicial por `?lang=` → preferência salva → idioma do navegador (`pt*` = pt-BR, demais = inglês); trocar o idioma atualiza todo o texto **sem recarregar** e sem fechar janelas | Must |

---

## 4. Requisitos não funcionais

| ID | Requisito |
|---|---|
| RNF01 | **Acessibilidade**: meta **WCAG 2.2 AA** — contraste mínimo 4.5:1 (texto) e 3:1 (elementos gráficos e texto grande), operação completa por teclado, foco sempre visível, alvos de toque ≥ **44×44 px**, textos alternativos, `lang` do `<html>` atualizado conforme o idioma |
| RNF02 | **Movimento**: respeitar `prefers-reduced-motion`; nenhum efeito (scanline, brilho, *glitch*) **sobre texto** |
| RNF03 | **Responsivo**: área de trabalho ≥ 900 px; modo portátil < 900 px; funcionar de 320 px a 2560 px |
| RNF04 | **Desempenho**: JS inicial ≤ 120 KB gzip; papel de parede em CSS/SVG; fontes `woff2` com `font-display: swap`; Lighthouse ≥ **90** em Performance, Acessibilidade, Boas práticas e SEO (mobile) |
| RNF05 | **Compatibilidade**: duas últimas versões de Chrome, Edge, Firefox e Safari (desktop e mobile); sem Internet Explorer |
| RNF06 | **Hospedagem estática**: nada que exija servidor |
| RNF07 | **Privacidade**: sem cookies e sem rastreamento. O único dado guardado no navegador é a **preferência de idioma** (`localStorage`, sem dado pessoal). O formulário envia apenas os campos visíveis, o idioma do site (não pessoal) e o campo-armadilha vazio; aviso de finalidade (LGPD) junto ao formulário |
| RNF08 | **Segurança**: nenhum segredo no repositório; links externos com `noopener noreferrer`; sem `dangerouslySetInnerHTML`; Content-Security-Policy **só no build de produção** (Fase 5), liberando o Apps Script — `connect-src` precisa de `https://script.google.com` **e** `https://script.googleusercontent.com` (o POST é redirecionado para lá) |
| RNF09 | **Manutenção**: alterar um texto, projeto ou link exige editar **só** `src/content/` (ou `src/i18n/` para rótulos) |
| RNF10 | **Originalidade visual**: imagens, ícones e papel de parede criados para o projeto (CSS/SVG); as imagens de referência servem só de inspiração |

---

## 5. Arquitetura

### 5.1 Visão geral

```
 Navegador do visitante
 ┌───────────────────────────────────────────────────────────────┐
 │  SPA React (arquivos estáticos servidos pelo GitHub Pages)    │
 │                                                               │
 │   content/{pt-BR,en} ─► apps/ (janelas) ─► desktop/ (SO)      │
 │   i18n/ (rótulos)          │                                  │
 │                            └─► contact/ ─► sendContactMessage ┼──► Google Apps Script
 └───────────────────────────────────────────────────────────────┘     ├─► Planilha (linha nova)
                                                                       └─► E-mail de aviso
 GitHub (push na main) ──► GitHub Actions: lint → testes → build ──► GitHub Pages
```

### 5.2 Estrutura de pastas

```
cjramos-shift.github.io/
├── .github/workflows/deploy.yml   ← lint + testes + build + publicação
├── .nvmrc                         ← versão do Node usada no CI
├── .env.production                ← URL pública do Apps Script (VITE_CONTACT_ENDPOINT)
├── docs/ESPECIFICACAO-PORTFOLIO.md
├── docs/CONTATO-APPS-SCRIPT.md     ← passo a passo para publicar o script
├── docs/apps-script/Codigo.gs     ← código do Apps Script (não entra no build)
├── public/
│   ├── fonts/                     ← woff2 auto-hospedadas + OFL.txt
│   ├── files/curriculo-claudio-ramos.pdf   ← publicado como está (ID-09 = A)
│   ├── images/avatar.jpg          ← avatar do GitHub, 256×256 (ND-04)
│   ├── og-image.png               ← Fase 5
│   └── favicon.svg
├── index.html                     ← meta tags, Open Graph, <noscript>
└── src/
    ├── main.jsx                   ← ponto de entrada
    ├── App.jsx                    ← raiz de composição (provedores + Desktop)
    ├── content/                   ← FONTE ÚNICA dos textos de conteúdo (AD2)
    │   ├── personalDetails.js · careerTimeline.js · projectCatalog.js  ← fatos iguais nos dois idiomas
    │   ├── pt-BR/ profile.js · experience.js · skills.js · projects.js  ← textos, por id
    │   └── en/    (mesmos arquivos, mesma estrutura — RC08)
    ├── i18n/                      ← idioma (AD13)
    │   ├── uiText.pt-BR.js · uiText.en.js   ← rótulos da interface
    │   ├── localeResources.js · mergeTextsById.js ← junta fatos + textos de cada idioma
    │   ├── LocaleProvider.jsx · useLocale.js
    │   └── resolveInitialLocale.js           ← regra pura de RF19
    ├── desktop/                   ← o "sistema operacional" (lista completa de arquivos em §12.5)
    │   ├── appRegistry.js · sectionHash.js · sectionHistory.js · domFocus.js
    │   ├── window-manager/ windowManagerReducer.js · windowPosition.js · WindowManagerProvider.jsx · useWindowManager.js
    │   ├── components/            ← DesktopShell, DesktopLayout, PortableLayout, LauncherList, DesktopIcon, Window, Taskbar, StartMenu, LanguageSwitch, Clock, Wallpaper…
    │   └── hooks/                 ← useIsPortableMode, useSectionHashSync, useWindowFocusManagement, useWindowActions, useWindowDrag…
    ├── apps/                      ← conteúdo de cada janela
    │   ├── about/ · experience/ · skills/ · projects/ · resume/
    │   ├── shared/ appLayout.module.css · formatPeriod.js
    │   └── contact/ ContactApp · ContactChannels · ContactForm · useContactForm · contactFormValidation · sendContactMessage · contactEndpoint · emailAppLink
    ├── ui/                        ← PixelButton · PixelIcon · Disclosure · TagList · DetailList · RichText · ExternalLink · Breadcrumb · TextField
    └── styles/
        ├── tokens.css · fonts.css · global.css
        └── tokens.contrast.test.js ← verifica as combinações permitidas/proibidas (§6.4)
```

### 5.3 Gerenciador de janelas

```
WindowManagerState {
  openWindows: [ { appId, isMinimized, position: { x, y }, stackOrder } ]
  focusedAppId: string | null
}
Ações: openApp · closeApp · minimizeApp · focusApp · moveWindow
```

| Regra | Comportamento |
|---|---|
| WM01 | `openApp` de um app já aberto **não duplica**: restaura e foca |
| WM02 | Focar uma janela coloca-a no topo |
| WM03 | Fechar/minimizar a janela em foco passa o foco para a próxima do topo; sem janelas, o foco volta ao **ícone** que abriu a última |
| WM04 | Novas janelas abrem em cascata dentro da área visível |
| WM05 | `moveWindow` mantém a barra de título sempre alcançável |
| WM06 | No modo portátil a posição é ignorada (tela cheia) e abrir um app substitui o atual |
| WM07 | Trocar o idioma **não** altera o estado das janelas |

### 5.4 Contato (Google Apps Script)

- A interface depende só de `sendContactMessage({ name, email, subject, message, locale, website })` → `Promise<{ ok, reason? }>` (AD6). `locale` é o idioma do site (dado não pessoal, gravado na planilha); `website` é o *honeypot*, sempre vazio para pessoas. A promessa nunca é rejeitada: rede, tempo esgotado (15 s), HTTP ≠ 2xx, resposta ilegível e `{ ok: false }` viram `{ ok: false, reason }`.
- Envio como `text/plain` (requisição *simples*, sem *preflight* CORS, que o Apps Script não responde); **sem** `mode: "no-cors"` (a resposta precisa ser lida para os estados enviado/erro).
- A URL do script fica em variável de build (`VITE_CONTACT_ENDPOINT`), definida no arquivo versionado **`.env.production`** (ND-24). Não é segredo (é pública por natureza), mas fica num só lugar. Vazia → o formulário não é exibido (ND-25).
- No script (Fase 4, com passo a passo para você publicar): valida os campos de novo, descarta *honeypot*, grava uma linha (data/hora, nome, e-mail, assunto, mensagem, idioma) e envia um e-mail de aviso para `cjramos96@protonmail.com`.

| ID | Regra |
|---|---|
| RN-C01 | Nome obrigatório, 2–80 caracteres após `trim` |
| RN-C02 | E-mail obrigatório, formato válido, até 120 caracteres |
| RN-C03 | Assunto opcional, até 120 caracteres |
| RN-C04 | Mensagem obrigatória, 10–2000 caracteres, com contador visível |
| RN-C05 | *Honeypot* preenchido → finge sucesso e **não** envia |
| RN-C06 | Após envio bem-sucedido, botão bloqueado por 60 s |
| RN-C07 | Em erro, a mensagem é **preservada** e é oferecido o atalho `mailto:` |

### 5.5 Publicação

- Workflow `.github/workflows/deploy.yml`: em `push` na `main` (ou manual) → `npm ci` → `npm run lint` → `npm test` → `npm run build` → publicação no Pages. Falhou um passo, nada é publicado.
- Ações oficiais, versões verificadas em 07/12/2026: `actions/checkout@v7`, `actions/setup-node@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`.
- Passos **seus**, uma vez: criar o repositório público `cjramos-shift.github.io`, enviar o código e, em *Settings → Pages*, escolher **"GitHub Actions"** como fonte.

### 5.6 Decisões arquiteturais

| # | Decisão | Status |
|---|---|---|
| AD1 | **Estrutura por funcionalidade** (`content` → `apps` → `desktop`/`ui`), não a Clean Architecture em 4 camadas. Regra de dependência verificada por lint (`no-restricted-imports`): `content` e `i18n/uiText.*` não importam nada do projeto; `ui` não importa `apps`, `desktop` nem `content` | ✅ Aprovada |
| AD2 | Conteúdo em módulos JS estáticos | ✅ Aprovada |
| AD3 | Sem biblioteca de rotas; seção no hash | ✅ Aprovada |
| AD4 | `useReducer` + Context | ✅ Aprovada |
| AD5 | Uma instância por app | ✅ Aprovada |
| AD6 | Contato atrás da porta `sendContactMessage` | ✅ Aprovada |
| AD7 | CSS Modules + tokens, sem Bootstrap | ✅ Aprovada |
| AD8 | Projetos estáticos e curados | ✅ Aprovada |
| AD9 | Clique simples | ✅ Aprovada |
| AD10 | Detalhe do projeto dentro da janela | ✅ Aprovada |
| AD11 | GitHub Actions oficiais | ✅ Aprovada |
| AD12 | Registro único de apps | ✅ Aprovada |
| **AD13** | **i18n sem biblioteca**: um `LocaleProvider` (Context) expõe o idioma atual, `setLocale` e o conteúdo/rótulos do idioma; cada idioma é um módulo com **a mesma estrutura**. Motivo: dois idiomas e textos estáticos não justificam `react-i18next`/`react-intl` (KISS); sem pluralização complexa | ✅ Aprovada (ND-16) |

---

## 6. UI/UX

### 6.1 Metáfora e camadas visuais

| Camada | Estilo |
|---|---|
| Papel de parede | **Vaporwave pleno**: céu em gradiente noite → violeta → magenta, sol com faixas, grade em perspectiva, silhuetas de palmeiras (SVG próprio), scanlines sutis — **estático** |
| Moldura das janelas | **SO retrô**: barra de título colorida, botões quadrados, borda escura de 2 px, **sombra sólida deslocada** |
| Corpo das janelas | **Lavanda clara com texto escuro** |

### 6.2 Área de trabalho (≥ 900 px)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ ▣ Sobre mim     ┌─[■] Sobre mim ─────────────────────[_][x]┐             │
│                 │ [foto]  CLÁUDIO RAMOS            (H1)    │   ☀ (sol)    │
│ ▣ Experiência   │         Desenvolvedor Full Stack (H2)    │             │
│                 │  Resumo…                                 │             │
│ ▣ Habilidades   │  [Saúde] [Trib. privado] [Trib. público] │             │
│                 │  [▶ VER PROJETOS] [⬇ CURRÍCULO] [✉ CONTATO]           │
│ ▣ Projetos      │  ▸ Dados pessoais · ▸ Formação e idiomas │             │
│                 └──────────────────────────────────────────┘             │
│ ▣ Currículo.pdf                                                          │
│ ▣ Contato             ~~~~~~~ grade vaporwave em perspectiva ~~~~~~~     │
├──────────────────────────────────────────────────────────────────────────┤
│ [◆ Iniciar] [Sobre mim]                         VaporOS  [PT|EN]  21:34  │
└──────────────────────────────────────────────────────────────────────────┘
```

### 6.3 Modo portátil (< 900 px)

```
┌───────────────────────┐        ┌───────────────────────┐
│ CLÁUDIO RAMOS  [PT|EN]│        │ [←] Projetos      [x] │
│ Desenvolvedor Full St.│        ├───────────────────────┤
├───────────────────────┤ toque  │ 📁 Profissionais      │
│  ▣ Sobre    ▣ Exper.  │ ─────► │ 📁 GitHub             │
│  ▣ Habil.   ▣ Proj.   │        │                       │
│  ▣ Curríc.  ▣ Contato │        │ (rolagem vertical)    │
│  (papel de parede)    │        │                       │
└───────────────────────┘        └───────────────────────┘
```

- Nome, cargo e seletor de idioma **fixos no topo**, sobre etiqueta sólida `night`.
- Sem arrastar, sem minimizar; botão **Voltar** e o Voltar do sistema fecham a janela.

### 6.4 Paleta e contraste (calculados — WCAG 2.x)

| Token | Cor | Uso |
|---|---|---|
| `--color-night` | `#1B0B3A` | Barra de tarefas, céu, etiquetas sobre o papel de parede |
| `--color-violet` | `#5B21B6` | Barra de título alternativa |
| `--color-blue` | `#2B3FD9` | Barra de título padrão, links, foco em superfície clara |
| `--color-pink` | `#FF3EA5` | Decoração, botão primário (com texto escuro) |
| `--color-pink-deep` | `#C2187A` | Realce rosa sobre fundo claro |
| `--color-pink-soft` | `#FFC2E6` | Etiquetas (*tags*) |
| `--color-cyan` | `#3FE0F0` | Foco e detalhes **sobre superfície escura** |
| `--color-amber` | `#FFB21F` | Acento, seleção de ícone (sobre escuro) |
| `--color-lavender` | `#EFE8FF` | Corpo das janelas |
| `--color-ink` | `#1A1033` | Texto principal, bordas, foco em superfície clara |
| `--color-ink-muted` | `#4A3D6B` | Texto secundário |
| `--color-white` | `#FFFFFF` | Texto sobre barras de título e superfícies escuras |

| Combinação | Razão | Resultado |
|---|---|---|
| `ink` sobre `lavender` | 15.15:1 | ✅ AAA |
| `ink-muted` sobre `lavender` | 8.13:1 | ✅ AAA |
| Branco sobre `blue` | 7.46:1 | ✅ AAA |
| Branco sobre `violet` | 8.98:1 | ✅ AAA |
| Branco sobre `night` | 18.17:1 | ✅ AAA |
| `ink` sobre `pink` | 5.56:1 | ✅ AA |
| `pink-deep` sobre `lavender` | 4.76:1 | ✅ AA |
| `ink` sobre `pink-soft` | 12.10:1 | ✅ AAA |
| `ink` sobre `amber` | 9.98:1 | ✅ AAA |
| `cyan` sobre `night` | 11.36:1 | ✅ AAA |
| `amber` sobre `night` | 10.07:1 | ✅ AAA |
| Foco `blue` sobre `lavender` | 6.27:1 | ✅ (≥ 3:1) |
| `blue` sobre `lavender` e sobre branco (links) | 6.27:1 · 7.46:1 | ✅ AA (Fase 3) |
| `pink-deep` sobre branco (link em foco do mouse) | 5.67:1 | ✅ AA (Fase 3) |
| `violet` sobre branco · sobre `pink-soft` | 8.98:1 · 6.04:1 | ✅ AA (Fase 3) |
| `ink-muted` sobre branco · sobre `pink-soft` | 9.67:1 · 6.50:1 | ✅ AAA (Fase 3) |
| Branco sobre `pink` | 3.24:1 | ❌ **proibido** para texto |
| `pink` sobre `lavender` | 2.72:1 | ❌ **proibido** para texto |
| `cyan` sobre `lavender` | 1.34:1 | ❌ **proibido**, inclusive como foco |
| `amber` sobre `lavender` | 1.52:1 | ❌ **proibido**, inclusive como foco |
| `pink-deep` sobre `pink-soft` | 3.81:1 | ❌ **proibido** para texto (Fase 3) |

Regras: **foco** em `ink`/`blue` sobre superfícies claras e `cyan` só sobre escuras; **texto sobre o papel de parede** sempre em etiqueta sólida `night`. Tudo isso é verificado pelo teste `tokens.contrast.test.js` (✅ desde a Fase 1).

### 6.5 Tipografia

| Papel | Fonte (OFL, auto-hospedada) | Regra |
|---|---|---|
| Títulos de janela, rótulos de ícone, nome | **VT323** (400) | Só textos curtos; mínimo **20 px** |
| Texto corrido, listas, formulário | **Atkinson Hyperlegible** (400, 400 itálico, 700) | Base 17 px, entrelinha 1.5 |
| Trechos técnicos | `ui-monospace` do sistema | Sem download |

### 6.6 Iconografia

Ícones **pixel art próprios** em SVG (`shape-rendering: crispEdges`), sempre com rótulo de texto visível.

### 6.7 Movimento

Abrir/fechar janela ≤ 150 ms; papel de parede estático; nenhuma animação com `prefers-reduced-motion`; sem tela de *boot* — só a indicação "VaporOS" na barra de tarefas (ND-08).

### 6.8 Acessibilidade da metáfora de SO

| Item | Implementação |
|---|---|
| Janela | `role="dialog"` não modal, `aria-labelledby`; foco vai para a janela ao abrir |
| Fechar | `[x]` com `aria-label` ("Fechar Projetos" / "Close Projects"); **Esc** fecha; foco **volta ao ícone** |
| Ícones | `<button>` com rótulo; Tab e setas |
| Menu Iniciar | `aria-expanded`, Esc fecha |
| Barra de tarefas | `aria-pressed` na janela em foco |
| Idioma | Botões "PT" / "EN" com `aria-pressed` e rótulo completo ("Português" / "English"); `lang` do `<html>` atualizado |
| Arrastar | Opcional, nunca o único caminho |
| *Skip link* | "Pular para o conteúdo" |

### 6.9 Aplicação dos 6 princípios pedidos

| Princípio | Como será aplicado |
|---|---|
| **Hierarquia** | Sobre mim abre sozinha com nome (maior elemento), cargo, resumo e **três ações primárias**; ícones ordenados por importância |
| **Consistência** | Um único `Window`, `PixelButton`, `PixelIcon`; tokens centralizados; mesmos comportamentos em todas as janelas; registro único de apps |
| **Contraste** | Paleta calculada (§6.4) com teste automatizado; neon só na moldura e no papel de parede |
| **Acessibilidade** | WCAG 2.2 AA, teclado completo, foco visível conforme a superfície, alvos ≥ 44 px, `reduced-motion`, fonte de alta legibilidade, clique simples |
| **Proximidade** | Dados de cada emprego no mesmo bloco; projetos em pastas; contato reúne links e formulário; habilidades em grupos |
| **Divulgação progressiva** | Uma janela no início; experiências recolhidas (exceto a atual); dados pessoais/formação recolhidos; lista → detalhe nos projetos |

---

## 7. Padrões de código

| Tema | Padrão |
|---|---|
| Idioma | Código, nomes de arquivos e commits em **inglês**; textos em pt-BR e inglês |
| Nomes | Descritivos e sem abreviação |
| Componentes | Funcionais, uma responsabilidade, ≤ ~80 linhas, poucas props |
| Funções | Pequenas, uma tarefa; regras (reducer, validação, idioma inicial) **puras** e testadas |
| DRY | Registro único de apps; conteúdo centralizado; componentes de UI e tokens reutilizados |
| KISS | Sem biblioteca de estado, rotas, UI ou i18n |
| Estilo | CSS Modules + `tokens.css`; nenhuma cor/espaçamento literal fora dos tokens |
| Comentários | Só o **porquê** |
| Lint | ESLint (recomendado + React Hooks) + `no-restricted-imports` (AD1) |
| Testes | Vitest + Testing Library, ao lado do arquivo testado |
| Commits | Conventional Commits |

---

## 8. Dependências

Todas **aprovadas no ID-05** (07/12/2026). Instaladas com versão **exata** (`--save-exact`).

| Pacote | Versão | Tipo | Para quê | Status |
|---|---|---|---|---|
| `react` · `react-dom` | 19.3.1 | produção | UI | ✅ |
| `vite` | 8.4.1 | dev | Servidor local e build | ✅ |
| `@vitejs/plugin-react` | 6.3.1 | dev | JSX no Vite | ✅ |
| `eslint` · `@eslint/js` · `eslint-plugin-react-hooks` · `globals` | 10.16.0 · 10.0.1 · 7.1.1 · 17.15.0 | dev | Lint e regra de dependência | ✅ |
| `vitest` | 5.1.2 | dev | Testes | ✅ |
| `@testing-library/react` · `@testing-library/dom` · `@testing-library/user-event` | 16.3.3 · 10.4.2 · 14.6.14 | dev | Testes de componentes e teclado | ✅ |
| `jsdom` | 31.0.1 | dev | Navegador simulado nos testes | ✅ |
| Fontes VT323 e Atkinson Hyperlegible (OFL) | — | arquivos | Tipografia (§6.5) | ✅ |
| Ações oficiais do GitHub Pages | §5.5 | CI | Publicação | ✅ |

**Não serão usadas:** Bootstrap/Tailwind/bibliotecas de UI · React Router · bibliotecas de arrastar, ícones, estado, formulário ou i18n · pacote `gh-pages` · `eslint-plugin-react-refresh` (vem no modelo padrão do Vite, mas não foi aprovado — o `package.json` foi escrito à mão).

---

## 9. Plano de implementação, critérios de aceite e riscos

### 9.1 Fases

| Fase | Entrega | Status |
|---|---|---|
| **1. Fundação** | Projeto Vite + React, tokens, fontes, lint, testes (incl. contraste), workflow de publicação, página provisória | ✅ Entregue (§12) |
| **2. Shell do SO** | Papel de parede, ícones, janela genérica, gerenciador de janelas, barra de tarefas, menu Iniciar, **idioma**, modo portátil, hash, teclado/foco | ✅ Entregue e aprovada (§12.5) |
| **3. Conteúdo** | Sobre mim, Experiência, Habilidades, Projetos, Currículo — pt-BR e inglês | ✅ Entregue e aprovada (§12.6) |
| **4. Contato** | Formulário, validação, adaptador, script do Apps Script com passo a passo, `mailto:` de reserva, aviso LGPD | ✅ Entregue (§12.7) — AC06 aguarda a publicação do script |
| **5. Polimento** | Open Graph, `<noscript>`, 404, CSP no build, Lighthouse, navegadores, README final | — |

### 9.2 Critérios de aceite

| ID | Critério |
|---|---|
| AC01 | Ao abrir a URL, em ≤ 2 s (4G) a janela Sobre mim mostra nome, cargo, resumo e os botões Projetos / Currículo / Contato |
| AC02 | Todas as seções abrem por ícone, menu Iniciar, teclado e link direto |
| AC03 | Site inteiro navegável só com teclado; Esc fecha a janela e o foco volta ao ícone |
| AC04 | Em 375 px, todas as seções acessíveis sem rolagem horizontal e com alvos ≥ 44 px |
| AC05 | O botão de currículo baixa o PDF correto |
| AC06 | O formulário valida, envia uma mensagem real que aparece na planilha e gera o e-mail de aviso; erro não perde o texto |
| AC07 | Lighthouse (mobile) ≥ 90 nas quatro categorias |
| AC08 | Nenhuma combinação de cor proibida em texto; teste de contraste passa |
| AC09 | Colar a URL no LinkedIn mostra título, descrição e imagem |
| AC10 | Com `prefers-reduced-motion`, nenhuma animação |
| AC11 | Lint e testes passam no GitHub Actions; falha impede a publicação |
| AC12 | Alterar um texto em `src/content/` e fazer `push` atualiza o site sem tocar em componentes |
| AC13 | `?lang=en` abre em inglês; trocar o idioma atualiza todos os textos sem recarregar e mantém as janelas abertas |
| AC14 | Teste de paridade garante que pt-BR e inglês têm a mesma estrutura de conteúdo |

### 9.3 Riscos

| # | Risco | Mitigação |
|---|---|---|
| R1 | Recrutador não entende a metáfora de SO | Sobre mim abre sozinha; menu Iniciar textual; rótulos visíveis |
| R2 | Maioria dos acessos pelo celular | Modo portátil desde a Fase 2 |
| R3 | Spam no formulário | *Honeypot*, revalidação no script, bloqueio pós-envio |
| R4 | Fonte pixel ilegível | Só textos curtos ≥ 20 px |
| R5 | Visual "exagerado" | Efeitos só no papel de parede; validação na Fase 2 |
| R6 | Textos em inglês desatualizados em relação ao pt-BR | Teste de paridade (RC08); revisão sua na Fase 3 |
| R7 | Recarregar em rota inexistente dá 404 | Hash (AD3) + página 404 (RF18) |
| R8 | ~~Repositório ainda não existe no GitHub~~ | ✅ Resolvido: repositório criado e publicação funcionando |

---

## 10. Dúvidas

### 10.1 ⛔ Impeditivas

| ID | Tema | Status |
|---|---|---|
| ID-01 | Repositório e URL | ✅ **A** — `cjramos-shift.github.io` |
| ID-02 | Formulário de contato | ✅ **A** — Apps Script + planilha |
| ID-03 | Dados pessoais | ✅ E-mail, Araraquara – SP, híbrido e remoto, GitHub, LinkedIn |
| ID-04 | Currículo | ✅ PDF recebido · só pt-BR · nome ok |
| ID-05 | Dependências | ✅ 5a aprovo · 5b JavaScript · 5c aprovo · 5d aprovo · 5e VT323 + Atkinson auto-hospedadas |
| ID-06 | ReparaTudo | ✅ Destacar com link (projeto pessoal, nunca comercializado) |
| ID-07 | CADIN | ✅ 7a confirmo · 7b C# .NET + SQL Server · 7c sem métrica |
| ID-08 | Idioma | ✅ **B** — pt-BR + inglês |
| ID-09 | Telefone no PDF | ✅ **A** — publicar como está |

---

**ID-09 — Telefone no PDF do currículo** ✅

No ID-03 o telefone ficou **fora** do site, mas o PDF que os visitantes vão baixar traz o seu número de celular no cabeçalho. Como o arquivo será público (qualquer pessoa, e também buscadores, podem baixá-lo), preciso saber:

- **A) Publicar o PDF como está** — é comum currículos trazerem telefone; recrutadores costumam usá-lo.
- **B) Você me envia uma versão sem o telefone** para o site (o contato fica por e-mail, LinkedIn e formulário) *(recomendada, coerente com o ID-03)*.

**Sua resposta:** `A` — "o telefone pode ficar exposto no momento"
**➡ Aplicado:** o PDF vai para `public/files/` sem alterações (Fase 3); o site continua sem exibir o telefone (ID-03).

### 10.2 🟡 Não impeditivas

**Já confirmadas (v1.0)**

| ID | Tema | Decisão |
|---|---|---|
| ND-01 | Nome e idioma do código | ✅ "VaporOS"; código em inglês |
| ND-02 | Revisão dos textos | ✅ Substituída pelo texto do **currículo** (fonte de verdade) |
| ND-03 | Habilidades e ordem dos projetos | ✅ Recomendação (§2.3, §2.4) |
| ND-04 | Foto | ✅ Avatar do GitHub, copiado para o projeto |
| ND-05 | Desenvolvimento com IA | ✅ Nota em Soturno e Acervo |
| ND-06 | Projetos estáticos | ✅ |
| ND-07 | AD1–AD12 | ✅ |
| ND-08 | Sem tela de *boot* | ✅ |
| ND-09 | Formação e idiomas | ✅ **Incluídos** (vieram no currículo) |
| ND-10 | Papel de parede estático | ✅ |
| ND-11 | Relógio | ✅ |
| ND-12 | Imagem Open Graph | ✅ |
| ND-13 | Sem analytics | ✅ |
| ND-14 | README | ✅ |
| ND-15 | Navegadores | ✅ |

**Novas — consequências do site bilíngue e do currículo** ✅ todas aprovadas em 07/12/2026

| ID | Dúvida | Premissa adotada |
|---|---|---|
| **ND-16** | Como implementar os dois idiomas | **AD13**: sem biblioteca de i18n; `LocaleProvider` + módulos por idioma com a mesma estrutura |
| **ND-17** | Quem escreve o inglês | **Eu traduzo** todo o conteúdo (tom profissional, termos usuais em vagas internacionais); **você revisa** na validação da Fase 3 |
| **ND-18** | Garantia de que os idiomas não divergem | Teste automatizado de **paridade** (mesmas chaves e mesma quantidade de itens em pt-BR e inglês) |
| **ND-19** | Idioma inicial e preferência | `?lang=` na URL → preferência salva em `localStorage` → idioma do navegador (`pt*` → pt-BR; demais → inglês). Seletor **PT \| EN** na barra de tarefas (e no topo, no celular) e no menu Iniciar |
| **ND-20** | Identificadores das seções na URL | **Em inglês e neutros**, iguais nos dois idiomas: `#about`, `#experience`, `#skills`, `#projects`, `#resume`, `#contact`. Decidido agora porque, depois de compartilhados no LinkedIn, trocá-los quebraria links |
| **ND-21** | Pré-visualização do LinkedIn e `<noscript>` | **Estáticos em pt-BR**, com uma linha em inglês (o GitHub Pages não gera páginas diferentes por idioma) |
| **ND-22** | Currículo no modo inglês | Botão "Download résumé (Portuguese, PDF)"; um currículo em inglês fica como evolução (§11) |
| **ND-23** | Nomes de empresas, cargos e projetos em inglês | Empresas e nomes próprios **não** são traduzidos (SMAR APD, Unimed SP Atende, CADIN, Tasy); cargos traduzidos ("Mid-level Full Stack Developer", "Mid-level Systems Analyst", "Junior Systems Analyst", "Web Development Intern"); "tributário" → "tax (public/private sector)" |
| **ND-24** | Onde fica a URL do Apps Script | Arquivo **`.env.production` versionado** (a URL é pública de qualquer forma); builds local e do CI ficam iguais, sem configurar variável no GitHub |
| **ND-25** | Formulário antes de o script existir | Sem URL configurada, a janela Contato mostra **só os canais diretos** e um aviso, em vez de um formulário que sempre falharia |
| **ND-26** | Minimizar uma janela | A janela minimizada continua montada (apenas oculta): um rascunho no formulário — ou o projeto aberto — **não se perde** ao minimizar. Fechar continua descartando |
| **ND-27** | Esc dentro de um campo de texto | **Não** fecha a janela (evita perder o que foi digitado); Esc fora dos campos continua fechando |

---

## 11. Recomendações fora do escopo

| # | Recomendação | Motivo |
|---|---|---|
| 1 | **ReparaTudo**: limpar do repositório os arquivos gerados e de configuração local (dependências instaladas, pacote de instalação, configurações de ambiente) | Repositório mais enxuto e profissional para quem avaliar o código |
| 2 | **ReparaTudo** e **Soturno** sem `README.md` na raiz | É a primeira coisa que o recrutador vê |
| 3 | Preencher a descrição ("About") dos repositórios | Aparece na listagem do perfil |
| 4 | Fixar os repositórios destacados no perfil do GitHub | Coerência com o portfólio |
| 5 | Link do portfólio em "Destaques" do LinkedIn | Visibilidade |
| 6 | **Currículo em inglês** | Completa a versão em inglês do site (ND-22) |

---

## 12. Registro de implementação

### 12.1 Fase 1 — Fundação (07/12/2026) ✅

| Item | Arquivo(s) | Situação |
|---|---|---|
| Projeto | `package.json` escrito à mão (sem o modelo do Vite, que traria `eslint-plugin-react-refresh` não aprovado); dependências com versão exata | ✅ |
| Node no CI | `.nvmrc` = `24` (última 24.x no GitHub Actions) · `engines.node >= 24` | ✅ |
| Vite | `vite.config.js` com `base: '/'` (ID-01) e configuração do Vitest (`jsdom`) | ✅ |
| Lint | `eslint.config.js`: recomendado + React Hooks + **regra de dependência AD1** (`content`/`uiText` não importam código; `ui` não importa `apps`/`desktop`/`content`); globais do Node só em configs e testes | ✅ |
| Tokens | `src/styles/tokens.css`: paleta §6.4, papéis semânticos (superfícies, texto, foco claro/escuro), tipografia, espaçamento, forma, movimento | ✅ |
| Fontes | `public/fonts/`: VT323 400 · Atkinson Hyperlegible 400, 400 itálico e 700 (subconjunto latino, ~70 KB no total) + `OFL-VT323.txt` e `OFL-AtkinsonHyperlegible.txt`; `src/styles/fonts.css` com `font-display: swap`; *preload* das duas fontes principais no `index.html` | ✅ |
| Estilo global | `src/styles/global.css`: reset mínimo, foco visível (`ink`), `prefers-reduced-motion`. **Atenção para a Fase 2:** toda superfície escura (barra de tarefas, menu Iniciar, etiquetas) deve trocar o foco para `--focus-on-dark`, senão o anel fica invisível | ✅ |
| Teste de contraste | `src/styles/tokens.contrast.test.js`: lê `tokens.css` e verifica **12 combinações permitidas** e **4 proibidas** da paleta (§6.4) e **6 papéis semânticos** usados pelos componentes (texto e foco sobre janela, título sobre barra, texto e foco sobre superfície escura). O uso real das cores em cada componente será conferido na Fase 5 (AC08) | ✅ |
| Página provisória | `src/placeholder/UnderConstructionNotice.jsx` (+ CSS Module): janela "VaporOS" com nome e aviso de construção. **Temporária**: será removida na Fase 2 (por isso o texto fixo, exceção consciente à RC01) | ✅ |
| Publicação | `.github/workflows/deploy.yml`: `npm ci` → lint → testes → build → Pages; permissões `pages: write` e `id-token: write`; `concurrency` | ✅ (não executado — ver 12.3) |
| Repositório | `git init -b main` + `.gitignore`; **nenhum commit feito** (aguardando sua autorização) | ✅ |
| README | Descrição, stack, comandos, publicação, licença das fontes (versão final na Fase 5) | ✅ |
| Prévia local | `D:\Repositorio\.claude\launch.json` (configuração `portfolio-preview`, fora do repositório do site) | ✅ |

### 12.2 Verificações executadas

| Verificação | Resultado |
|---|---|
| `npm run lint` | ✅ sem erros |
| Regra de dependência AD1 | ✅ provada com arquivos de teste temporários (um em `ui` importando `content` e vice-versa): o lint acusou os dois; arquivos removidos |
| `npm test` | ✅ 22 testes passando (contraste da paleta e dos papéis semânticos) |
| `npm run build` | ✅ JS **68,9 KB gzip** (meta RNF04: ≤ 120 KB) · CSS 1,2 KB gzip · fontes e licenças copiadas para `dist/` |
| Prévia no navegador (`npm run preview`) | ✅ as 4 faces de fonte com status *loaded*; acentos ("Cláudio", "construção") exibidos corretamente |
| `npm audit` (na instalação) | ✅ 0 vulnerabilidades |
| `package-lock.json` para o CI (Linux) | ✅ contém os binários nativos `@rolldown/binding-linux-x64-gnu` e `lightningcss-linux-x64-gnu` (evita falha do `npm ci` no `ubuntu-latest`) |

### 12.3 Não verificado / desvios

| Item | Detalhe |
|---|---|
| ⚠️ Versão do Node local | O `jsdom` 31.0.1 declara exigir Node **≥ 24.15**; esta máquina tem **24.11.0** (aviso `EBADENGINE` na instalação). O jsdom carregou normalmente num teste manual e os testes passaram, mas **recomendo atualizar o Node local para a 24.x mais recente** (já havia uma atualização pendente no projeto Meu Lar). O CI não é afetado: usa a última 24.x |
| Workflow do GitHub Actions | ✅ **Verificado depois** (07/12/2026): você criou o repositório e enviou o commit "Primeiro commit"; a execução terminou com sucesso |
| URL pública | ✅ `https://cjramos-shift.github.io/` respondendo (HTTP 200) com a página da Fase 1 |
| `@vitejs/plugin-react` | Declara dependências opcionais (`babel-plugin-react-compiler`, `@rolldown/plugin-babel`) que **não** foram instaladas — não são necessárias |

### 12.4 Passos seus para publicar

1. No GitHub, criar o repositório **público** `cjramos-shift.github.io` (sem README, para não conflitar).
2. Em *Settings → Pages → Build and deployment → Source*, escolher **GitHub Actions** (antes do primeiro envio).
3. Enviar o código (eu faço o primeiro commit e o `push` se você autorizar).
4. Conferir a execução em *Actions* e abrir `https://cjramos-shift.github.io/`. Se o código tiver sido enviado antes do passo 2, a primeira execução falha em `configure-pages`: basta ajustar a fonte e usar *Actions → Deploy to GitHub Pages → Run workflow*.

### 12.5 Fase 2 — Shell do SO (07/12/2026) ✅

| Item | Arquivo(s) | Situação |
|---|---|---|
| Idiomas (AD13) | `src/i18n/`: `locales.js` (opções e normalização), `resolveInitialLocale.js` (regra pura de RF19), `localePreference.js` (`localStorage` + `?lang=`), `uiText.pt-BR.js` / `uiText.en.js`, `localeResources.js`, `LocaleProvider.jsx` + `useLocale.js`. Troca de idioma atualiza `<html lang>` e o título da aba sem recarregar | ✅ |
| Conteúdo inicial | `src/content/personalDetails.js` (dados neutros do ID-03) e `src/content/{pt-BR,en}/profile.js` (cargo) — o restante entra na Fase 3 | ✅ |
| Gerenciador de janelas | `src/desktop/window-manager/`: reducer puro com WM01–WM07, posição em cascata e limite de arraste (`windowPosition.js`), Provider + hook | ✅ |
| Registro de apps (AD12) | `src/desktop/appRegistry.js`: id, ícone, largura preferida e conteúdo. Por enquanto todos usam `AppContentPlaceholder` (aviso "conteúdo na próxima etapa") | ✅ |
| Links de seção (RF16, ND-20) | `sectionHash.js` (puro), `sectionHistory.js` e `useSectionHashSync.js`: desktop usa `replaceState`; modo portátil empilha uma entrada por janela e o Voltar do sistema fecha a janela | ✅ |
| Foco (§6.8) | `useWindowFocusManagement.js` + `domFocus.js`: janela aberta/restaurada recebe o foco; ao fechar a última, o foco volta ao ícone; a janela inicial não rouba o foco no carregamento | ✅ |
| Componentes | `src/desktop/components/`: `DesktopShell`, `DesktopLayout`, `PortableLayout`, `LauncherList` (setas do teclado), `DesktopIcon`, `WindowsLayer`, `Window` (diálogo não modal, Esc fecha), `WindowTitlebar`, `TitlebarButton` (alvo de 44 px), `Taskbar`, `TaskbarWindowButtons`, `StartMenu` (Esc, clique fora), `LanguageSwitch`, `Clock`, `Wallpaper`, `SkipToContentButton` | ✅ |
| Ícones | `src/ui/pixelIcons.js` + `PixelIcon.jsx`: 6 ícones de app 16×16 e 4 de controle 8×8, todos originais | ✅ |
| Papel de parede (ND-10) | CSS + SVG próprios: céu em gradiente, sol com faixas, grade em perspectiva, duas palmeiras, scanlines só no fundo | ✅ |
| Tokens | Novos papéis: barra de título inativa, superfícies de controle e de seleção, alturas (barra de título 48 px, barra de tarefas 56 px), camadas, cores dos efeitos do papel de parede | ✅ |
| Página provisória da Fase 1 | Removida | ✅ |

**Verificações**

| Verificação | Resultado |
|---|---|
| `npm run lint` | ✅ sem erros (inclui a regra de dependência AD1) |
| `npm test` | ✅ **85 testes** em 8 arquivos (84 + o teste de `inert` no celular): reducer (9), posição (4), links de seção (3), idioma inicial (6), **paridade pt-BR/inglês** (2), ícones (21), contraste (27, agora incluindo barra de título ativa/inativa, controles e seleção) e **12 testes de fluxo** com Testing Library (abrir/fechar/minimizar, instância única, Esc + retorno do foco ao ícone, menu Iniciar, setas, troca de idioma, `?lang=en`, link `#contact`, modo portátil e Voltar do sistema) |
| `npm run build` | ✅ JS **75,3 KB gzip** (meta ≤ 120 KB) · CSS 3,1 KB gzip |
| Navegador — desktop 1366×768 | ✅ papel de parede, ícones, janelas em cascata, **arraste**, menu Iniciar, barra de tarefas, relógio, inglês via `?lang=en`, foco visível ao navegar com Tab |
| Navegador — celular 375×812 | ✅ "Sobre mim" abre em tela cheia; Voltar leva à tela inicial (nome e cargo fixos no topo, grade de apps, seletor PT/EN); **sem rolagem horizontal** |

**Não verificado / observações**

| Item | Detalhe |
|---|---|
| Leitor de tela real (NVDA/VoiceOver) | Não testado; a estrutura (diálogos rotulados, botões com nome, `aria-pressed`, `aria-expanded`) foi verificada pela árvore de acessibilidade e pelos testes |
| Safari / iOS e Firefox | Não testados nesta fase (previstos na Fase 5) |
| Teste de contraste | Lê `tokens.css` com `node:fs` a partir da raiz do projeto (o `URL` do jsdom não funciona com `node:fs`) |

**Ajustes feitos após a primeira verificação no navegador**

| Problema encontrado | Correção | Verificado |
|---|---|---|
| Em telas baixas (ex.: 1280×600) o ícone "Contato" passava para uma segunda coluna e ficava **atrás da janela** | Ícones e janelas agora ficam **lado a lado**: a área das janelas começa depois da coluna de ícones, então uma janela nunca cobre um ícone; a coluna de ícones quebra em duas quando falta altura | ✅ 1280×600: os 6 ícones visíveis, nenhum coberto |
| Janela arrastada até a borda criava **barras de rolagem** na página | A área das janelas recorta o que passa da borda (`overflow: hidden`); a largura da janela se ajusta à posição | ✅ 920×600 com 3 janelas: botão fechar sempre visível; página sem rolagem |
| No celular, a tela inicial atrás da janela em tela cheia continuava **alcançável por Tab e leitor de tela** | Tela inicial fica `inert` enquanto há janela aberta; a janela passa a `aria-modal="true"` no modo portátil | ✅ teste automatizado (85º teste) |

### 12.6 Fase 3 — Conteúdo (08/12/2026) ✅

| Item | Arquivo(s) | Situação |
|---|---|---|
| Conteúdo (AD2, RC08) | Fatos iguais nos dois idiomas em `src/content/personalDetails.js`, `careerTimeline.js` e `projectCatalog.js`; textos por id em `src/content/{pt-BR,en}/` (`profile`, `experience`, `skills`, `projects`). `i18n/mergeTextsById.js` junta fatos e textos e **falha nos testes (e portanto no CI) se faltar tradução** de algum id | ✅ |
| Texto rico sem HTML (RNF08) | Destaques do currículo como lista de trechos (`'texto'` ou `{ emphasis }`), renderizados por `ui/RichText.jsx` com `<strong>` — nenhum `dangerouslySetInnerHTML` | ✅ |
| Componentes de UI | `src/ui/`: `PixelButton` (ação ou link, alvo ≥ 44 px), `TagList`, `DetailList`, `Disclosure` (`<details>` nativo), `ExternalLink` (nova aba, `noopener`, aviso para leitor de tela — RC06), `Breadcrumb`. Recebem texto por props; não importam conteúdo (AD1) | ✅ |
| Abrir app numa vista (ex.: projeto) | Reducer: `openApp` aceita `launchOptions` (ex.: `{ projectId }`) e incrementa `launchKey`, que reinicia o conteúdo da janela já aberta; hook `desktop/hooks/useOpenApp.js` aplica a regra do modo portátil (WM06) | ✅ |
| Sobre mim (RF08, RF09) | Avatar, nome, cargo, cidade → resumo → setores → ações (**Ver projetos**, **Baixar currículo**, **Contato**) → dados pessoais/contato e formação/idiomas recolhidos (divulgação progressiva) | ✅ |
| Experiência (RF10) | Linha do tempo da mais recente para a mais antiga; só o emprego atual começa aberto; botão do projeto relacionado (SMAR → CADIN, Unimed → Tasy) abre **Projetos** direto no detalhe | ✅ |
| Habilidades (RF11) | 6 grupos do currículo com anos de experiência onde o currículo informa | ✅ |
| Projetos (RF12, ND-03) | Pastas **Profissionais** e **GitHub** → detalhe com caminho, voltar, período/empresa, selo "Em desenvolvimento", destaques, tecnologias, nota de IA (Acervo e Soturno — ND-05), links (repositório/demonstração) ou aviso de código da empresa. O foco vai para o título ao abrir e volta ao item da lista ao voltar | ✅ |
| Currículo (RF13, ID-04) | Cartão do arquivo (108 KB, 12/2026), idioma do arquivo (português — informado também na interface em inglês), **Baixar PDF** (`download`) e **Abrir em nova aba** | ✅ |
| Pular de um app para outro no celular (WM06, ND-20) | "Ver projetos", "Contato" e o projeto relacionado **substituem** a janela aberta; o Voltar do sistema refaz o caminho (Projetos → Sobre mim → tela inicial), como numa pilha de apps de celular | ✅ |
| Contato | Continua com o aviso provisório até a Fase 4 | — |
| Contraste (§6.4) | Novos pares verificados: links azuis e texto secundário sobre branco, violeta sobre rosa-claro. Novo par **proibido**: rosa-escuro sobre rosa-claro (3,8:1) — por isso o nome da empresa na Experiência usa violeta | ✅ |

**Verificações**

| Verificação | Resultado |
|---|---|
| `npm run lint` | ✅ sem erros (inclui a regra de dependência AD1) |
| `npm test` | ✅ **115 testes** em 11 arquivos: **16 novos testes de fluxo do conteúdo** (pt-BR e inglês: Sobre mim, Experiência, Habilidades, Projetos, Currículo e o Voltar do celular entre apps), formatação de datas (3), junção fatos + textos (2), reducer (11, +2 para `launchOptions`), contraste (34) e os 13 testes de fluxo da Fase 2 |
| `npm run build` | ✅ JS **85,0 KB gzip** (meta ≤ 120 KB) · CSS 4,2 KB gzip |
| Navegador — desktop 1366×768 | ✅ Sobre mim, Experiência → projeto CADIN direto no detalhe, voltar para a lista com o foco no item, Projetos, Habilidades |
| Navegador — celular 375×812 | ✅ Sobre mim, Habilidades e Currículo em tela cheia, botões empilhados, sem rolagem horizontal |

**Ajustes feitos após a verificação no navegador**

| Problema encontrado | Correção |
|---|---|
| Espaço excessivo acima dos subtítulos do detalhe do projeto | `h4` incluído no reset de margens (`global.css`) |
| Ícone do arquivo no Currículo encolhia no celular | Ícone em contêiner que não encolhe |
| Nome acessível saía colado ("…LeitosStatus…", "…PlenoSMAR APD…", "…atualEm desenvolvimento") | Espaços entre as partes nos itens de projeto, nos resumos da Experiência e no selo; testes agora conferem o nome exato |

**Não verificado / observações**

| Item | Detalhe |
|---|---|
| Textos | Vieram do currículo e das suas respostas; **revise a tradução em inglês** (cargos, setores e destaques) antes de divulgar |
| Download do PDF | Atributo `download` e caminho verificados por teste e na árvore de acessibilidade; o download em si não foi disparado no navegador de teste |
| Leitor de tela real, Safari/iOS e Firefox | Previstos na Fase 5 |

### 12.7 Fase 4 — Contato (08/12/2026) ✅

| Item | Arquivo(s) | Situação |
|---|---|---|
| Validação (RN-C01..C04) | `src/apps/contact/contactFormValidation.js`: funções puras que devolvem **códigos** de erro (o texto vem do idioma atual); limites exportados; tamanhos medidos após `trim`, igual ao contador e ao script | ✅ |
| Adaptador (AD6, §5.4) | `sendContactMessage.js` + `contactEndpoint.js`: POST `text/plain` (sem *preflight*), sem `no-cors`, tempo limite de 15 s, `fetch` injetável para testes; nunca lança erro | ✅ |
| Janela Contato (RF13, RF14) | `ContactApp` → `ContactChannels` (e-mail com **Copiar e-mail**, LinkedIn, GitHub) e `ContactForm` + `useContactForm`: erros por campo com `aria-invalid`/`aria-describedby`, foco no primeiro campo inválido, contador de caracteres, *honeypot* fora da tela e da árvore de acessibilidade, uma região `role="status"` para enviando/enviado/erro, bloqueio de 60 s após o envio (RN-C06), atalho `mailto:` com o texto preenchido em caso de erro (RN-C07), aviso LGPD | ✅ |
| Componente de UI | `src/ui/TextField.jsx`: rótulo, campo (ou área de texto), dica e erro (marcado com "✕", não só por cor) | ✅ |
| Gerenciador de janelas | Janela minimizada fica montada e oculta (ND-26); Esc em campo de texto não fecha a janela (ND-27) | ✅ |
| Links | Cor de link (azul; rosa-escuro no *hover*) passou para `global.css`, valendo também para links `mailto:` | ✅ |
| Apps Script | [`docs/apps-script/Codigo.gs`](apps-script/Codigo.gs): revalida os campos, descarta *honeypot*, grava data/hora, nome, e-mail, assunto, mensagem e idioma na aba **Mensagens** (com trava contra gravações simultâneas), **neutraliza fórmulas** (`= + - @`), envia o aviso para `cjramos96@protonmail.com` com *Responder para* = visitante e assunto em uma linha; função `authorizeAndTest` para autorizar e testar | ✅ (simulado localmente) |
| Guia | [`docs/CONTATO-APPS-SCRIPT.md`](CONTATO-APPS-SCRIPT.md): planilha, script, autorização, implantação (*Executar como: Eu* · *Acesso: Qualquer pessoa*), `.env.production`, teste de ponta a ponta, **atualizar sem trocar a URL** (*Gerenciar implantações → Nova versão*), cota de ~100 e-mails/dia, LGPD | ✅ |
| Placeholder | `AppContentPlaceholder` e o texto `placeholder` removidos (todas as janelas têm conteúdo) | ✅ |

**Verificações**

| Verificação | Resultado |
|---|---|
| `npm run lint` | ✅ sem erros |
| `npm test` | ✅ **133 testes** em 14 arquivos: validação (4), adaptador (4: envio `text/plain`, falhas, tempo esgotado, sem URL) e **10 testes de fluxo do Contato** (canais e cópia do e-mail, cópia recusada, sem URL, erros e foco, contador, envio com campos aparados + idioma e bloqueio de 60 s, falha com texto mantido e `mailto:`, *honeypot*, troca de idioma mantendo o rascunho e traduzindo os erros, Esc no campo e minimizar mantendo o rascunho). O teste de 60 s rodou estável em execuções repetidas da suíte completa |
| `npm run build` | ✅ JS **88,4 KB gzip** (meta ≤ 120 KB) · CSS 4,5 KB gzip |
| Script (simulação em Node com serviços do Google falsos) | ✅ mensagem válida gravada, *honeypot* ignorado, e-mail inválido e JSON quebrado recusados, fórmula gravada como texto, assunto em uma linha, *Responder para* = visitante |
| Navegador — desktop 1366×768 (build com URL fictícia) | ✅ erros por campo e foco em "Nome"; envio com falha de rede mostra o erro, **mantém o texto** e oferece "Abrir no aplicativo de e-mail" com assunto e corpo preenchidos; *honeypot* fora da árvore de acessibilidade |
| Navegador — celular 375×812 (build normal, sem URL) | ✅ só canais diretos + aviso; sem rolagem horizontal |

**Não verificado / passos seus**

| Item | Detalhe |
|---|---|
| ⚠️ **AC06 — envio real** | Só pode ser verificado depois que você **publicar o script** e colocar a URL em `.env.production` ([guia](CONTATO-APPS-SCRIPT.md)). Até lá, o site publicado mostra apenas os canais diretos. Se quiser, me passe a URL `/exec` e eu faço o teste de ponta a ponta (linha na planilha + e-mail de aviso) |
| Estado "enviado" no navegador | Coberto pelos testes automatizados; no navegador só foi possível ver o caminho de erro (sem script publicado) |
| Leitor de tela real, Safari/iOS e Firefox | Previstos na Fase 5 |
