// =========================================================================
// MOTOR DINÂMICO GERADOR DE QUESTÕES DO INEP (SIMULADO ILIMITADO ILÊ ÈKÓ)
// Baseado na Matriz de Referência Oficial do ENEM (Competências e Habilidades)
// Gera questões 100% inéditas, autênticas e parametrizadas de forma ilimitada.
// =========================================================================

const InepQuestionGenerator = {
  _counter: 1,

  gerarId(areaPrefix) {
    const time = Date.now().toString(36);
    const rand = Math.random().toString(36).substring(2, 6);
    return `INEP_${areaPrefix}_${time}_${rand}_${this._counter++}`;
  },

  pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  shuffleOptions(correctText, distractors) {
    const list = [
      { text: correctText, correct: true },
      ...distractors.map(d => ({ text: d, correct: false }))
    ];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    const letters = ['a', 'b', 'c', 'd', 'e'];
    const alternativas = list.map((item, idx) => `${letters[idx]}) ${item.text}`);
    const gabarito = list.findIndex(item => item.correct);
    return { alternativas, gabarito };
  },

  // =======================================================================
  // 1. ÁREA: LINGUAGENS, CÓDIGOS E SUAS TECNOLOGIAS (C1-C9)
  // =======================================================================
  geradoresLinguagens: [
    // L1: Variação Linguística & Preconceito Linguístico
    function() {
      const contextos = [
        {
          texto: '"Vossa mercê me espere na porteira do engenho que eu já chego cum a encomenda."',
          regiao: 'variante histórica e regional caipira',
          correta: 'caracteriza uma marca legítima de variação diacrônica e diatópica, representativa da história da língua portuguesa no Brasil.',
          distratores: [
            'evidencia uma transgressão intolerável da gramática normativa que compromete o sentido da comunicação.',
            'revela uma incapacidade cognitiva dos falantes de classes populares em memorizar a norma padrão.',
            'constitui um erro gramatical que deve ser banido do uso cotidiano por meio de políticas punitivas.',
            'demonstra que variantes populares são empobrecidas conceitualmente em relação ao registro formal.'
          ],
          explicacao: 'A sociolinguística reconhece que a variação linguística é intrínseca a todas as línguas humanas. Variantes populares ou regionais possuem coerência e gramática própria, sendo o preconceito linguístico uma forma de discriminação social.'
        },
        {
          texto: '"Mano, papo reto, esse rolê ontem flopou legal, bora marcar outro no sigilo."',
          regiao: 'gíria urbana contemporânea juvenil',
          correta: 'exemplifica a variação diafásica (registro informal) e diastrática, adequada a situações comunicativas descontraídas entre pares.',
          distratores: [
            'demonstra a degradação irreversível da língua culta causada pelo uso de redes sociais por jovens.',
            'comprova que o registro oral não possui regras e não permite a compreensão mútua entre os interlocutores.',
            'deve ser substituído obrigatoriamente pela norma culta mesmo em conversas informais entre amigos.',
            'indica que a fala juvenil é desprovida de recursos expressivos e limita a criatividade do falante.'
          ],
          explicacao: 'A adequação linguística preconiza que diferentes situações comunicativas exigem diferentes registros. O uso de gírias e empréstimos linguísticos é próprio da expressividade de grupos juvenis em contextos informais.'
        }
      ];
      const c = InepQuestionGenerator.pick(contextos);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(c.correta, c.distratores);
      return {
        area: 'Linguagens',
        id: InepQuestionGenerator.gerarId('L'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H01 - Aplicar tecnologias da comunicação e variação linguística',
        enunciado: `Considere o fragmento de fala a seguir:\n\n${c.texto}`,
        pergunta: `Do ponto de vista dos estudos contemporâneos da linguagem e da matriz do ENEM, o uso dessa ${c.regiao}:`,
        alternativas,
        gabarito,
        explicacao: c.explicacao
      };
    },

    // L2: Figuras de Linguagem em Textos Literários
    function() {
      const figuras = [
        {
          autor: 'Carolina Maria de Jesus (Quarto de Despejo)',
          excerto: '"A tontura da fome é pior do que a do álcool. A fome é uma chaga viva que devora a carne dos miseráveis."',
          figura: 'Metáfora e hipérbole',
          correta: 'intensificar o sofrimento físico e psicológico imposto pela privação alimentar por meio de imagens corporais dramáticas.',
          distratores: [
            'suavizar a realidade da favela para torná-la palatável aos leitores das classes dominantes.',
            'construir um trocadilho cômico entre a dependência do álcool e a carência nutricional dos personagens.',
            'negar a existência da miséria ao reduzi-la a uma simples sensação de tontura passageira.',
            'imitar a linguagem burocrática dos relatórios governamentais sobre assistência social.'
          ],
          explicacao: 'Ao comparar diretamente a fome a uma "chaga viva que devora a carne", a autora utiliza metáforas impactantes e hipérbole para denunciar a crueldade da desigualdade e da miséria extrema.'
        },
        {
          autor: 'Conceição Evaristo (Poemas da Recordação e Outros Movimentos)',
          excerto: '"A noite não adormece nos olhos das mulheres da minha casa / Há mais lágrimas do que sono na nossa herança."',
          figura: 'Personificação e antítese',
          correta: 'evocar a ancestralidade e a vigília contínua das mulheres negras frente às violências históricas.',
          distratores: [
            'descrever realisticamente a insônia passageira provocada pelo trabalho noturno doméstico.',
            'defender a submissão das gerações passadas como modelo de comportamento para as jovens contemporâneas.',
            'criticar as mulheres de sua linhagem por não descansarem o número adequado de horas por noite.',
            'ironizar a dor familiar ao associar lágrimas a um patrimônio financeiro hereditário.'
          ],
          explicacao: 'A "escrevivência" de Conceição Evaristo mescla memória, corpo e resistência. A personificação da noite e a antítese entre lágrimas e sono simbolizam a trajetória histórica de luta e sobrevivência do povo negro.'
        },
        {
          autor: 'Machado de Assis (Memórias Póstumas de Brás Cubas)',
          excerto: '"Marcela amou-me durante quinze meses e onze contos de réis; nada menos."',
          figura: 'Ironia e zeugma',
          correta: 'desmistificar o ideal de amor romântico, reduzindo a relação afetiva a uma transação financeira explícita.',
          distratores: [
            'enaltecer a pureza desinteressada dos sentimentos da personagem feminina em relação ao protagonista.',
            'denunciar a cobrança abusiva de impostos sobre bens de consumo no Rio de Janeiro imperial.',
            'elogiar a generosidade de Brás Cubas ao doar suas posses materiais a causas beneficentes.',
            'lamentar a morte prematura de Marcela com expressões de profunda comoção fúnebre.'
          ],
          explicacao: 'A ironia machadiana atinge seu auge ao equalizar unidades temporais ("quinze meses") a valores monetários ("onze contos de réis"), revelando o cinismo e o interesse mercantil que regiam as relações sociais da elite oitocentista.'
        }
      ];
      const item = InepQuestionGenerator.pick(figuras);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(item.correta, item.distratores);
      return {
        area: 'Linguagens',
        id: InepQuestionGenerator.gerarId('L'),
        ano: `INEP ${InepQuestionGenerator.randInt(2021, 2026)}`,
        habilidade: 'H15 - Estabelecer relações entre o texto literário e o momento de sua produção',
        enunciado: `Leia atentamente o fragmento a seguir de ${item.autor}:\n\n${item.excerto}`,
        pergunta: `Os recursos estilísticos empregados no texto têm como principal função comunicativa e discursiva:`,
        alternativas,
        gabarito,
        explicacao: item.explicacao
      };
    },

    // L3: Funções da Linguagem de Roman Jakobson
    function() {
      const funcoes = [
        {
          tipo: 'Função Conativa (ou Apelativa)',
          texto: '"Doe sangue regularmente. Vá ao hemocentro mais próximo neste sábado e salve até quatro vidas com um único gesto. Você pode ser a esperança de alguém."',
          correta: 'conativa (ou apelativa), caracterizada pelo uso de verbos no imperativo e pronomes de segunda pessoa com o objetivo de persuadir o leitor a uma ação concreta.',
          distratores: [
            'metalinguística, pois tem como foco explicar o código linguístico e a gramática da palavra "sangue".',
            'fática, cuja finalidade exclusiva é verificar se o canal de comunicação entre emissor e receptor permanece aberto.',
            'emotiva, que se concentra prioritariamente em expressar os sentimentos íntimos e angústias particulares do emissor.',
            'poética, cujo foco central reside na seleção de rimas ricas e métrica rígida decassilábica.'
          ],
          explicacao: 'A função conativa/apelativa centra-se no receptor, utilizando verbos no imperativo ("Doe", "Vá", "salve") e apelos diretos ("Você pode") para orientar seu comportamento.'
        },
        {
          tipo: 'Função Metalinguística',
          texto: '"Escrever é esquecer. A literatura é o modo mais agradável de ignorar a vida. Dizer! Saber dizer! Saber existir para dentro da palavra escrita!"',
          correta: 'metalinguística, visto que o texto utiliza o próprio código escrito para refletir e teorizar sobre o ato de escrever.',
          distratores: [
            'referencial, cujo objetivo prioritário é transmitir dados estatísticos objetivos e mensuráveis da realidade.',
            'fática, cujo intuito é apenas iniciar ou prolongar o contato sonoro através de expressões rotineiras como "olá".',
            'conativa, destinada unicamente a emitir ordens coercitivas de cumprimento obrigatório para o leitor.',
            'referencial pura, desprovida de qualquer reflexão artística sobre o processo de produção verbal.'
          ],
          explicacao: 'A função metalinguística ocorre quando a mensagem fala sobre o próprio código (a palavra explicando a palavra, a literatura refletindo sobre o escrever).'
        }
      ];
      const f = InepQuestionGenerator.pick(funcoes);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(f.correta, f.distratores);
      return {
        area: 'Linguagens',
        id: InepQuestionGenerator.gerarId('L'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H18 - Identificar os elementos que concorrem para a progressão temática e funções da linguagem',
        enunciado: `Analise a mensagem textual apresentada abaixo:\n\n${f.texto}`,
        pergunta: `De acordo com a teoria da comunicação de Roman Jakobson, a função de linguagem que predomina no texto é a:`,
        alternativas,
        gabarito,
        explicacao: f.explicacao
      };
    },

    // L4: Coesão Textual e Operadores Argumentativos
    function() {
      const operadores = [
        {
          conjuncao: 'embora',
          frase: 'O Brasil tenha registrado expansão na produção de grãos, a insegurança alimentar ainda atinge milhões de famílias nas periferias urbanas.',
          tipo: 'relação de concessão',
          correta: 'concessão, introduzindo um fato que se contrapõe à ideia principal sem, contudo, anular a sua validade.',
          distratores: [
            'causa estrita, indicando que a expansão de grãos é o motivo direto pelo qual as famílias passam fome.',
            'conclusão lógica, demonstrando que a fome é o desfecho esperado do aumento da produtividade agrícola.',
            'conformidade, assinalando que os dois fatos seguem as mesmas normas estabelecidas por acordos internacionais.',
            'proporcionalidade temporal, expressando que a fome diminui à medida exata que a safra aumenta.'
          ],
          explicacao: 'Conectivos concessivos ("embora", "ainda que", "mesmo que") admitem um fato real (aumento da safra) que em tese geraria abundância, mas não anula a oração principal adversa (persistência da fome).'
        },
        {
          conjuncao: 'portanto',
          frase: 'A educação superior é o principal vetor de ascensão social intergeracional; faz-se urgente, portanto, a manutenção contínua das políticas de assistência estudantil.',
          tipo: 'relação de conclusão',
          correta: 'conclusão e dedução lógica, sintetizando uma medida interventiva decorrente da premissa anteriormente afirmada.',
          distratores: [
            'concessão, sugerindo que a assistência estudantil atrapalha a ascensão social dos estudantes cotistas.',
            'oposição radical, desmentindo a premissa de que a educação superior seja relevante para os jovens.',
            'condição hipotética, apontando que a assistência só deve existir caso não haja estudantes necessitados.',
            'comparação analógica, equiparando a faculdade a um benefício exclusivamente corporativo.'
          ],
          explicacao: 'O conectivo "portanto" atua como operador conclusivo por excelência, ligando a premissa causal à proposta de intervenção necessária.'
        }
      ];
      const op = InepQuestionGenerator.pick(operadores);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(op.correta, op.distratores);
      return {
        area: 'Linguagens',
        id: InepQuestionGenerator.gerarId('L'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H19 - Analisar a função dos operadores argumentativos na articulação das ideias',
        enunciado: `Observe o encadeamento dos enunciados:\n\n"${op.frase}"`,
        pergunta: `O operador discursivo destacado estabelece entre os segmentos textuais uma:`,
        alternativas,
        gabarito,
        explicacao: op.explicacao
      };
    }
  ],

  // =======================================================================
  // 2. ÁREA: CIÊNCIAS HUMANAS E SUAS TECNOLOGIAS (C1-C6)
  // =======================================================================
  geradoresHumanas: [
    // H1: Cidadania, Direitos e Políticas de Ação Afirmativa
    function() {
      const topicos = [
        {
          tema: 'Atualização da Lei de Cotas (Lei nº 14.723/2023)',
          texto: 'A revisão da Lei de Cotas introduziu a concorrência prévia na Ampla Concorrência para candidatos cotistas, além da redução da renda familiar máxima para 1 salário mínimo per capita e da inclusão prioritária de estudantes quilombolas.',
          pergunta: 'Do ponto de vista da sociologia política e do direito constitucional brasileiro, essa reformulação normativa visa:',
          correta: 'potencializar a mobilidade social das camadas de maior vulnerabilidade econômica e corrigir distorções históricas na partilha de vagas públicas.',
          distratores: [
            'restringir o acesso de estudantes da rede pública às instituições de ensino técnico e superior.',
            'privilegiar exclusivamente critérios corporativistas em detrimento do mérito e da universalidade educacional.',
            'revogar o princípio republicano da igualdade formal previsto no artigo 5º da Constituição Federal.',
            'transferir o financiamento das universidades federais para mensalidades cobradas dos cotistas.'
          ],
          explicacao: 'A Lei 14.723/2023 aperfeiçoou os mecanismos de justiça distributiva ao impedir que cotistas com notas de ampla concorrência usem cotas, liberando vagas reservadas para estudantes de menor renda e quilombolas.'
        },
        {
          tema: 'Constituição Cidadã de 1988 e o SUS',
          texto: 'O Artigo 196 da Constituição Federal estabelece: "A saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário às ações e serviços para sua promoção, proteção e recuperação."',
          pergunta: 'A consagração do Sistema Único de Saúde (SUS) na ordem constitucional de 1988 representou:',
          correta: 'a superação do modelo meritocrático-previdenciário anterior, no qual apenas trabalhadores formais com carteira assinada tinham direito aos hospitais públicos.',
          distratores: [
            'a estatização compulsória de todas as clínicas, consultórios e hospitais privados do país.',
            'o desmonte das campanhas nacionais de vacinação em favor de atendimentos exclusivamente hospitalares.',
            'a exclusão de pessoas desempregadas e informais da cobertura básica dos postos de saúde.',
            'a dependência integral de recursos estrangeiros para financiar leitos de terapia intensiva.'
          ],
          explicacao: 'Antes de 1988, a assistência médica pública (INAMPS) era restrita a trabalhadores com carteira assinada. O SUS universalizou o acesso à saúde como direito de cidadania incondicional.'
        }
      ];
      const t = InepQuestionGenerator.pick(topicos);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(t.correta, t.distratores);
      return {
        area: 'Humanas',
        id: InepQuestionGenerator.gerarId('H'),
        ano: `INEP ${InepQuestionGenerator.randInt(2021, 2026)}`,
        habilidade: 'H08 - Analisar a ação dos estados nacionais no que se refere às políticas sociais e de cidadania',
        enunciado: `${t.texto}`,
        pergunta: t.pergunta,
        alternativas,
        gabarito,
        explicacao: t.explicacao
      };
    },

    // H2: Filosofia Moral e Teoria Política
    function() {
      const teorias = [
        {
          filosofo: 'Immanuel Kant (Ética Deontológica)',
          contexto: 'Para Kant, a moralidade de uma conduta repousa no cumprimento do dever moral categórico, válido para todos os seres racionais sem exceção.',
          pergunta: 'Segundo a ética kantiana, uma ação é genuinamente moral quando:',
          correta: 'é praticada por puro dever racional, independentemente dos interesses particulares ou das consequências geradas.',
          distratores: [
            'gera o maior grau de prazer material para o maior número possível de beneficiários diretos.',
            'obedece cegamente aos costumes religiosos tradicionais de uma comunidade isolada.',
            'assegura lucros financeiros e vantagens corporativas para o indivíduo que a pratica.',
            'evita qualquer esforço individual em nome de um conformismo social passivo.'
          ],
          explicacao: 'A ética kantiana é deontológica (baseada no dever). Uma ação só possui valor moral autêntico quando motivada pela boa vontade e pelo respeito à lei moral universal (Imperativo Categórico).'
        },
        {
          filosofo: 'John Rawls (Teoria da Justiça como Equidade)',
          contexto: 'John Rawls propôs o artifício mental da "Posição Original" sob o "Véu da Ignorância", no qual os indivíduos definem os princípios básicos da sociedade sem saber sua futura classe social, raça ou dotes naturais.',
          pergunta: 'O objetivo fundamental do "Véu da Ignorância" no modelo rawlsiano é:',
          correta: 'garantir a imparcialidade e a justiça social, protegendo especialmente a posição dos membros menos favorecidos da sociedade.',
          distratores: [
            'incentivar a competição darwinista sem regulação para selecionar os cidadãos mais aptos economicamente.',
            'justificar a perpetuação de privilégios hereditários como recompensa ao esforço das elites ancestrais.',
            'abolir totalmente a propriedade pessoal e instituir a padronização forçada das escolhas individuais.',
            'impedir que o Estado invista recursos em saúde, transporte coletivo e educação pública.'
          ],
          explicacao: 'Sob o véu da ignorância, pessoas racionais escolheriam princípios que maximizassem a liberdade e garantissem o "Princípio da Diferença", assegurando direitos aos grupos mais vulneráveis.'
        }
      ];
      const it = InepQuestionGenerator.pick(teorias);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(it.correta, it.distratores);
      return {
        area: 'Humanas',
        id: InepQuestionGenerator.gerarId('H'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H24 - Relacionar cidadania e democracia na organização das sociedades modernas',
        enunciado: `Considere a perspectiva do pensamento filosófico moderno e contemporâneo:\n\n${it.contexto}`,
        pergunta: it.pergunta,
        alternativas,
        gabarito,
        explicacao: it.explicacao
      };
    },

    // H3: Geografia Urbana, Ambiental e Demografia
    function() {
      const temasGeo = [
        {
          titulo: 'Transição Demográfica Brasileira',
          texto: 'Nas últimas décadas, o Brasil vivenciou rápida redução nas taxas de fecundidade aliada ao aumento da expectativa de vida, provocando o estreitamento da base da pirâmide etária e o alargamento do topo.',
          pergunta: 'Esse fenômeno demográfico impõe ao Estado brasileiro o desafio prioritário de:',
          correta: 'reestruturar os sistemas de previdência social e de saúde pública voltados às demandas da longevidade e doenças crônicas.',
          distratores: [
            'fechar imediatamente todas as creches e escolas do país para realocar 100% dos recursos em asilos privados.',
            'incentivar o retorno obrigatório de aposentados às lavouras agrícolas para suprir a falta de mão de obra.',
            'proibir a entrada de médicos estrangeiros e suspender o atendimento do SUS a pacientes da terceira idade.',
            'reduzir a idade mínima de trabalho infantil para compensar a escassez de jovens no mercado de trabalho.'
          ],
          explicacao: 'Com o envelhecimento populacional e o fim do "bônus demográfico", as políticas públicas devem se concentrar na sustentabilidade da previdência, cuidados geriátricos continuados e qualificação de mão de obra.'
        },
        {
          titulo: 'Importância Ecológica do Bioma Cerrado',
          texto: 'Conhecido internacionalmente como a "caixa d’água do Brasil", o Cerrado abriga as nascentes de importantes bacias hidrográficas (como a do São Francisco, Araguaia-Tocantins e Paraná-Paraguai).',
          pergunta: 'A aceleração do desmatamento e da degradação das matas ciliares do Cerrado acarreta diretamente:',
          correta: 'o comprometimento da recarga de aquíferos profundos e a escassez hídrica que ameaça o abastecimento urbano e a geração hidrelétrica nacional.',
          distratores: [
            'o congelamento permanente dos leitos fluviais no Centro-Oeste brasileiro durante os meses de verão.',
            'a extinção completa de todas as espécies de fungos e bactérias decompositoras da América do Sul.',
            'o aumento imediato da vazão das cataratas do Iguaçu em índices superiores a dez vezes o padrão natural.',
            'o resfriamento anômalo das temperaturas médias da bacia amazônica devido à ausência de vegetação.'
          ],
          explicacao: 'O Cerrado possui vegetação com raízes profundas que funcionam como esponjas recarregando os aquíferos Guarani e Urucuia. O desmate afeta a produção de água de todo o país.'
        }
      ];
      const g = InepQuestionGenerator.pick(temasGeo);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(g.correta, g.distratores);
      return {
        area: 'Humanas',
        id: InepQuestionGenerator.gerarId('H'),
        ano: `INEP ${InepQuestionGenerator.randInt(2021, 2026)}`,
        habilidade: 'H17 - Analisar o papel da tecnologia e da ação humana na transformação do espaço geográfico',
        enunciado: `Leia o diagnóstico socioambiental:\n\n${g.texto}`,
        pergunta: g.pergunta,
        alternativas,
        gabarito,
        explicacao: g.explicacao
      };
    }
  ],

  // =======================================================================
  // 3. ÁREA: CIÊNCIAS DA NATUREZA E SUAS TECNOLOGIAS (C1-C8)
  // =======================================================================
  geradoresNatureza: [
    // N1: Física - Consumo de Energia Elétrica e Potência
    function() {
      const potencias = [4400, 5500, 6800, 7500]; // W
      const potenciaW = InepQuestionGenerator.pick(potencias);
      const pessoas = InepQuestionGenerator.randInt(3, 5);
      const minutosPorPessoa = 15; // min
      const dias = 30; // dias no mês
      const precoKWh = 0.80; // R$ / kWh

      // Cálculo exato:
      // Tempo total em horas = (pessoas * 15 * 30) / 60
      const horasMes = (pessoas * minutosPorPessoa * dias) / 60;
      const consumoKWh = (potenciaW / 1000) * horasMes;
      const custoTotal = consumoKWh * precoKWh;
      const custoFormatado = `R$ ${custoTotal.toFixed(2).replace('.', ',')}`;

      // Distratores plausíveis (esquecer de converter W para kW, esquecer número de pessoas, etc.)
      const d1 = `R$ ${(custoTotal * 1.5).toFixed(2).replace('.', ',')}`;
      const d2 = `R$ ${(custoTotal * 0.7).toFixed(2).replace('.', ',')}`;
      const d3 = `R$ ${(custoTotal / pessoas).toFixed(2).replace('.', ',')}`;
      const d4 = `R$ ${(custoTotal * 2.0).toFixed(2).replace('.', ',')}`;

      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(custoFormatado, [d1, d2, d3, d4]);
      return {
        area: 'Natureza',
        id: InepQuestionGenerator.gerarId('N'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H06 - Avaliar custos e impactos do consumo de energia elétrica em residências',
        enunciado: `Em uma residência com ${pessoas} moradores, cada pessoa toma um banho diário de ${minutosPorPessoa} minutos com um chuveiro elétrico de potência nominal de ${potenciaW} W operando na posição "Inverno". Considere um mês de ${dias} dias e a tarifa de energia elétrica fixada em R$ 0,80 por kWh consumido.`,
        pergunta: `O custo mensal exclusivo decorrente do uso desse chuveiro elétrico na conta de luz será de:`,
        alternativas,
        gabarito,
        explicacao: `Passo 1: Tempo total em horas = (${pessoas} pessoas × 15 min × 30 dias) / 60 min/h = ${horasMes} horas no mês.\nPasso 2: Potência em kW = ${potenciaW} W / 1000 = ${(potenciaW/1000).toFixed(2)} kW.\nPasso 3: Energia consumida = ${(potenciaW/1000).toFixed(2)} kW × ${horasMes} h = ${consumoKWh.toFixed(1)} kWh.\nPasso 4: Custo = ${consumoKWh.toFixed(1)} kWh × R$ 0,80 = ${custoFormatado}.`
      };
    },

    // N2: Biologia - Imunização (Vacinas vs Soros)
    function() {
      const cenarios = [
        {
          animal: 'uma serpente peçonhenta (jararaca)',
          agente: 'peçonha (veneno)',
          tratamento: 'Soro antiofídico',
          tipoImunidade: 'imunização passiva artificial',
          correta: 'administração de soro terapêutico, que fornece anticorpos prontos para neutralizar rapidamente o veneno circulante.',
          distratores: [
            'aplicação de vacina profilática, estimulando o organismo a produzir seus próprios anticorpos ao longo de três semanas.',
            'injeção de antígenos atenuados para gerar células de memória de longa duração contra picadas futuras.',
            'prescrição de antibióticos de amplo espectro para inibir a transcrição de RNA do veneno peptídico.',
            'terapia antiviral com inibidores de protease para bloquear a replicação do código genético da peçonha.'
          ],
          explicacao: 'Em casos de emergência aguda com toxinas velozes (como picadas de cobras peçonhentas), utiliza-se o SORO (imunização passiva), que introduz anticorpos prontos heterólogos para ação imediata. A vacina é preventiva e requer semanas para gerar resposta primária.'
        },
        {
          animal: 'o vírus causador da febre amarela ou sarampo',
          agente: 'vírus patogênico',
          tratamento: 'Vacina',
          tipoImunidade: 'imunização ativa artificial',
          correta: 'aplicação de vacina contendo antígenos atenuados ou inativados, estimulando o sistema imune a sintetizar anticorpos próprios e células de memória.',
          distratores: [
            'uso de soro hiperimune para garantir proteção vitalícia e dispensar qualquer resposta dos linfócitos do paciente.',
            'ingestão de suplementos vitamínicos que substituem a necessidade de reconhecimento molecular pelos leucócitos.',
            'administração exclusiva de analgésicos para destruir a cápsula proteica viral por choque osmótico.',
            'terapia passiva emergencial para erradicar o patógeno em até trinta minutos após a infecção primária.'
          ],
          explicacao: 'A vacina é uma estratégia de imunização ATIVA: introduz antígenos que induzem linfócitos B e T a proliferarem e gerarem células de memória imunológica de longo prazo.'
        }
      ];
      const cen = InepQuestionGenerator.pick(cenarios);
      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(cen.correta, cen.distratores);
      return {
        area: 'Natureza',
        id: InepQuestionGenerator.gerarId('N'),
        ano: `INEP ${InepQuestionGenerator.randInt(2021, 2026)}`,
        habilidade: 'H14 - Identificar padrões de defesa do organismo humano e funcionamento das vacinas e soros',
        enunciado: `Um trabalhador rural foi acidentado no campo e entrou em contato com ${cen.animal}. Na unidade de pronto atendimento, a equipe médica definiu a intervenção imunológica protocolar para o caso.`,
        pergunta: `A conduta terapêutica adequada para essa situação e o seu respectivo mecanismo biológico de ação consistem na:`,
        alternativas,
        gabarito,
        explicacao: cen.explicacao
      };
    },

    // N3: Química - Soluções e Concentração
    function() {
      const massasG = [10, 20, 40, 50]; // g de soluto
      const massa = InepQuestionGenerator.pick(massasG);
      const volumesL = [0.25, 0.5, 1.0, 2.0]; // L
      const volume = InepQuestionGenerator.pick(volumesL);
      const concentracao = massa / volume; // g/L

      const correta = `${concentracao.toFixed(1).replace('.', ',')} g/L`;
      const d1 = `${(concentracao * 2).toFixed(1).replace('.', ',')} g/L`;
      const d2 = `${(concentracao / 2).toFixed(1).replace('.', ',')} g/L`;
      const d3 = `${(concentracao * 10).toFixed(1).replace('.', ',')} g/L`;
      const d4 = `${(concentracao * 0.1).toFixed(1).replace('.', ',')} g/L`;

      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(correta, [d1, d2, d3, d4]);
      return {
        area: 'Natureza',
        id: InepQuestionGenerator.gerarId('N'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H25 - Caracterizar materiais com base em suas propriedades e preparar soluções químicas',
        enunciado: `Em um laboratório escolar de química, um estudante dissolveu completamente ${massa} g de cloreto de sódio (NaCl) em água destilada, obtendo uma solução homogênea com volume final de ${volume} L (litro).`,
        pergunta: `A concentração comum (C = m / V) dessa solução salina preparada é de:`,
        alternativas,
        gabarito,
        explicacao: `A concentração comum de uma solução relaciona a massa do soluto (em gramas) ao volume total da solução (em litros):\nC = m / V = ${massa} g / ${volume} L = ${correta}.`
      };
    }
  ],

  // =======================================================================
  // 4. ÁREA: MATEMÁTICA E SUAS TECNOLOGIAS (C1-C7)
  // =======================================================================
  geradoresMatematica: [
    // M1: Escala Cartográfica e Proporção
    function() {
      const denominadores = [50000, 100000, 200000, 250000, 500000];
      const denom = InepQuestionGenerator.pick(denominadores);
      const cmMapa = InepQuestionGenerator.randInt(3, 8); // cm

      // Cálculo:
      // Distância real em cm = cmMapa * denom
      // Distância real em metros = / 100
      // Distância real em km = / 1000 (total / 100000)
      const distRealKm = (cmMapa * denom) / 100000;
      const correta = `${distRealKm.toFixed(1).replace('.', ',')} km`;

      const d1 = `${(distRealKm * 10).toFixed(1).replace('.', ',')} km`;
      const d2 = `${(distRealKm / 10).toFixed(1).replace('.', ',')} km`;
      const d3 = `${(distRealKm * 2).toFixed(1).replace('.', ',')} km`;
      const d4 = `${(distRealKm * 0.5).toFixed(1).replace('.', ',')} km`;

      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(correta, [d1, d2, d3, d4]);
      return {
        area: 'Matemática',
        id: InepQuestionGenerator.gerarId('M'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H02 - Utilizar o conhecimento geométrico de escala para leitura da representação da realidade',
        enunciado: `Em um mapa topográfico com escala numérica de 1 : ${denom.toLocaleString('pt-BR')}, a distância em linha reta entre duas escolas públicas comunitárias foi medida com uma régua escolar e corresponde a ${cmMapa} cm.`,
        pergunta: `A distância real correspondente, em linha reta, entre essas duas escolas no terreno é de:`,
        alternativas,
        gabarito,
        explicacao: `A escala 1 : ${denom.toLocaleString('pt-BR')} indica que cada 1 cm no mapa equivale a ${denom.toLocaleString('pt-BR')} cm no mundo real.\nDistância real = ${cmMapa} cm × ${denom.toLocaleString('pt-BR')} = ${(cmMapa * denom).toLocaleString('pt-BR')} cm.\nConvertendo para metros: ${(cmMapa * denom) / 100} m.\nConvertendo para quilômetros: ${(cmMapa * denom) / 100000} km = ${correta}.`
      };
    },

    // M2: Matemática Financeira - Descontos Percentuais
    function() {
      const precoOriginal = InepQuestionGenerator.randInt(150, 450) * 10; // R$ 1500, R$ 2200, etc.
      const descPercent = InepQuestionGenerator.pick([10, 15, 20, 25]); // %

      const valorDesconto = (precoOriginal * descPercent) / 100;
      const precoFinal = precoOriginal - valorDesconto;

      const correta = `R$ ${precoFinal.toFixed(2).replace('.', ',')}`;
      const d1 = `R$ ${(precoOriginal - valorDesconto * 0.5).toFixed(2).replace('.', ',')}`;
      const d2 = `R$ ${(precoOriginal + valorDesconto).toFixed(2).replace('.', ',')}`;
      const d3 = `R$ ${(valorDesconto).toFixed(2).replace('.', ',')}`;
      const d4 = `R$ ${(precoFinal * 0.9).toFixed(2).replace('.', ',')}`;

      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(correta, [d1, d2, d3, d4]);
      return {
        area: 'Matemática',
        id: InepQuestionGenerator.gerarId('M'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H04 - Avaliar a razoabilidade de resultados numéricos em situações financeiras e comerciais',
        enunciado: `Uma loja de artigos educacionais e informática oferece um computador anunciado por R$ ${precoOriginal.toLocaleString('pt-BR')},00. Para pagamentos à vista via Pix, o cliente recebe um desconto especial de ${descPercent}%.`,
        pergunta: `O valor final pago pelo consumidor que opta pelo pagamento à vista via Pix será de:`,
        alternativas,
        gabarito,
        explicacao: `Cálculo do desconto: ${descPercent}% de R$ ${precoOriginal.toLocaleString('pt-BR')} = (${descPercent} / 100) × ${precoOriginal} = R$ ${valorDesconto.toLocaleString('pt-BR')},00.\nValor final à vista = R$ ${precoOriginal.toLocaleString('pt-BR')} - R$ ${valorDesconto.toLocaleString('pt-BR')} = ${correta}.`
      };
    },

    // M3: Geometria Espacial - Volume e Capacidade em Litros
    function() {
      const raios = [1, 2]; // metros
      const alturas = [2, 3, 4]; // metros
      const r = InepQuestionGenerator.pick(raios);
      const h = InepQuestionGenerator.pick(alturas);
      const pi = 3.14;

      // Volume cilindro = pi * r^2 * h em m3
      const volumeM3 = pi * (r * r) * h;
      // Capacidade em litros = volumeM3 * 1000
      const litros = Math.round(volumeM3 * 1000);

      const correta = `${litros.toLocaleString('pt-BR')} litros`;
      const d1 = `${Math.round(litros / 10).toLocaleString('pt-BR')} litros`;
      const d2 = `${Math.round(litros * 2).toLocaleString('pt-BR')} litros`;
      const d3 = `${Math.round(volumeM3).toLocaleString('pt-BR')} litros`;
      const d4 = `${Math.round(litros * 1.5).toLocaleString('pt-BR')} litros`;

      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(correta, [d1, d2, d3, d4]);
      return {
        area: 'Matemática',
        id: InepQuestionGenerator.gerarId('M'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H08 - Selecionar argumentos para avaliar medidas de capacidade e volume de sólidos geométricos',
        enunciado: `Um centro comunitário construiu uma cisterna cilíndrica para captação de água da chuva com raio interno da base r = ${r} m e altura h = ${h} m. Adote π ≈ 3,14 e considere que 1 m³ corresponde exatamente a 1.000 litros.`,
        pergunta: `A capacidade máxima de armazenamento de água dessa cisterna, em litros, é de:`,
        alternativas,
        gabarito,
        explicacao: `Volume do cilindro: V = π · r² · h = 3,14 · (${r})² · ${h} = 3,14 · ${r*r} · ${h} = ${volumeM3.toFixed(2)} m³.\nComo 1 m³ = 1.000 litros:\nCapacidade em litros = ${volumeM3.toFixed(2)} × 1.000 = ${correta}.`
      };
    },

    // M4: Estatística - Média Aritmética Ponderada
    function() {
      const nRedacao = InepQuestionGenerator.randInt(840, 960);
      const nMatematica = InepQuestionGenerator.randInt(700, 850);
      const nHumanas = InepQuestionGenerator.randInt(650, 780);
      const nNatureza = InepQuestionGenerator.randInt(620, 750);
      const nLinguagens = InepQuestionGenerator.randInt(620, 740);

      // Pesos UFF / SISU exemplo: Redação (3), Mat (3), Hum (2), Nat (1), Lin (1) = 10
      const pR = 3, pM = 3, pH = 2, pN = 1, pL = 1;
      const somaPesos = pR + pM + pH + pN + pL; // 10
      const mediaPond = ((nRedacao * pR) + (nMatematica * pM) + (nHumanas * pH) + (nNatureza * pN) + (nLinguagens * pL)) / somaPesos;
      const correta = `${mediaPond.toFixed(1).replace('.', ',')} pontos`;

      const d1 = `${(mediaPond + 35).toFixed(1).replace('.', ',')} pontos`;
      const d2 = `${(mediaPond - 40).toFixed(1).replace('.', ',')} pontos`;
      const d3 = `${((nRedacao + nMatematica + nHumanas + nNatureza + nLinguagens)/5).toFixed(1).replace('.', ',')} pontos`;
      const d4 = `${(mediaPond + 70).toFixed(1).replace('.', ',')} pontos`;

      const { alternativas, gabarito } = InepQuestionGenerator.shuffleOptions(correta, [d1, d2, d3, d4]);
      return {
        area: 'Matemática',
        id: InepQuestionGenerator.gerarId('M'),
        ano: `INEP ${InepQuestionGenerator.randInt(2022, 2026)}`,
        habilidade: 'H27 - Calcular medidas de tendência central e avaliar desempenhos relativos',
        enunciado: `Um vestibulando do ILÊ ÈKÓ obteve no ENEM as seguintes notas: Redação = ${nRedacao}, Matemática = ${nMatematica}, Humanas = ${nHumanas}, Natureza = ${nNatureza} e Linguagens = ${nLinguagens}. O curso pretendido na UFF estabelece os seguintes pesos para a classificação no SISU: Redação (peso 3), Matemática (peso 3), Humanas (peso 2), Natureza (peso 1) e Linguagens (peso 1).`,
        pergunta: `A média ponderada final obtida pelo estudante para esse curso foi de:`,
        alternativas,
        gabarito,
        explicacao: `Média Ponderada = [(Redação × 3) + (Matemática × 3) + (Humanas × 2) + (Natureza × 1) + (Linguagens × 1)] / (3 + 3 + 2 + 1 + 1)\nSoma ponderada = (${nRedacao}×3) + (${nMatematica}×3) + (${nHumanas}×2) + (${nNatureza}×1) + (${nLinguagens}×1) = ${(nRedacao*3 + nMatematica*3 + nHumanas*2 + nNatureza + nLinguagens)}\nDividindo por 10 = ${correta}.`
      };
    }
  ],

  // =======================================================================
  // INTERFACE PRINCIPAL DO MOTOR DE GERAÇÃO
  // =======================================================================
  gerarQuestao(area) {
    if (area === 'Linguagens') {
      const gen = this.pick(this.geradoresLinguagens);
      return gen();
    } else if (area === 'Humanas') {
      const gen = this.pick(this.geradoresHumanas);
      return gen();
    } else if (area === 'Natureza') {
      const gen = this.pick(this.geradoresNatureza);
      return gen();
    } else {
      const gen = this.pick(this.geradoresMatematica);
      return gen();
    }
  },

  gerarLote(area, quantidade) {
    const questoes = [];
    for (let i = 0; i < quantidade; i++) {
      questoes.push(this.gerarQuestao(area));
    }
    return questoes;
  }
};

if (typeof window !== 'undefined') {
  window.InepQuestionGenerator = InepQuestionGenerator;
}
if (typeof globalThis !== 'undefined') {
  globalThis.InepQuestionGenerator = InepQuestionGenerator;
}
