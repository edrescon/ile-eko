// Motor do Teste Vocacional ILÊ ÈKÓ (Modelo RIASEC Expandido & Contexto Brasileiro)
// Mapeamento para 8 Macro-Áreas e Cursos Universitários

const VOCATIONAL_AREAS = {
  "saude": {
    name: "Saúde & Cuidados Humanos",
    icon: "heart-pulse",
    color: "#164E3F",
    description: "Forte empatia, vocação para o cuidado com a vida, promoção da saúde física e mental, interesse em biologia humana e trabalho em equipe médica/terapêutica.",
    courses: ["Medicina", "Enfermagem", "Psicologia", "Odontologia", "Fisioterapia", "Nutrição", "Biomedicina", "Farmácia"]
  },
  "tecnologia": {
    name: "Tecnologia, Dados & Inovação",
    icon: "code",
    color: "#2563EB",
    description: "Afinidade com lógica, criação de softwares, inteligência artificial, segurança digital, resolução criativa de problemas e automação de processos.",
    courses: ["Ciência da Computação", "Engenharia de Software", "Sistemas de Informação", "Análise e Dev. de Sistemas", "Inteligência Artificial"]
  },
  "humanas_justica": {
    name: "Humanas, Justiça & Sociedade",
    icon: "scale",
    color: "#7C2D12",
    description: "Interesse profundo nas dinâmicas sociais, defesa dos direitos humanos, leis, políticas públicas, história, combate às desigualdades e justiça social.",
    courses: ["Direito", "Serviço Social", "História", "Ciências Sociais", "Relações Internacionais", "Filosofia"]
  },
  "exatas_engenharias": {
    name: "Exatas & Engenharias",
    icon: "cpu",
    color: "#D97706",
    description: "Gosto por cálculos, física, construção civil, projetos de infraestrutura, planejamento de processos produtivos e modelagem quantitativa.",
    courses: ["Engenharia Civil", "Engenharia Mecânica", "Engenharia Elétrica", "Engenharia de Produção", "Matemática", "Física"]
  },
  "comunicacao_artes": {
    name: "Comunicação, Artes & Cultura",
    icon: "pen-tool",
    color: "#9333EA",
    description: "Expressividade, narrativa visual, escrita criativa, produção audiovisual, design de espaços e mídias, preservação da memória e identidade cultural.",
    courses: ["Jornalismo", "Arquitetura e Urbanismo", "Publicidade e Propaganda", "Design Gráfico", "Cinema e Audiovisual", "Artes Visuais"]
  },
  "educacao": {
    name: "Educação & Licenciaturas",
    icon: "book-open",
    color: "#059669",
    description: "Desejo de transformar vidas pelo conhecimento, didática, formação de crianças e jovens, gestão educacional e metodologias pedagógicas inclusivas.",
    courses: ["Pedagogia", "Letras - Língua Portuguesa", "História (Licenciatura)", "Matemática (Licenciatura)", "Ciências Biológicas (Licenciatura)"]
  },
  "negocios_gestao": {
    name: "Negócios, Gestão & Finanças",
    icon: "briefcase",
    color: "#0891B2",
    description: "Liderança de equipes, planejamento estratégico, finanças, empreendedorismo de impacto, logística, marketing e tomada de decisões corporativas.",
    courses: ["Administração", "Ciências Contábeis", "Economia", "Gestão Pública", "Logística"]
  },
  "biologicas_sustentabilidade": {
    name: "Biológicas & Sustentabilidade",
    icon: "leaf",
    color: "#15803D",
    description: "Conexão com a natureza, preservação ambiental, biodiversidade, transição ecológica, agronomia sustentável e bioeconomia.",
    courses: ["Ciências Biológicas", "Medicina Veterinária", "Agronomia", "Engenharia Ambiental", "Biotecnologia"]
  }
};

const VOCATIONAL_QUESTIONS = [
  {
    id: 1,
    category: "Interesses & Atividades",
    question: "Em um final de semana livre, qual dessas atividades você realizaria com mais entusiasmo?",
    options: [
      { text: "Aprender uma nova ferramenta digital, programar ou montar um dispositivo inteligente.", area: "tecnologia", weight: 3 },
      { text: "Ajudar em uma ação comunitária de saúde ou cuidar do bem-estar de amigos e familiares.", area: "saude", weight: 3 },
      { text: "Debater questões sociais, ler sobre história, política e defesa dos direitos coletivos.", area: "humanas_justica", weight: 3 },
      { text: "Desenhar, fotografar, escrever textos reflexivos ou planejar um projeto visual criativo.", area: "comunicacao_artes", weight: 3 }
    ]
  },
  {
    id: 2,
    category: "Resolução de Problemas",
    question: "Quando você se depara com um desafio difícil, como prefere abordá-lo?",
    options: [
      { text: "Dividir o problema em etapas lógicas, fórmulas ou algoritmos até achar a resposta exata.", area: "exatas_engenharias", weight: 3 },
      { text: "Ensinar e orientar outras pessoas, encontrando a maneira mais clara e didática de explicar.", area: "educacao", weight: 3 },
      { text: "Organizar um plano de ação estratégico, delegar tarefas e otimizar recursos financeiros.", area: "negocios_gestao", weight: 3 },
      { text: "Observar o comportamento humano e os sentimentos envolvidos para mediar e cuidar.", area: "saude", weight: 3 }
    ]
  },
  {
    id: 3,
    category: "Disciplinas Escolares",
    question: "Qual grupo de matérias mais despertava sua curiosidade na escola?",
    options: [
      { text: "Biologia, Química e Anatomia do corpo humano.", area: "saude", weight: 3 },
      { text: "História, Filosofia, Sociologia e Redação.", area: "humanas_justica", weight: 3 },
      { text: "Matemática, Física e Informática.", area: "tecnologia", weight: 3 },
      { text: "Geografia, Ecologia e Meio Ambiente.", area: "biologicas_sustentabilidade", weight: 3 }
    ]
  },
  {
    id: 4,
    category: "Ambiente de Trabalho",
    question: "Em qual tipo de ambiente de trabalho você se imagina mais realizado(a)?",
    options: [
      { text: "Hospitais, clínicas, postos de saúde (SUS) ou centros de acolhimento psicossocial.", area: "saude", weight: 3 },
      { text: "Empresas de tecnologia modernas, startups ou trabalhando remotamente com software.", area: "tecnologia", weight: 3 },
      { text: "Escolas, universidades, centros culturais ou projetos de formação popular.", area: "educacao", weight: 3 },
      { text: "Tribunais, órgãos públicos de direitos humanos, ONGs ou escritórios de advocacia.", area: "humanas_justica", weight: 3 }
    ]
  },
  {
    id: 5,
    category: "Impacto Social & Propósito",
    question: "Qual legado social você gostaria de deixar com a sua profissão?",
    options: [
      { text: "Salvar vidas, aliviar o sofrimento de pessoas enfermas e promover saúde pública universal.", area: "saude", weight: 3 },
      { text: "Combater o racismo, as desigualdades e garantir que as leis protejam os mais vulneráveis.", area: "humanas_justica", weight: 3 },
      { text: "Desenvolver tecnologias inovadoras que facilitem a vida de milhões de cidadãos.", area: "tecnologia", weight: 3 },
      { text: "Construir pontes, moradias dignas, saneamento e cidades seguras para a população.", area: "exatas_engenharias", weight: 3 }
    ]
  },
  {
    id: 6,
    category: "Habilidades Práticas",
    question: "Qual destas tarefas você realiza com mais naturalidade e facilidade?",
    options: [
      { text: "Criar narrativas, produzir vídeos, escrever artigos ou gerenciar mídias comunicativas.", area: "comunicacao_artes", weight: 3 },
      { text: "Negociar acordos, planejar custos, vender ideias e liderar iniciativas empreendedoras.", area: "negocios_gestao", weight: 3 },
      { text: "Cuidar de plantas, animais, estudar a fauna/flora e combater a poluição ambiental.", area: "biologicas_sustentabilidade", weight: 3 },
      { text: "Explicar conceitos difíceis de forma simples e acolher as dúvidas de quem está aprendendo.", area: "educacao", weight: 3 }
    ]
  },
  {
    id: 7,
    category: "Estilo de Aprendizado",
    question: "Ao estudar um assunto novo, o que mais te prende a atenção?",
    options: [
      { text: "Entender como os sistemas biológicos e os órgãos humanos interagem e se curam.", area: "saude", weight: 3 },
      { text: "Construir um código funcional na prática e ver a aplicação rodando na tela.", area: "tecnologia", weight: 3 },
      { text: "Investigar as causas históricas de conflitos e como as culturas humanas se desenvolveram.", area: "humanas_justica", weight: 3 },
      { text: "Compreender as fórmulas e princípios físicos por trás de grandes pontes e edifícios.", area: "exatas_engenharias", weight: 3 }
    ]
  },
  {
    id: 8,
    category: "Visão de Futuro",
    question: "Se você recebesse uma verba para liderar um grande projeto, qual escolheria?",
    options: [
      { text: "Criar uma clínica popular de atendimento médico e psicológico gratuito na periferia.", area: "saude", weight: 3 },
      { text: "Lançar uma startup de inteligência artificial com foco em inclusão e acessibilidade.", area: "tecnologia", weight: 3 },
      { text: "Fundar uma escola comunitária inovadora com foco em artes, literatura e ciência.", area: "educacao", weight: 3 },
      { text: "Criar um observatório de defesa jurídica e combate ao racismo institucional.", area: "humanas_justica", weight: 3 }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { VOCATIONAL_AREAS, VOCATIONAL_QUESTIONS };
}
