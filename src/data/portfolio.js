export const PROFILE = {
  name: 'Vinicios Pereira da Silva',
  shortName: 'Vinicios Pereira',
  role: 'Analista de Dados & Desenvolvedor Low-Code',
  tagline:
    'Business Intelligence, planejamento operacional, automação de processos e soluções com Inteligência Artificial.',
  location: 'Barueri, SP',
  phoneDisplay: '+55 11 96363-3611',
  whatsapp: 'https://wa.me/5511963633611',
  email: 'vinicius.git@outlook.com',
  emailHref: 'mailto:vinicius.git@outlook.com',
  linkedin: 'https://www.linkedin.com/in/viniciospsilva/',
  github: 'https://github.com/vinicios-psilva',
  summary:
    'Analista de Dados e Desenvolvedor Low-Code com 6 anos de experiência em Business Intelligence, planejamento operacional, automação de processos e soluções com Inteligência Artificial. Domínio avançado dos ecossistemas Microsoft (Power BI, DAX, Power Query, Power Automate, Power Apps, Excel) e Google Workspace (Looker Studio, Google Sheets, Apps Script), com vivência na criação de pipelines integrados em Python, SQL e AWS Lambda. Atuação comprovada em monitoramento Real-Time, People Analytics, dimensionamento operacional (Erlang), aplicações web em produção (Streamlit, n8n) e indicadores estratégicos de negócio (DRE, PMO e custos de turnover). Graduando em Engenharia de Software e certificado AWS Cloud Practitioner.',
};

export const HIGHLIGHTS = [
  { value: '6 anos', label: 'Experiência em Dados e Operações' },
  { value: '3.500+', label: 'Matrículas monitoradas no Farol LATAM' },
  { value: '17+', label: 'Painéis em produção (Power BI e Looker)' },
  { value: '100%', label: 'Aderência já no 1º mês de operação' },
];

export const CASE_CATEGORIES = [
  'Todos',
  'BI & Dashboards',
  'Automação & IA',
  'People Analytics',
  'SQL & Cloud',
];

export const CASES = [
  {
    id: 'farol-treinamento-latam',
    title: 'Farol de Treinamento — Conta LATAM',
    category: 'BI & Dashboards',
    period: '2025 – Atual',
    organization: 'Konecta',
    metric: '3.500+ matrículas · 100% aderência',
    image: '/cases/farol-treinamento.jpg',
    imageAlt: 'Painel executivo ilustrativo representando o acompanhamento regional de treinamentos LATAM',
    imageNote: 'Prévia visual ilustrativa. Substitua pelas capturas reais em public/cases/farol-treinamento.jpg.',
    summary:
      'Unificação de bases fragmentadas (Cápsulas e EADs) em modelo analítico único com pipeline híbrido entre OneDrive e Google Drive, monitorando 8 cursos com visão gerencial, regional e nominal.',
    challenge:
      'Os registros de treinamentos estavam dispersos em múltiplas planilhas de Cápsulas e plataformas EAD, gerando retrabalho manual, atrasos na visibilidade de vencimentos e alto custo potencial de licenciamento de BI para compartilhamento amplo.',
    solution:
      'Construí um ETL automatizado por pasta raiz via Power Query (Linguagem M) consolidando todas as fontes em um modelo único. Para eliminar barreiras de licença, desenhei um pipeline híbrido com Power Automate integrando OneDrive ao Google Drive para alimentar um dashboard executivo no Looker Studio.',
    result:
      'Atingimento inédito de 100% de aderência e conclusão de todos os 8 cursos antes do vencimento já no primeiro mês de operação, com mais de 3.500 matrículas acompanhadas em tempo hábil.',
    tools: ['Power Query', 'Linguagem M', 'Power Automate', 'Looker Studio', 'OneDrive', 'Google Drive'],
  },
  {
    id: 'volumetria-realtime',
    title: 'Volumetria & SLA em Real-Time',
    category: 'BI & Dashboards',
    period: '2019 – Atual',
    organization: 'Konecta / Conecta Comércio e Serviços',
    metric: '10+ relatórios Power BI · 2 painéis Real-Time',
    image: '/cases/volumetria-realtime.jpg',
    imageAlt: 'Dashboard operacional ilustrativo de volumetria em tempo real e curva de SLA',
    imageNote: 'Prévia visual ilustrativa. Substitua pelas capturas reais em public/cases/volumetria-realtime.jpg.',
    summary:
      'Relatórios de BI de alto desempenho conectados diretamente a bancos relacionais via SQL, acompanhando volumetria, SLA, projeções e dimensionamento operacional com Cálculo de Erlang.',
    challenge:
      'Operações de call center e Control Desk exigem visibilidade imediata de desvio de fila, aderência de escalas e risco de SLA para tomada de decisão intradiária e implantação de novos contratos.',
    solution:
      'Estruturei queries SQL otimizadas alimentando painéis em Power BI com DAX avançado para inteligência de tempo, projeções diárias/semanais/mensais/trimestrais e views customizadas, apoiados por modelagem de dimensionamento via Cálculo de Erlang.',
    result:
      'Sustentação de mais de 10 relatórios em Power BI (incluindo 2 painéis Real-Time) e 7 painéis no Looker Studio, garantindo previsibilidade operacional e cumprimento consistente de metas.',
    tools: ['Power BI', 'DAX Avançado', 'SQL', 'SQL Server', 'Cálculo de Erlang', 'Control Desk'],
  },
  {
    id: 'people-analytics-onboarding',
    title: 'People Analytics & Jornada 0–90 Dias',
    category: 'People Analytics',
    period: '2024 – Atual',
    organization: 'Konecta',
    metric: 'Ciclo completo RH → 90 dias',
    image: '/cases/people-analytics.jpg',
    imageAlt: 'Dashboard ilustrativo de funil de onboarding de 90 dias e retenção por safras',
    imageNote: 'Prévia visual ilustrativa. Substitua pelas capturas reais em public/cases/people-analytics.jpg.',
    summary:
      'Acompanhamento ponta a ponta da curva de aprendizado do colaborador — da aprovação no RH até o fim dos 90 dias de experiência — unindo saúde das turmas, notas e absenteísmo.',
    challenge:
      'A liderança não tinha uma visão unificada ligando pendências de contratação no RH, faltas em treinamento, desempenho em provas e retenção pós-treinamento, dificultando ações preventivas de turnover.',
    solution:
      'Desenvolvi relatórios gerenciais e visões nominais cruzando match cultural, absenteísmo, notas de avaliações, pendências de RH e projeções de resultado operacional em 0, 30, 60 e 90 dias.',
    result:
      'Decisões gerenciais mais ágeis sobre turmas críticas e aderência do perfil contratado, conectando capacitação diretamente aos KPIs de operação.',
    tools: ['Power BI', 'Looker Studio', 'Excel Avançado', 'Google Sheets', 'People Analytics'],
  },
  {
    id: 'automacao-ia-webapps',
    title: 'Pipelines, Web Apps & IA em Produção',
    category: 'Automação & IA',
    period: '2025 – Atual',
    organization: 'Konecta',
    metric: 'Streamlit · n8n · AWS Lambda · Bots IA',
    image: '/cases/automacao-pipeline.jpg',
    imageAlt: 'Diagrama ilustrativo de pipeline automatizado em nuvem conectando bancos de dados, ETL e analytics',
    imageNote: 'Prévia visual ilustrativa. Substitua pelas capturas reais em public/cases/automacao-pipeline.jpg.',
    summary:
      'Aplicações web em Streamlit e fluxos no n8n em produção consumidos por múltiplas áreas, além de bots com Claude/Gemini e rotinas em Python e AWS Lambda.',
    challenge:
      'Diversas rotinas internas ainda dependiam de consolidação manual em planilhas, envio repetitivo de alertas e preenchimentos sujeitos a erro humano entre diferentes áreas de negócio.',
    solution:
      'Projetei aplicações web internas em Streamlit, fluxos automatizados no n8n, rotinas agendadas em Python e AWS Lambda, automações no Microsoft 365 (Power Automate/Apps) e Google Workspace (Apps Script), além de bots apoiados por IA Generativa — tudo versionado em Git.',
    result:
      'Redução drástica de esforço manual repetitivo, padronização de entrega de dados entre múltiplas áreas e maior autonomia operacional para os gestores.',
    tools: ['Python', 'Streamlit', 'n8n', 'AWS Lambda', 'Power Apps', 'Apps Script', 'Claude', 'Gemini', 'Git'],
  },
  {
    id: 'indicadores-estrategicos-dre-pmo',
    title: 'Indicadores Estratégicos: DRE, PMO & Turnover',
    category: 'People Analytics',
    period: '2025 – Atual',
    organization: 'Konecta',
    metric: 'Visão Business Partner',
    visualType: 'executive',
    summary:
      'Criação proativa de indicadores financeiros e estratégicos além do escopo operacional inicial, medindo custo de contratação, impacto de desligamentos na capacitação, DRE e PMO.',
    challenge:
      'Indicadores operacionais isolados raramente traduzem para a diretoria o impacto financeiro real de decisões de treinamento, faltas e desligamentos precoces.',
    solution:
      'Atuei como Business Partner estruturando modelos de custo por contratação, perdas financeiras de turnover durante o período de capacitação e painéis executivos de DRE e acompanhamento de portfólio de projetos (PMO).',
    result:
      'Elevação da conversa com a liderança de indicadores táticos para impacto financeiro direto e priorização estratégica de ações.',
    tools: ['Power BI', 'DAX Avançado', 'Excel Avançado', 'DRE', 'PMO', 'KPIs & SLAs'],
  },
  {
    id: 'modelagem-cloud-sql',
    title: 'Modelagem Relacional & Arquitetura Cloud',
    category: 'SQL & Cloud',
    period: '2023 – Atual',
    organization: 'Projetos Corporativos & Pessoais',
    metric: 'SQL · PostgreSQL · Supabase · AWS',
    visualType: 'schema',
    summary:
      'Estruturação de bancos relacionais e NoSQL com modelagem dimensional, ETL reproduzível e integração com serviços em nuvem (AWS Lambda e Azure).',
    challenge:
      'Planilhas isoladas perdem integridade, não escalam com histórico crescente e criam conflito de versões quando múltiplas ferramentas precisam consumir os mesmos dados.',
    solution:
      'Apliquei normalização relacional e modelagem dimensional em SQL Server, PostgreSQL e Supabase (além de bases documentais em MongoDB), expondo visões limpas para consumo direto em BI, Streamlit e fluxos n8n.',
    result:
      'Fonte única de verdade com governança, rastreabilidade de schema e menor tempo de atualização dos painéis e automações.',
    tools: ['SQL Server', 'PostgreSQL', 'Supabase', 'MongoDB', 'AWS', 'Azure', 'ETL'],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'bi',
    title: 'BI & Visualização de Dados',
    description: 'Painéis executivos, modelagem tabular e inteligência de tempo para decisão rápida.',
    items: [
      'Power BI (DAX Avançado)',
      'Linguagem M & Power Query',
      'Looker Studio',
      'Excel Avançado',
      'Google Sheets',
    ],
  },
  {
    id: 'cloud',
    title: 'Bancos de Dados & Cloud',
    description: 'Extração, modelagem dimensional e sustentação de pipelines relacionais e em nuvem.',
    items: [
      'SQL & SQL Server',
      'PostgreSQL & Supabase',
      'MongoDB',
      'AWS (Lambda · Certified Practitioner)',
      'Azure · ETL & Modelagem de Dados',
    ],
  },
  {
    id: 'automation',
    title: 'Automação, Low-Code & IA',
    description: 'Eliminação de retrabalho operacional com apps internos, fluxos integrados e IA generativa.',
    items: [
      'Python & Streamlit',
      'n8n & Git',
      'Power Automate & Power Apps',
      'Google Apps Script',
      'IA Generativa (Claude & Gemini)',
    ],
  },
  {
    id: 'business',
    title: 'Negócios & Operações',
    description: 'Visão analítica conectada a metas operacionais, pessoas e resultado financeiro.',
    items: [
      'People Analytics (0–90 dias)',
      'Gestão de KPIs e SLAs',
      'Cálculo de Erlang',
      'Control Desk & Dimensionamento',
      'DRE, PMO & ERP SAP',
    ],
  },
];

export const EXPERIENCES = [
  {
    company: 'Konecta',
    location: 'Barueri, SP',
    role: 'Analista de Dados',
    period: 'Fevereiro de 2025 – Atual',
    highlights: [
      'Case Farol de Treinamento (Conta LATAM): unificação de bases fragmentadas (Cápsulas e EADs) via Power Query e pipeline híbrido com Power Automate (OneDrive → Google Drive) alimentando dashboard executivo no Looker Studio, monitorando mais de 3.500 matrículas em 8 cursos. Resultado: 100% de aderência e conclusão antes do vencimento já no primeiro mês.',
      'People Analytics e Jornada de Onboarding: relatórios gerenciais acompanhando todo o ciclo do colaborador (aprovação no RH até os 90 dias de experiência), com visão de saúde das turmas, absenteísmo, notas, perfil analítico e projeções.',
      'BI de Alto Desempenho: sustentação de mais de 10 relatórios em Power BI em produção (2 Real-Time com DAX avançado) e 7 painéis no Looker Studio.',
      'Automação, Web Apps e IA: aplicações web em Streamlit e fluxos no n8n em produção; bots com Claude, rotinas em Python e AWS Lambda, automações Google Workspace e Microsoft 365 com versionamento em Git.',
      'Visão Estratégica (Business Partner): criação proativa de indicadores de custo de contratação, impacto financeiro de desligamentos na capacitação, análises de DRE e acompanhamento de PMO.',
    ],
  },
  {
    company: 'Konecta',
    location: 'Barueri, SP',
    role: 'Instrutor de Treinamento (Júnior I → Júnior III)',
    period: 'Junho de 2024 – Fevereiro de 2025',
    highlights: [
      'Promovido de Júnior I para Júnior III em 2 meses por performance na formação e desenvolvimento de novos colaboradores.',
      'Acompanhamento completo da curva de aprendizado no período de experiência (0 a 90 dias) e gestão de rotinas administrativas de turmas (contratos, pendências de pagamento e interface com RH).',
    ],
  },
  {
    company: 'Conecta Comércio e Serviços',
    location: 'Barueri, SP',
    role: 'Assistente de Planejamento Operacional PL',
    period: 'Outubro de 2019 – Fevereiro de 2024',
    highlights: [
      'Desenvolvimento de relatórios de BI de volumetria em Real-Time conectados diretamente a bancos de dados relacionais via SQL.',
      'Criação e acompanhamento de KPIs operacionais de call center, projeções (diárias, semanais, mensais e trimestrais) e cálculo de Erlang para dimensionamento e implantação de novos contratos.',
      'Atuação em Control Desk com gestão de escalas, monitoramento de status de operadores e garantia de metas operacionais.',
      'Estruturação de relatórios de capacitação e People Analytics (0 a 90 dias), cruzando match cultural, faltas, notas de provas e KPIs pós-treinamento.',
    ],
  },
  {
    company: 'CSU Digital',
    location: 'São Paulo, SP',
    role: 'Atendente de Telemarketing',
    period: 'Outubro de 2018 – Fevereiro de 2020',
    highlights: [
      'Suporte receptivo técnico e operacional com utilização do sistema ERP SAP para abertura de chamados, cadastros e agendamentos preventivos.',
    ],
  },
  {
    company: 'Etna Móveis e Decorações',
    location: 'Barueri, SP',
    role: 'Auxiliar de Depósito',
    period: 'Dezembro de 2017 – Agosto de 2018',
    highlights: [
      'Operação logística de e-commerce, separação de pedidos, emissão de NF-e e expedição.',
    ],
  },
];

export const EDUCATION = [
  {
    title: 'Graduação em Engenharia de Software',
    institution: 'Faculdade Ampli · São Paulo, SP',
    status: 'Em andamento',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    detail: 'Fundamentos de arquitetura, computação serverless (Lambda), segurança, dados e custos em nuvem AWS.',
  },
];

export const ARTICLES = [
  {
    id: 'pipeline-hibrido-looker',
    category: 'Automação & BI',
    date: 'Março de 2026',
    readTime: '4 min de leitura',
    title: 'Como contornei custos de licença integrando OneDrive ao Looker Studio',
    summary:
      'A arquitetura prática do Case Farol de Treinamento LATAM unindo Power Query, Power Automate e Looker Studio para monitorar 3.500+ matrículas.',
    image: '/cases/farol-treinamento.jpg',
    imageAlt: 'Painel executivo ilustrativo de treinamentos',
    content: [
      'Quando precisamos dar visibilidade executiva e regional para mais de 3.500 matrículas distribuídas em 8 cursos na conta LATAM, o maior obstáculo não era apenas o volume de dados — era a fragmentação das fontes (Cápsulas e EADs) e o custo de licenciamento para distribuição ampla de painéis.',
      'A primeira etapa foi padronizar a ingestão em um modelo analítico único usando Power Query (Linguagem M) com leitura automatizada por pasta raiz. Assim, novos arquivos extraídos seguem exatamente a mesma regra de tratamento sem retrabalho manual.',
      'Na camada de publicação, criei um pipeline híbrido com Power Automate sincronizando as bases tratadas do OneDrive para o Google Drive, que passou a alimentar o dashboard executivo no Looker Studio. O resultado foi uma entrega sustentável, sem custo extra de licenciamento por leitor, atingindo 100% de aderência antes do vencimento já no primeiro mês de operação.',
    ],
  },
  {
    id: 'volumetria-erlang-realtime',
    category: 'Planejamento & SQL',
    date: 'Fevereiro de 2026',
    readTime: '5 min de leitura',
    title: 'Volumetria Real-Time e Cálculo de Erlang no Control Desk',
    summary:
      'Por que conectar painéis SQL direto ao banco e cruzar com dimensionamento matemático evita desvios críticos de SLA.',
    image: '/cases/volumetria-realtime.jpg',
    imageAlt: 'Visualização ilustrativa de volumetria em tempo real',
    content: [
      'Em operações de call center, relatórios D-1 explicam o passado, mas não salvam o SLA do dia. A diferença está em combinar consultas SQL enxutas diretamente no banco relacional com medidas DAX orientadas à inteligência de tempo e projeção intradiária.',
      'Ao lado do acompanhamento em tempo real, o Cálculo de Erlang continua sendo um dos recursos mais confiáveis para dimensionamento de novos contratos e recalibração de escalas diante de variações sazonais de volume e TMA.',
      'A recomendação prática é manter o modelo de dados leve, evitar colunas calculadas pesadas no Power BI para tabelas de alto giro e estruturar views SQL focadas apenas nas métricas necessárias para a tomada de decisão do Control Desk.',
    ],
  },
  {
    id: 'people-analytics-90-dias',
    category: 'People Analytics',
    date: 'Janeiro de 2026',
    readTime: '4 min de leitura',
    title: 'Conectando treinamento a negócio: People Analytics nos primeiros 90 dias',
    summary:
      'Como integrar dados do RH, notas de avaliação, absenteísmo e KPIs pós-treinamento para reduzir perdas na capacitação.',
    image: '/cases/people-analytics.jpg',
    imageAlt: 'Painel ilustrativo de funil e retenção de 90 dias',
    content: [
      'Muitas áreas de treinamento acompanham apenas presença e nota de prova, enquanto a operação mede produtividade e turnover. Sem ligar as duas pontas, fica impossível identificar onde o processo realmente falha.',
      'No acompanhamento de onboarding (0 a 90 dias), consolidamos pendências de RH, perfil analítico, match cultural, faltas, notas e indicadores operacionais pós-turma em uma mesma linha do tempo gerencial.',
      'Quando essa visão passa a incorporar também custo de contratação e impacto financeiro dos desligamentos precoces, People Analytics deixa de ser um relatório administrativo e vira ferramenta estratégica de Business Partner.',
    ],
  },
  {
    id: 'streamlit-n8n-ia',
    category: 'Automação & IA',
    date: 'Dezembro de 2025',
    readTime: '3 min de leitura',
    title: 'Streamlit, n8n e IA Generativa para resolver gargalos internos rápido',
    summary:
      'Combinando Python, automações low-code e bots com Claude e Gemini para colocar ferramentas em produção consumidas por múltiplas áreas.',
    image: '/cases/automacao-pipeline.jpg',
    imageAlt: 'Ilustração de pipeline automatizado em nuvem',
    content: [
      'Nem todo problema de dados pede um dashboard estático. Em muitos cenários, o usuário precisa consultar um registro específico, disparar uma validação ou receber uma resposta consolidada sem abrir três planilhas diferentes.',
      'É aí que aplicações web em Streamlit e fluxos no n8n se destacam: em poucos dias é possível entregar interfaces limpas e automações confiáveis, apoiadas por rotinas em Python, AWS Lambda e versionamento em Git.',
      'Somar LLMs como Claude e Google Gemini a esses fluxos — sempre com regras claras e foco em dados estruturados — acelera triagem, documentação e construção de assistentes internos realmente úteis para o dia a dia operacional.',
    ],
  },
];
