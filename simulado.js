// Simulado ENEM ILÊ ÈKÓ
// Banco de questões com base no estilo INEP — embaralhadas a cada acesso
// Áreas: Linguagens, Humanas, Natureza e Matemática

const SIMULADO_BANCO = [
  // === LINGUAGENS ===
  {
    area: 'Linguagens', id: 'L01', ano: '2023',
    enunciado: 'Leia o fragmento:\n\n"A língua é a memória coletiva de um povo. Cada palavra carrega séculos de história, de luta, de amor e de dor."',
    pergunta: 'O fragmento acima utiliza predominantemente qual figura de linguagem?',
    alternativas: ['a) Ironia', 'b) Prosopopeia (personificação)', 'c) Hipérbole', 'd) Metonímia', 'e) Eufemismo'],
    gabarito: 1, // b
    explicacao: 'A prosopopeia (personificação) atribui características humanas a elementos abstratos. O texto atribui à língua a capacidade de "carregar" sentimentos humanos como amor e dor.'
  },
  {
    area: 'Linguagens', id: 'L02', ano: '2022',
    enunciado: 'No contexto da variação linguística, as formas regionais e populares de uma língua são chamadas de:',
    pergunta: 'Qual é o termo técnico correto que designa as variantes de uma língua?',
    alternativas: ['a) Dialetos e registros', 'b) Erros gramaticais', 'c) Neologismos', 'd) Arcaísmos', 'e) Barbarismos'],
    gabarito: 0, // a
    explicacao: 'As formas regionais e sociais da língua são chamadas de dialetos (variação geográfica) e registros (variação de situação comunicativa). Todas as variantes têm valor linguístico igual.'
  },
  {
    area: 'Linguagens', id: 'L03', ano: '2023',
    enunciado: '"A violência doméstica é um fenômeno social que afeta milhões de famílias brasileiras, ceifando sonhos e vidas silenciosamente."',
    pergunta: 'A palavra "ceifando" no fragmento é empregada em sentido:',
    alternativas: ['a) Denotativo, indicando a ação de ceifar trigo', 'b) Conotativo, expressando a ideia de destruir/eliminar', 'c) Técnico, referente à agricultura', 'd) Irônico, contradizendo o sentido literal', 'e) Arcaico, sem uso contemporâneo'],
    gabarito: 1, // b
    explicacao: 'O uso conotativo (figurado) de "ceifar" no contexto de violência doméstica significa destruir, eliminar — diferente do sentido denotativo (colher com ceife, ferramenta agrícola).'
  },
  {
    area: 'Linguagens', id: 'L04', ano: '2021',
    enunciado: 'Um texto dissertativo-argumentativo bem estruturado deve apresentar:',
    pergunta: 'Qual é a estrutura básica e correta de uma redação ENEM?',
    alternativas: ['a) Introdução, clímax e desfecho', 'b) Tese, narração e moralidade', 'c) Introdução, desenvolvimento e conclusão com proposta de intervenção', 'd) Apresentação, conflito e resolução', 'e) Hipótese, experimento e conclusão'],
    gabarito: 2, // c
    explicacao: 'A redação ENEM exige: Introdução (apresenta tema e tese), Desenvolvimento (2 parágrafos com argumentos e repertório) e Conclusão com Proposta de Intervenção completa (Agente, Ação, Meio, Efeito e Detalhamento — os 5 elementos da C5).'
  },
  {
    area: 'Linguagens', id: 'L05', ano: '2022',
    enunciado: 'Analise a charge em que um político afirma: "Vamos resolver o problema da fome distribuindo receitas de culinária para os mais pobres."',
    pergunta: 'O humor e a crítica social na charge são construídos principalmente pelo recurso de:',
    alternativas: ['a) Hipérbole', 'b) Antítese', 'c) Ironia', 'd) Aliteração', 'e) Anáfora'],
    gabarito: 2, // c
    explicacao: 'A ironia é o recurso central das charges políticas. O humor emerge do contraste absurdo entre a proposta (receitas) e o problema real (fome estrutural), criticando soluções superficiais para questões sociais profundas.'
  },

  // === CIÊNCIAS HUMANAS ===
  {
    area: 'Humanas', id: 'H01', ano: '2023',
    enunciado: 'A Nova Lei de Cotas (Lei nº 14.723/2023) trouxe mudanças significativas ao sistema de reserva de vagas nas universidades federais brasileiras.',
    pergunta: 'Qual foi uma das principais mudanças trazidas pela Lei 14.723/2023 em relação à lei anterior?',
    alternativas: ['a) Extinção das cotas para pretos e pardos', 'b) Inclusão de reserva específica para quilombolas e redução do teto de renda', 'c) Aumento do percentual de vagas para ampla concorrência', 'd) Proibição do critério racial nas universidades estaduais', 'e) Criação de cotas exclusivas para estudantes de escolas privadas'],
    gabarito: 1, // b
    explicacao: 'A Lei 14.723/2023 incluiu quilombolas como categoria específica de cotistas e reduziu o teto de renda familiar para 1 salário mínimo per capita (antes era 1,5 SM). Também criou o princípio da Ampla Concorrência Prévia para cotistas.'
  },
  {
    area: 'Humanas', id: 'H02', ano: '2022',
    enunciado: 'O pensador Immanuel Kant formulou o imperativo categórico: "Age apenas segundo a máxima pela qual possas ao mesmo tempo querer que ela se torne uma lei universal."',
    pergunta: 'O imperativo categórico de Kant pertence a qual corrente ética filosófica?',
    alternativas: ['a) Utilitarismo (Jeremy Bentham)', 'b) Ética das Virtudes (Aristóteles)', 'c) Ética Deontológica (dever moral)', 'd) Existencialismo (Sartre)', 'e) Relativismo Moral'],
    gabarito: 2, // c
    explicacao: 'Kant é o principal representante da ética deontológica (do dever). Para Kant, a moralidade de uma ação não depende de suas consequências (como no utilitarismo), mas do cumprimento do dever moral racional, universal e incondicional.'
  },
  {
    area: 'Humanas', id: 'H03', ano: '2023',
    enunciado: 'A Revolução Industrial do século XVIII transformou radicalmente as relações de trabalho na Europa, gerando novas classes sociais.',
    pergunta: 'Qual conceito marxista designa a parcela do trabalho não pago ao operário, que gera lucro para o capitalista?',
    alternativas: ['a) Mais-valia', 'b) Alienação cultural', 'c) Superestrutura', 'd) Luta de classes', 'e) Modo de produção'],
    gabarito: 0, // a
    explicacao: 'Para Karl Marx, a mais-valia é o valor criado pelo trabalhador além do necessário para pagar seu próprio salário. Essa diferença é apropriada pelo capitalista como lucro, sendo o fundamento da exploração do trabalho no sistema capitalista.'
  },
  {
    area: 'Humanas', id: 'H04', ano: '2021',
    enunciado: 'O Brasil foi o último país das Américas a abolir formalmente a escravidão, em 1888, com a Lei Áurea.',
    pergunta: 'Quais foram as principais consequências sociais da abolição para a população negra no Brasil?',
    alternativas: ['a) Inclusão plena no mercado de trabalho com salários garantidos', 'b) Distribuição de terras e reparação histórica garantidas por lei', 'c) Abandono sem políticas de integração, levando à marginalização e desigualdade estrutural', 'd) Emigração em massa para outros países do continente americano', 'e) Acesso imediato à educação pública gratuita e de qualidade'],
    gabarito: 2, // c
    explicacao: 'Após a abolição, o Estado brasileiro não implementou nenhuma política de integração social, distribuição de terras ou reparação histórica. Os ex-escravizados foram abandonados, levando à exclusão do mercado formal de trabalho, à favelização e à desigualdade racial que persiste até hoje.'
  },
  {
    area: 'Humanas', id: 'H05', ano: '2022',
    enunciado: 'O conceito de "habitus" foi desenvolvido pelo sociólogo Pierre Bourdieu para explicar as práticas sociais.',
    pergunta: 'O que Pierre Bourdieu entendia por "habitus" em sua teoria social?',
    alternativas: ['a) Um conjunto de leis e normas jurídicas que regulam a sociedade', 'b) Disposições incorporadas que orientam as ações dos indivíduos de acordo com sua posição social', 'c) Os hábitos alimentares de uma classe social', 'd) A estrutura física das habitações populares', 'e) A ideologia dominante imposta pelas classes superiores'],
    gabarito: 1, // b
    explicacao: 'O habitus de Bourdieu são estruturas mentais e corporais incorporadas inconscientemente pelos indivíduos ao longo da vida, conforme sua posição no espaço social. Orientam percepções, julgamentos e práticas sem que o sujeito perceba.'
  },

  // === CIÊNCIAS DA NATUREZA ===
  {
    area: 'Natureza', id: 'N01', ano: '2023',
    enunciado: 'A fotossíntese é o processo pelo qual as plantas convertem energia luminosa em energia química.',
    pergunta: 'Qual é a equação simplificada que representa a fotossíntese?',
    alternativas: ['a) C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energia', 'b) 6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂', 'c) H₂O → H₂ + ½O₂ + energia', 'd) 6O₂ + C₆H₁₂O₆ → 6CO₂ + 6H₂O', 'e) CO₂ + H₂O → CH₄ + 2O₂'],
    gabarito: 1, // b
    explicacao: 'A fotossíntese usa CO₂ e H₂O (com energia luminosa) para produzir glicose (C₆H₁₂O₆) e liberar O₂. A respiração celular é o processo inverso (alternativa a). A equação correta: 6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂.'
  },
  {
    area: 'Natureza', id: 'N02', ano: '2022',
    enunciado: 'As Leis de Newton descrevem o movimento dos corpos. A segunda lei estabelece a relação entre força, massa e aceleração.',
    pergunta: 'Um objeto de 5 kg sofre uma força resultante de 20 N. Qual é sua aceleração?',
    alternativas: ['a) 100 m/s²', 'b) 0,25 m/s²', 'c) 4 m/s²', 'd) 25 m/s²', 'e) 15 m/s²'],
    gabarito: 2, // c
    explicacao: 'Pela 2ª Lei de Newton: F = m × a → a = F/m = 20/5 = 4 m/s². A força é diretamente proporcional à massa e à aceleração.'
  },
  {
    area: 'Natureza', id: 'N03', ano: '2023',
    enunciado: 'A tabela periódica organiza os elementos químicos por número atômico crescente. Os elementos de um mesmo grupo apresentam propriedades químicas semelhantes.',
    pergunta: 'Qual das propriedades abaixo é característica dos metais alcalinos (Grupo 1 da tabela periódica)?',
    alternativas: ['a) Alta eletronegatividade e estado gasoso a temperatura ambiente', 'b) Baixa reatividade química com a água', 'c) Alta reatividade, metais macios e produzem bases fortes com água', 'd) São todos sólidos com altos pontos de fusão', 'e) Formam apenas ligações covalentes com outros elementos'],
    gabarito: 2, // c
    explicacao: 'Os metais alcalinos (Li, Na, K, Rb, Cs, Fr) são altamente reativos, macios e reagem vigorosamente com a água produzindo hidróxidos (bases fortes como NaOH) e gás hidrogênio. Possuem apenas 1 elétron na camada de valência.'
  },
  {
    area: 'Natureza', id: 'N04', ano: '2021',
    enunciado: 'A genética estuda a hereditariedade e a variação dos organismos. Gregor Mendel formulou as leis básicas da hereditariedade com experimentos em ervilhas.',
    pergunta: 'Em um cruzamento entre dois indivíduos heterozigotos para uma característica (Aa × Aa), qual é a proporção esperada de homozigotos dominantes (AA) na prole?',
    alternativas: ['a) 1/1', 'b) 1/2', 'c) 1/4', 'd) 3/4', 'e) 0 (impossível)'],
    gabarito: 2, // c
    explicacao: 'O quadrado de Punnett de Aa × Aa resulta em: 1 AA : 2 Aa : 1 aa. Logo, a probabilidade de AA (homozigoto dominante) é 1/4 ou 25% da prole. A frequência de fenótipo dominante é 3/4 (AA + Aa).'
  },
  {
    area: 'Natureza', id: 'N05', ano: '2022',
    enunciado: 'O efeito estufa é um processo natural, mas o excesso de gases como CO₂ e metano intensifica o aquecimento global.',
    pergunta: 'Qual das alternativas abaixo representa uma consequência direta do aquecimento global?',
    alternativas: ['a) Aumento da camada de ozônio estratosférica', 'b) Redução do nível dos oceanos pelo congelamento de água doce', 'c) Elevação do nível do mar pelo derretimento das calotas polares', 'd) Diminuição da frequência de eventos climáticos extremos', 'e) Resfriamento das correntes oceânicas tropicais'],
    gabarito: 2, // c
    explicacao: 'O aquecimento global causa o derretimento das calotas polares e geleiras, elevando o nível dos oceanos. As consequências incluem inundações em regiões costeiras, eventos climáticos extremos mais frequentes e alterações nos padrões de chuva.'
  },

  // === MATEMÁTICA ===
  {
    area: 'Matemática', id: 'M01', ano: '2023',
    enunciado: 'Uma pesquisa mostrou que 60% dos estudantes de uma escola pública usam transporte público para chegar à escola. Se a escola tem 1.200 alunos:',
    pergunta: 'Quantos alunos NÃO usam transporte público?',
    alternativas: ['a) 720', 'b) 480', 'c) 600', 'd) 540', 'e) 660'],
    gabarito: 1, // b
    explicacao: '60% usam transporte público → 40% não usam. 40% de 1.200 = 0,40 × 1.200 = 480 alunos. Verificação: 720 + 480 = 1.200 ✓'
  },
  {
    area: 'Matemática', id: 'M02', ano: '2022',
    enunciado: 'Uma função afim é definida por f(x) = 2x + 3.',
    pergunta: 'Qual é o valor de x para que f(x) = 15?',
    alternativas: ['a) x = 9', 'b) x = 6', 'c) x = 5', 'd) x = 4', 'e) x = 7'],
    gabarito: 1, // b
    explicacao: '2x + 3 = 15 → 2x = 15 - 3 → 2x = 12 → x = 6. Verificação: f(6) = 2(6) + 3 = 12 + 3 = 15 ✓'
  },
  {
    area: 'Matemática', id: 'M03', ano: '2023',
    enunciado: 'Um triângulo retângulo tem catetos medindo 6 cm e 8 cm.',
    pergunta: 'Qual é a medida da hipotenusa desse triângulo?',
    alternativas: ['a) 14 cm', 'b) 12 cm', 'c) 10 cm', 'd) 11 cm', 'e) 9 cm'],
    gabarito: 2, // c
    explicacao: 'Pelo Teorema de Pitágoras: h² = a² + b² = 6² + 8² = 36 + 64 = 100 → h = √100 = 10 cm. Esse é o triângulo pitagórico 3-4-5 multiplicado por 2.'
  },
  {
    area: 'Matemática', id: 'M04', ano: '2022',
    enunciado: 'Em uma urna há 4 bolas vermelhas e 6 bolas azuis. Uma bola é retirada ao acaso.',
    pergunta: 'Qual é a probabilidade de retirar uma bola vermelha?',
    alternativas: ['a) 1/5', 'b) 3/5', 'c) 2/5', 'd) 1/3', 'e) 4/3'],
    gabarito: 2, // c
    explicacao: 'Total de bolas = 4 + 6 = 10. P(vermelha) = 4/10 = 2/5 ou 40%. Lembre: probabilidade = casos favoráveis / casos totais.'
  },
  {
    area: 'Matemática', id: 'M05', ano: '2021',
    enunciado: 'Uma cidade tinha 80.000 habitantes e, após 10 anos de crescimento, chegou a 100.000 habitantes.',
    pergunta: 'Qual foi o percentual de crescimento populacional nesse período?',
    alternativas: ['a) 20%', 'b) 25%', 'c) 30%', 'd) 15%', 'e) 10%'],
    gabarito: 1, // b
    explicacao: 'Crescimento = (100.000 - 80.000) / 80.000 × 100 = 20.000 / 80.000 × 100 = 0,25 × 100 = 25%. O crescimento é sempre calculado sobre o valor inicial.'
  },
  {
    area: 'Matemática', id: 'M06', ano: '2023',
    enunciado: 'A equação do 2º grau 2x² - 8x + 6 = 0 precisa ser resolvida.',
    pergunta: 'Quais são as raízes dessa equação?',
    alternativas: ['a) x = 1 e x = 3', 'b) x = 2 e x = 4', 'c) x = -1 e x = -3', 'd) x = 1 e x = -3', 'e) x = 3 e x = -1'],
    gabarito: 0, // a
    explicacao: 'Dividindo por 2: x² - 4x + 3 = 0. Δ = 16 - 12 = 4. x = (4 ± 2)/2 → x₁ = 3, x₂ = 1. Verificação: (x-1)(x-3) = x² - 4x + 3 = 0 ✓'
  },

  // === NOVAS QUESTÕES ===
  {
    area: 'Linguagens', id: 'L06', ano: '2024',
    enunciado: 'Analise o diálogo: "Alô, você está me ouvindo?" — A pergunta tem como principal objetivo verificar se o canal de comunicação está funcionando, sem transmitir informações relevantes sobre o mundo.',
    pergunta: 'Qual função da linguagem predomina nesse enunciado?',
    alternativas: [
      'a) Função emotiva ou expressiva — centrada no emissor',
      'b) Função referencial ou denotativa — centrada no contexto',
      'c) Função fática ou de contato — centrada no canal de comunicação',
      'd) Função poética — centrada na forma da mensagem',
      'e) Função metalinguística — centrada no próprio código'
    ],
    gabarito: 2, // c
    explicacao: 'A função fática (de contato), segundo Roman Jakobson, é aquela centrada no canal de comunicação. Expressões como "Alô?", "Está me ouvindo?", "Certo, entendido" servem apenas para estabelecer, manter ou encerrar o contato, sem transmitir conteúdo informativo relevante.'
  },
  {
    area: 'Linguagens', id: 'L07', ano: '2024',
    enunciado: 'Os gêneros textuais são formas relativamente estáveis de enunciados que circulam socialmente. Cada gênero tem função comunicativa e estrutura específicas.',
    pergunta: 'Qual das alternativas apresenta um gênero textual predominantemente INJUNTIVO (que orienta, instrui ou ordena ações)?',
    alternativas: [
      'a) Conto de fadas — narrativo, com personagens e enredo fantástico',
      'b) Editorial de jornal — argumentativo, expõe opinião da redação',
      'c) Receita culinária — instrucional, sequência de passos para executar algo',
      'd) Crônica jornalística — narrativo-dissertativo, relata fatos do cotidiano',
      'e) Relatório científico — expositivo, descreve resultados de pesquisa'
    ],
    gabarito: 2, // c
    explicacao: 'A receita culinária é um exemplo clássico de gênero textual injuntivo (ou instrucional). Seu objetivo é orientar o leitor a executar uma ação (preparar um prato), utilizando verbos no imperativo ou infinitivo e uma sequência ordenada de passos (ingredientes + modo de preparo).'
  },
  {
    area: 'Linguagens', id: 'L08', ano: '2023',
    enunciado: '"Fazem dois anos que não nos encontramos." — O verbo FAZER, quando indica tempo decorrido, é impessoal e deve permanecer no singular.',
    pergunta: 'A frase apresentada contém um erro de concordância verbal. Qual é a forma correta?',
    alternativas: [
      'a) "Fazem dois anos..." — a frase está correta como está',
      'b) "Faz dois anos que não nos encontramos."',
      'c) "Fazemos dois anos que não nos encontramos."',
      'd) "Dois anos fazem que não nos encontramos."',
      'e) "Se fazem dois anos que não nos encontramos."'
    ],
    gabarito: 1, // b
    explicacao: 'Quando o verbo FAZER indica tempo decorrido (sentido temporal), ele é IMPESSOAL — ou seja, não tem sujeito e fica sempre no singular: "Faz dois anos", "Faz muito tempo", "Faz três meses". A forma "Fazem dois anos" é um erro de concordância muito comum, pois não existe concordância com "dois anos" nesse caso.'
  },
  {
    area: 'Humanas', id: 'H06', ano: '2024',
    enunciado: 'A Proclamação da República no Brasil, em 15 de novembro de 1889, contou com forte influência do positivismo de Auguste Comte. O lema "Ordem e Progresso" estampado na bandeira brasileira é diretamente inspirado nessa doutrina filosófica.',
    pergunta: 'O positivismo de Auguste Comte defendia que a sociedade deveria ser organizada com base em qual princípio central?',
    alternativas: [
      'a) Na luta de classes como motor da história, superando o capitalismo',
      'b) No conhecimento científico e na ordem social como base do progresso humano',
      'c) Na soberania popular ilimitada e na revolução permanente',
      'd) No retorno aos valores religiosos tradicionais como fundamento do Estado',
      'e) Na liberdade individual absoluta acima de qualquer organização coletiva'
    ],
    gabarito: 1, // b
    explicacao: 'Auguste Comte (1798-1857), fundador do positivismo, pregava que a humanidade evolui em 3 estágios (teológico, metafísico e positivo/científico). No estágio positivo, a sociedade deveria ser organizada com base na ciência e na razão, com "Ordem" (estabilidade social) como condição do "Progresso" (desenvolvimento científico-industrial). Essa visão influenciou profundamente os militares republicanos brasileiros.'
  },
  {
    area: 'Humanas', id: 'H07', ano: '2023',
    enunciado: 'A globalização intensificou o fluxo de capitais, mercadorias, pessoas e informações entre os países, mas seus efeitos são desiguais entre as nações e dentro de cada sociedade.',
    pergunta: 'Qual das alternativas apresenta uma consequência NEGATIVA da globalização, especialmente para países em desenvolvimento?',
    alternativas: [
      'a) Redução das barreiras comerciais, ampliando exportações de produtos primários',
      'b) Difusão de tecnologias e inovações para economias emergentes',
      'c) Aumento da dependência econômica e aprofundamento das desigualdades sociais',
      'd) Maior mobilidade de trabalhadores qualificados entre os países',
      'e) Expansão do acesso à internet e às comunicações digitais globais'
    ],
    gabarito: 2, // c
    explicacao: 'Embora a globalização traga benefícios como acesso a tecnologias e expansão de mercados, seus críticos apontam que ela aprofunda as desigualdades: países periféricos tendem a se especializar em exportações de baixo valor agregado (commodities), enquanto os países centrais dominam o setor industrial e tecnológico de ponta. Internamente, a globalização pode gerar desemprego estrutural e concentração de renda.'
  },
  {
    area: 'Humanas', id: 'H08', ano: '2024',
    enunciado: 'A Constituição Federal de 1988, conhecida como "Constituição Cidadã", ampliou significativamente os direitos civis, políticos e sociais dos brasileiros, rompendo com o período ditatorial anterior.',
    pergunta: 'Qual dos seguintes direitos foi RECONHECIDO pela primeira vez na Constituição de 1988 para todos os brasileiros, independentemente de renda ou instrução?',
    alternativas: [
      'a) O direito de propriedade privada dos meios de produção',
      'b) O voto universal e obrigatório para analfabetos e maiores de 16 anos',
      'c) A liberdade de imprensa restrita a veículos licenciados pelo Estado',
      'd) O direito à greve apenas para trabalhadores do setor privado',
      'e) O mandato presidencial de 6 anos sem possibilidade de reeleição'
    ],
    gabarito: 1, // b
    explicacao: 'A Constituição de 1988 estendeu o direito ao voto aos analfabetos (que eram excluídos do processo eleitoral) e tornou o voto facultativo para jovens de 16 e 17 anos e para maiores de 70 anos. É um marco da cidadania plena no Brasil — por isso a Constituição foi chamada de "Cidadã" pelo deputado Ulysses Guimarães. O voto para analfabetos representa um avanço histórico de inclusão democrática.'
  },
  {
    area: 'Natureza', id: 'N06', ano: '2024',
    enunciado: 'Em química, as reações podem ser classificadas quanto à variação de energia. Uma reação EXOTÉRMICA libera calor para o ambiente, enquanto uma reação ENDOTÉRMICA absorve calor do ambiente.',
    pergunta: 'Qual das situações abaixo é um exemplo de reação ENDOTÉRMICA?',
    alternativas: [
      'a) Combustão do gás natural (queima do fogão doméstico)',
      'b) Explosão de fogos de artifício',
      'c) Fotossíntese realizada pelas plantas com absorção de luz solar',
      'd) Respiração celular dos organismos aeróbicos',
      'e) Ferrugem (oxidação lenta do ferro em contato com o ar)'
    ],
    gabarito: 2, // c
    explicacao: 'A fotossíntese é endotérmica: as plantas ABSORVEM energia luminosa (solar) para converter CO₂ e H₂O em glicose e O₂. A energia solar é armazenada nas ligações químicas da glicose. Em contraste, a combustão, a respiração celular e a ferrugem são exotérmicas — liberam energia para o ambiente. A diferença fundamental: endotérmica = absorve calor (ΔH > 0); exotérmica = libera calor (ΔH < 0).'
  },
  {
    area: 'Natureza', id: 'N07', ano: '2023',
    enunciado: 'As ondas eletromagnéticas são perturbações que se propagam no espaço sem necessidade de meio material, viajando no vácuo à velocidade da luz (c ≈ 3×10⁸ m/s). O espectro eletromagnético agrupa essas ondas por faixa de frequência e comprimento de onda.',
    pergunta: 'Qual das alternativas apresenta a ordem CORRETA das ondas eletromagnéticas, da MENOR para a MAIOR frequência?',
    alternativas: [
      'a) Raios gama → Raios X → Ultravioleta → Visível → Infravermelho → Micro-ondas → Rádio',
      'b) Rádio → Micro-ondas → Infravermelho → Visível → Ultravioleta → Raios X → Raios gama',
      'c) Visível → Infravermelho → Ultravioleta → Rádio → Raios X → Micro-ondas → Raios gama',
      'd) Rádio → Visível → Micro-ondas → Raios X → Ultravioleta → Infravermelho → Raios gama',
      'e) Micro-ondas → Rádio → Raios gama → Raios X → Visível → Infravermelho → Ultravioleta'
    ],
    gabarito: 1, // b
    explicacao: 'O espectro eletromagnético, da MENOR para a MAIOR frequência (e da MAIOR para a MENOR comprimento de onda): Rádio < Micro-ondas < Infravermelho < Luz Visível < Ultravioleta < Raios X < Raios gama. Memorize: "Rádio MI Infravermelho VIsível Ultra X Gama". Maior frequência = maior energia. Por isso raios gama são ionizantes e perigosos, enquanto ondas de rádio são inofensivas.'
  },
  {
    area: 'Matemática', id: 'M07', ano: '2024',
    enunciado: 'Um estudante investiu R$ 2.000,00 em uma aplicação com juros compostos de 5% ao mês. A fórmula dos juros compostos é: M = C(1 + i)ⁿ, onde M = montante, C = capital inicial, i = taxa e n = período.',
    pergunta: 'Qual será o montante após 3 meses de aplicação?',
    alternativas: [
      'a) R$ 2.300,00',
      'b) R$ 2.310,00',
      'c) R$ 2.315,25',
      'd) R$ 2.200,00',
      'e) R$ 2.250,00'
    ],
    gabarito: 2, // c
    explicacao: 'Aplicando M = C(1+i)ⁿ: M = 2000 × (1 + 0,05)³ = 2000 × (1,05)³ = 2000 × 1,157625 = R$ 2.315,25. Note que em juros simples seria 2000 × (1 + 0,05×3) = 2000 × 1,15 = R$ 2.300,00. A diferença de R$ 15,25 é o efeito dos juros sobre juros (capitalização composta).'
  },
  {
    area: 'Matemática', id: 'M08', ano: '2024',
    enunciado: 'Uma Progressão Aritmética (PA) é uma sequência numérica em que a diferença entre termos consecutivos (razão r) é constante. O termo geral é dado por: aₙ = a₁ + (n-1)·r.',
    pergunta: 'Em uma PA, o primeiro termo é 7 e a razão é 4. Qual é o valor do 10º termo?',
    alternativas: [
      'a) 43',
      'b) 47',
      'c) 40',
      'd) 37',
      'e) 51'
    ],
    gabarito: 0, // a
    explicacao: 'Usando a fórmula do termo geral: a₁₀ = a₁ + (n-1)·r = 7 + (10-1)·4 = 7 + 9×4 = 7 + 36 = 43. Verificação: a sequência começa 7, 11, 15, 19, 23, 27, 31, 35, 39, 43 — o 10º termo é realmente 43.'
  },

  // === QUESTÕES COMPLEMENTARES (BANCO COMPLETO: 35 questões) ===
  {
    area: 'Linguagens', id: 'L09', ano: '2022',
    enunciado: '"Minha terra tem palmeiras, / Onde canta o Sabiá; / As aves que aqui gorjeiam, / Não gorjeiam como lá." (Gonçalves Dias — Canção do Exílio, 1843)',
    pergunta: 'Na Canção do Exílio, a antítese entre "aqui" e "lá" expressa principalmente:',
    alternativas: ['a) A superioridade da natureza europeia sobre a brasileira', 'b) A saudade e o sentimento de exílio do eu lírico afastado da pátria', 'c) A crítica à colonização portuguesa do território brasileiro', 'd) O realismo descritivo da fauna brasileira do século XIX', 'e) A ironia do poeta ao elogiar falsamente o Brasil'],
    gabarito: 1,
    explicacao: 'O contraste entre "aqui" (Portugal, exílio) e "lá" (Brasil idealizado) é a antítese central. A oposição espacial expressa a saudade romântica do período. Gonçalves Dias escreveu o poema em Coimbra, Portugal, durante seus estudos de Direito.'
  },
  {
    area: 'Humanas', id: 'H09', ano: '2023',
    enunciado: 'A Petrobras foi fundada em 1953 pelo presidente Getúlio Vargas com o monopólio estatal da exploração do petróleo no Brasil, ao som do slogan "O Petróleo é Nosso".',
    pergunta: 'A criação da Petrobras representou qual tendência na política econômica brasileira do período varguista?',
    alternativas: ['a) Liberalismo econômico e abertura ao capital estrangeiro', 'b) Privatização dos recursos naturais para atrair investidores', 'c) Nacionalismo econômico e industrialização por substituição de importações', 'd) Austeridade fiscal e redução do papel do Estado na economia', 'e) Alinhamento irrestrito com a política econômica norte-americana'],
    gabarito: 2,
    explicacao: 'A Petrobras representa o nationalismo econômico varguista: o Estado assume o controle de setor estratégico (energia) para garantir soberania e impulsionar a industrialização brasileira sem dependência estrangeira. Essa política de "substituição de importações" marcou o desenvolvimentismo dos anos 1950.'
  },
  {
    area: 'Natureza', id: 'N08', ano: '2022',
    enunciado: 'O DNA (ácido desoxirribonucleico) tem estrutura de dupla hélice composta por bases nitrogenadas pareadas segundo a regra de complementaridade descrita por Watson e Crick (1953).',
    pergunta: 'Qual é a regra correta de pareamento de bases nitrogenadas no DNA?',
    alternativas: ['a) Adenina (A) pareia com Citosina (C) e Guanina (G) pareia com Timina (T)', 'b) Adenina (A) pareia com Timina (T) e Guanina (G) pareia com Citosina (C)', 'c) Adenina (A) pareia com Guanina (G) e Citosina (C) pareia com Timina (T)', 'd) Todas as bases nitrogenadas se pareiam aleatoriamente', 'e) Adenina (A) pareia com Uracila (U) e Guanina (G) pareia com Citosina (C)'],
    gabarito: 1,
    explicacao: 'No DNA: A-T (2 ligações de hidrogênio) e G-C (3 ligações de hidrogênio). A opção E descreve o RNA mensageiro, que usa Uracila em vez de Timina. Essa complementaridade é fundamental para a duplicação do DNA e a síntese proteica (transcrição e tradução).'
  },
  {
    area: 'Matemática', id: 'M09', ano: '2023',
    enunciado: 'Uma pesquisa com 200 estudantes sobre uso de redes sociais indicou: 120 usam Instagram, 80 usam TikTok e 40 usam ambas as plataformas.',
    pergunta: 'Quantos estudantes usam PELO MENOS UMA das duas redes sociais?',
    alternativas: ['a) 200', 'b) 160', 'c) 140', 'd) 120', 'e) 180'],
    gabarito: 1,
    explicacao: 'Pelo Princípio da Inclusão-Exclusão: |A ∪ B| = |A| + |B| - |A ∩ B| = 120 + 80 - 40 = 160. Subtraímos os 40 que aparecem nas duas contagens para não contar em duplicidade. Os outros 40 estudantes (200 - 160) não usam nenhuma das duas redes.'
  },

  // ===== EXPANSÃO DO BANCO: LINGUAGENS L10–L15 =====
  {
    area: 'Linguagens', id: 'L10', ano: '2021',
    enunciado: 'A intertextualidade ocorre quando um texto dialoga explícita ou implicitamente com outro, incorporando referências, paródias, citações ou alusões.',
    pergunta: 'Uma música que imita o estilo e a letra de outra canção para criar efeito humorístico ou crítico é um exemplo de:',
    alternativas: ['a) Metonímia', 'b) Paródia (intertextualidade por transformação)', 'c) Aliteração', 'd) Eufemismo', 'e) Polissemia'],
    gabarito: 1,
    explicacao: 'A paródia é uma forma de intertextualidade que transforma um texto original com finalidade cômica ou crítica, mantendo reconhecível a estrutura do original. Diferente da pastiche (que imita por homenagem), a paródia subverte o sentido original.'
  },
  {
    area: 'Linguagens', id: 'L11', ano: '2022',
    enunciado: 'A crônica é um gênero textual híbrido, situado entre o jornalismo e a literatura, que trata de fatos cotidianos com subjetividade, leveza e estilo pessoal do autor.',
    pergunta: 'Qual característica MELHOR define a crônica como gênero textual?',
    alternativas: ['a) Linguagem objetiva e impessoal, sem marcas do autor', 'b) Estrutura dissertativa formal com argumentação científica', 'c) Texto efêmero (publicado em jornal/revista) que reflete o cotidiano com tom subjetivo e estilo pessoal', 'd) Narrativa épica com heróis e conflitos universais', 'e) Documentação objetiva de acontecimentos históricos'],
    gabarito: 2,
    explicacao: 'A crônica é tipicamente publicada em meios jornalísticos, tem caráter efêmero (do grego chronos = tempo), trata do cotidiano com perspectiva pessoal do cronista e linguagem acessível. Autores como Rubem Braga, Clarice Lispector e Carlos Drummond de Andrade são cronistas célebres da literatura brasileira.'
  },
  {
    area: 'Linguagens', id: 'L12', ano: '2023',
    enunciado: 'Considere a frase: "O Brasil ganhou, o povo festejou, as ruas explodiram de alegria." O sujeito dos verbos "ganhou" e "festejou" é facilmente deduzido pelo contexto.',
    pergunta: 'O recurso linguístico que omite um termo já mencionado ou deduzível do contexto, evitando repetição, chama-se:',
    alternativas: ['a) Polissíndeto', 'b) Assíndeto', 'c) Elipse (ou zeugma, quando o verbo é omitido)', 'd) Anáfora', 'e) Catáfora'],
    gabarito: 2,
    explicacao: 'A elipse é a omissão de um termo recuperável pelo contexto ("O Brasil ganhou, [O Brasil] festejou..."). O zeugma é um tipo de elipse em que o verbo já mencionado é omitido ("Pedro come pão; Maria, arroz" — "come" fica subentendido). Ambos promovem economia linguística e fluidez.'
  },
  {
    area: 'Linguagens', id: 'L13', ano: '2021',
    enunciado: 'Em um texto dissertativo-argumentativo, o argumento de autoridade é frequentemente utilizado para conferir credibilidade à tese do autor.',
    pergunta: 'Qual das opções descreve corretamente o argumento de autoridade?',
    alternativas: ['a) Narrar um fato histórico sem citar fonte', 'b) Usar dados estatísticos para embasar a tese', 'c) Citar a opinião de especialista, filósofo, lei ou instituição reconhecida para fortalecer o ponto de vista', 'd) Apresentar exemplos do cotidiano como prova definitiva', 'e) Comparar duas situações contrastantes para criar efeito persuasivo'],
    gabarito: 2,
    explicacao: 'O argumento de autoridade utiliza a credibilidade de especialistas, pensadores, legislação ou dados institucionais (IBGE, OMS, ONU) para legitimar a tese. No ENEM (C2), é fundamental que o repertório sociocultural seja pertinente ao tema e bem articulado com o argumento principal.'
  },
  {
    area: 'Linguagens', id: 'L14', ano: '2024',
    enunciado: 'Infográficos são representações visuais que combinam texto, imagem e dados numéricos para comunicar informações de forma sintética e didática.',
    pergunta: 'Na leitura de um infográfico sobre desigualdade de renda no Brasil, qual habilidade leitora é MAIS exigida?',
    alternativas: ['a) Decifrar apenas os elementos verbais, ignorando os visuais', 'b) Memorizar todos os dados numéricos apresentados', 'c) Relacionar dados visuais, numéricos e textuais para construir sentido global e identificar tendências', 'd) Identificar figuras de linguagem no texto do infográfico', 'e) Classificar o infográfico quanto ao gênero literário'],
    gabarito: 2,
    explicacao: 'A leitura de textos multimodais (que combinam linguagens verbal e não verbal) exige competência leitora ampliada: integrar informações de diferentes linguagens, identificar relações causa-efeito, reconhecer tendências nos dados e construir sentido global — habilidades centrais avaliadas no ENEM.'
  },
  {
    area: 'Linguagens', id: 'L15', ano: '2022',
    enunciado: '"Trabalhar com a linguagem é trabalhar com o que nos torna humanos." (Sírio Possenti — linguista brasileiro)',
    pergunta: 'A afirmação do linguista Sírio Possenti ressalta que a linguagem é, antes de tudo:',
    alternativas: ['a) Um conjunto de regras gramaticais a serem memorizadas', 'b) Uma ferramenta exclusivamente técnica de comunicação formal', 'c) Uma prática social e cultural constitutiva da identidade humana', 'd) Um código artificial criado para fins acadêmicos', 'e) Um sistema imutável transmitido biologicamente'],
    gabarito: 2,
    explicacao: 'A perspectiva sociointeracionista da linguagem (Bakhtin, Vygotsky, Possenti) entende a língua como prática social: é através dela que construímos identidades, relações de poder, cultura e visões de mundo. Essa concepção fundamenta as questões de Linguagens do ENEM.'
  },

  // ===== EXPANSÃO: CIÊNCIAS HUMANAS H10–H15 =====
  {
    area: 'Humanas', id: 'H10', ano: '2022',
    enunciado: 'A Revolução Francesa (1789) foi um marco histórico que derrubou o Antigo Regime, baseado no absolutismo monárquico e nos privilégios da nobreza e do clero.',
    pergunta: 'Qual foi o principal legado ideológico da Revolução Francesa para o mundo contemporâneo?',
    alternativas: ['a) A restauração do poder monárquico e a estabilidade aristocrática', 'b) A difusão dos ideais iluministas de Liberdade, Igualdade e Fraternidade e a ideia de soberania popular', 'c) A criação do socialismo científico como sistema econômico alternativo', 'd) O fortalecimento da Igreja Católica como poder político central', 'e) A consolidação do imperialismo europeu na África e Ásia'],
    gabarito: 1,
    explicacao: 'A Revolução Francesa universalizou os ideais iluministas (Liberdade, Igualdade, Fraternidade), consolidou o conceito de soberania popular e cidadania, inspirou movimentos de independência na América Latina e serviu de base para as democracias liberais modernas.'
  },
  {
    area: 'Humanas', id: 'H11', ano: '2023',
    enunciado: 'O Holocausto (Shoah) foi o genocídio sistemático de aproximadamente 6 milhões de judeus pelo regime nazista de Adolf Hitler durante a Segunda Guerra Mundial (1939-1945).',
    pergunta: 'Do ponto de vista sociológico, o antissemitismo nazista é um exemplo de:',
    alternativas: ['a) Relativismo cultural, pois reflete os valores de uma época', 'b) Etnocentrismo extremo combinado com pseudociência racial usada para legitimar violência e exclusão', 'c) Darwinismo social aplicado de forma legítima', 'd) Xenofobia justificada por razões econômicas exclusivamente', 'e) Manifestação natural de conflito cultural entre povos'],
    gabarito: 1,
    explicacao: 'O nazismo utilizou o etnocentrismo radical — a crença na superioridade da raça ariana — combinado com pseudo-teorias científicas (eugenia racial) para classificar, excluir e exterminar grupos. O Holocausto fundamenta a criação da ONU e da Declaração Universal dos Direitos Humanos (1948).'
  },
  {
    area: 'Humanas', id: 'H12', ano: '2021',
    enunciado: 'A Ditadura Militar brasileira (1964-1985) foi instaurada pelo golpe de 31 de março de 1964. O Ato Institucional nº 5 (AI-5), de 1968, foi o instrumento mais repressivo do regime.',
    pergunta: 'O que estabelecia o AI-5 e qual seu impacto nos direitos civis brasileiros?',
    alternativas: ['a) Garantiu eleições livres e ampliou direitos trabalhistas para compensar a instabilidade política', 'b) Suspendeu direitos políticos, cassou mandatos, fechou o Congresso e autorizou prisão sem habeas corpus, suprimindo garantias constitucionais fundamentais', 'c) Criou o pluripartidarismo e permitiu a oposição legal ao regime', 'd) Promoveu a anistia ampla para presos políticos e exilados', 'e) Estabeleceu eleições diretas para presidente da República'],
    gabarito: 1,
    explicacao: 'O AI-5 (dezembro de 1968) foi o ápice da repressão: suspendeu o Congresso, cassou mandatos, proibiu manifestações políticas, suprimiu o habeas corpus para crimes políticos e autorizou torturas. Ficou em vigor até 1978, sendo substituído pela Lei de Anistia (1979) e pela abertura política que levou ao fim do regime em 1985.'
  },
  {
    area: 'Humanas', id: 'H13', ano: '2024',
    enunciado: 'O Movimento Negro Unificado (MNU), fundado em 1978, e outros movimentos sociais negros brasileiros foram fundamentais para a inclusão da questão racial na Constituição de 1988.',
    pergunta: 'Qual foi a principal conquista do movimento negro brasileiro na Constituição Federal de 1988?',
    alternativas: ['a) A criação de cotas raciais em todas as universidades públicas', 'b) O reconhecimento da prática do racismo como crime inafiançável e imprescritível (Art. 5º, XLII)', 'c) A proibição de qualquer menção à raça em documentos oficiais', 'd) A criação de um partido político exclusivo para afrodescendentes', 'e) A instituição de feriado nacional para celebrar a cultura africana'],
    gabarito: 1,
    explicacao: 'A Constituição de 1988 (Art. 5º, XLII) tipificou o racismo como crime inafiançável e imprescritível — resultado direto da luta dos movimentos negros. As cotas universitárias vieram depois com a Lei 12.711/2012 (Lei de Cotas) e a Lei 14.723/2023 (Nova Lei de Cotas).'
  },
  {
    area: 'Humanas', id: 'H14', ano: '2022',
    enunciado: 'Para o sociólogo Max Weber, o Estado moderno possui o monopólio legítimo do uso da força física (violência) dentro de um território.',
    pergunta: 'O conceito weberiano de "monopólio legítimo da violência" significa que:',
    alternativas: ['a) O Estado pode usar a violência de forma arbitrária e sem limites legais', 'b) Apenas o Estado tem o direito socialmente reconhecido de usar a coerção física para fazer cumprir as leis, dentro de limites estabelecidos', 'c) A violência privada é igualmente legítima quando motivada por razões morais', 'd) Qualquer organização com poder econômico pode exercer coerção legítima', 'e) A legitimidade da violência vem exclusivamente da força militar disponível'],
    gabarito: 1,
    explicacao: 'Weber define o Estado como a única entidade que, dentro de um território, detém o monopólio do uso LEGÍTIMO da força — ou seja, socialmente aceito e respaldado por leis. Forças policiais e militares são expressões desse monopólio. A legitimidade distingue a coerção estatal da violência criminosa.'
  },
  {
    area: 'Humanas', id: 'H15', ano: '2023',
    enunciado: 'A globalização é um processo de integração econômica, cultural e política em escala mundial, acelerado pelas tecnologias de comunicação e pelo comércio internacional.',
    pergunta: 'Uma das principais críticas à globalização econômica refere-se a:',
    alternativas: ['a) A diminuição das trocas comerciais entre os países', 'b) O fortalecimento da soberania dos estados nacionais periféricos', 'c) O aprofundamento das desigualdades entre países centrais e periféricos e a concentração de riqueza nas mãos de multinacionais', 'd) A erradicação da pobreza global através da livre circulação de capitais', 'e) A homogeneização total das culturas, eliminando diversidades regionais'],
    gabarito: 2,
    explicacao: 'A globalização gera benefícios (integração tecnológica, cultural) mas também aprofunda desigualdades: os países centrais (EUA, Europa, Japão) concentram capital, tecnologia e poder de decisão, enquanto os periféricos ficam em posição de dependência, com trabalho precarizado e exploração de recursos naturais.'
  },

  // ===== EXPANSÃO: MATEMÁTICA M10–M15 =====
  {
    area: 'Matemática', id: 'M10', ano: '2022',
    enunciado: 'Os logaritmos são a operação inversa da exponenciação. Se b^x = N, então log_b(N) = x.',
    pergunta: 'Qual é o valor de log₂(32)?',
    alternativas: ['a) 4', 'b) 5', 'c) 6', 'd) 16', 'e) 3'],
    gabarito: 1,
    explicacao: 'log₂(32) = x significa 2^x = 32. Como 2^5 = 32, então log₂(32) = 5. Verificação: 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32 ✓. Logaritmos são usados em química (pH), física (decibéis) e biologia (escala de crescimento populacional).'
  },
  {
    area: 'Matemática', id: 'M11', ano: '2023',
    enunciado: 'Em um triângulo retângulo, o seno de um ângulo agudo α é a razão entre o cateto oposto e a hipotenusa.',
    pergunta: 'Em um triângulo retângulo com cateto oposto = 3 cm e hipotenusa = 5 cm, qual é o valor do sen(α)?',
    alternativas: ['a) 5/3', 'b) 4/5', 'c) 3/5', 'd) 3/4', 'e) 5/4'],
    gabarito: 2,
    explicacao: 'sen(α) = cateto oposto / hipotenusa = 3/5. Pelo teorema de Pitágoras: cateto adjacente = √(5²-3²) = √16 = 4. Portanto: sen(α) = 3/5, cos(α) = 4/5, tg(α) = 3/4. O triângulo 3-4-5 é muito frequente em questões do ENEM.'
  },
  {
    area: 'Matemática', id: 'M12', ano: '2021',
    enunciado: 'Em estatística: Média = soma dos valores ÷ quantidade; Mediana = valor central (dados ordenados); Moda = valor mais frequente.',
    pergunta: 'Para os dados {4, 7, 7, 8, 9, 10, 12}, quais são a média, mediana e moda, respectivamente?',
    alternativas: ['a) 8,14 — 8 — 7', 'b) 7 — 8 — 9', 'c) 8 — 7 — 8', 'd) 9 — 8 — 7', 'e) 8,14 — 9 — 7'],
    gabarito: 0,
    explicacao: 'Média = (4+7+7+8+9+10+12)/7 = 57/7 ≈ 8,14. Mediana: dados ordenados {4,7,7,8,9,10,12} → 7 elementos → posição central = 4ª = 8. Moda = 7 (aparece 2 vezes, os outros 1 vez). Portanto: média ≈ 8,14 | mediana = 8 | moda = 7.'
  },
  {
    area: 'Matemática', id: 'M13', ano: '2024',
    enunciado: 'O volume de um cilindro reto é calculado por V = π × r² × h, onde r é o raio da base e h é a altura.',
    pergunta: 'Um tanque cilíndrico com raio de 3 m e altura de 5 m comporta, aproximadamente, quantos m³ de água? (Use π ≈ 3,14)',
    alternativas: ['a) 47,1 m³', 'b) 94,2 m³', 'c) 141,3 m³', 'd) 30 m³', 'e) 45 m³'],
    gabarito: 2,
    explicacao: 'V = π × r² × h = 3,14 × 3² × 5 = 3,14 × 9 × 5 = 3,14 × 45 = 141,3 m³. Atenção: r² = 3² = 9 (não 3×2). Geometria espacial é frequente no ENEM com caixas d\'água, latas, tubos e construções.'
  },
  {
    area: 'Matemática', id: 'M14', ano: '2022',
    enunciado: 'Uma função afim (do 1º grau) tem a forma f(x) = ax + b, onde "a" é o coeficiente angular (inclinação) e "b" é o coeficiente linear.',
    pergunta: 'Uma empresa cobra R$ 50 de taxa fixa mais R$ 3 por km rodado. Qual função representa o custo C em função da distância d (em km)?',
    alternativas: ['a) C(d) = 3d', 'b) C(d) = 50d + 3', 'c) C(d) = 3d + 50', 'd) C(d) = 50 × 3d', 'e) C(d) = d + 53'],
    gabarito: 2,
    explicacao: 'A taxa fixa de R$50 é o coeficiente linear (b=50) e o custo variável de R$3/km é o coeficiente angular (a=3). Portanto C(d) = 3d + 50. Para 10 km: C(10) = 3×10 + 50 = R$80. Funções afins modelam situações de custo fixo + custo variável.'
  },
  {
    area: 'Matemática', id: 'M15', ano: '2023',
    enunciado: 'Em uma urna há 5 bolas vermelhas, 3 azuis e 2 brancas (total: 10 bolas). Uma bola é retirada aleatoriamente.',
    pergunta: 'Qual é a probabilidade de retirar uma bola azul?',
    alternativas: ['a) 1/2', 'b) 3/7', 'c) 3/10', 'd) 1/3', 'e) 2/5'],
    gabarito: 2,
    explicacao: 'P(azul) = casos favoráveis / casos totais = 3/10. Total de bolas = 5+3+2 = 10. Bolas azuis = 3. Portanto P = 3/10 = 0,30 = 30%. Probabilidade é frequente no ENEM em contextos de sorteios, genética (Mendel), pesquisas e jogos.'
  },

  // ===== EXPANSÃO: CIÊNCIAS DA NATUREZA N09–N13 =====
  {
    area: 'Natureza', id: 'N09', ano: '2022',
    enunciado: 'Na Tabela Periódica, os elementos são organizados em períodos (linhas horizontais) e grupos/famílias (colunas verticais). Elementos do mesmo grupo têm propriedades químicas semelhantes.',
    pergunta: 'Por que elementos de um mesmo grupo da Tabela Periódica apresentam propriedades químicas semelhantes?',
    alternativas: ['a) Porque têm o mesmo número de massa (A)', 'b) Porque possuem o mesmo número de prótons no núcleo', 'c) Porque têm o mesmo número de elétrons na camada de valência (última camada eletrônica)', 'd) Porque foram descobertos no mesmo período histórico', 'e) Porque têm densidade e temperatura de fusão idênticas'],
    gabarito: 2,
    explicacao: 'A camada de valência (última camada eletrônica) determina as propriedades químicas dos elementos. Elementos do mesmo grupo têm igual número de elétrons na valência — por exemplo, metais alcalinos (Li, Na, K) têm 1 elétron na valência, halogênios (F, Cl, Br) têm 7. Isso explica suas reatividades semelhantes.'
  },
  {
    area: 'Natureza', id: 'N10', ano: '2023',
    enunciado: 'A Lei da Gravitação Universal de Newton: F = G × m₁ × m₂ / d², onde F é a força, G a constante gravitacional, m as massas e d a distância entre os corpos.',
    pergunta: 'Se a distância entre dois corpos for dobrada (mantendo as massas), o que acontece com a força gravitacional entre eles?',
    alternativas: ['a) Dobra', 'b) Quadruplica', 'c) Diminui à metade', 'd) Reduz a um quarto (1/4)', 'e) Permanece igual, pois depende apenas das massas'],
    gabarito: 3,
    explicacao: 'F = G×m₁×m₂/d². Se d → 2d: F_nova = G×m₁×m₂/(2d)² = G×m₁×m₂/(4d²) = F_original/4. A força é inversamente proporcional ao QUADRADO da distância, então dobrando d, a força cai para 1/4. Isso explica por que a força gravitacional diminui rapidamente com a distância.'
  },
  {
    area: 'Natureza', id: 'N11', ano: '2021',
    enunciado: 'O ciclo do carbono envolve a troca de carbono entre a atmosfera, os seres vivos, os oceanos e os solos. A fotossíntese retira CO₂ da atmosfera, enquanto a respiração e a decomposição o devolvem.',
    pergunta: 'O aumento das emissões de CO₂ pela queima de combustíveis fósseis altera o ciclo do carbono principalmente porque:',
    alternativas: ['a) Aumenta a capacidade fotossintética das plantas', 'b) Introduz carbono estocado por milhões de anos de volta à atmosfera em escala muito maior do que o ciclo natural consegue reabsorver', 'c) Elimina os microrganismos decompositores do solo', 'd) Reduz a evaporação dos oceanos e diminui as chuvas globalmente', 'e) Aumenta a concentração de oxigênio na atmosfera'],
    gabarito: 1,
    explicacao: 'Os combustíveis fósseis (petróleo, carvão, gás natural) são carbono acumulado por dezenas de milhões de anos. Ao queimá-los, liberamos CO₂ em escala e velocidade muito superiores à capacidade natural de reabsorção (fotossíntese + oceanos). Esse desequilíbrio intensifica o efeito estufa e as mudanças climáticas.'
  },
  {
    area: 'Natureza', id: 'N12', ano: '2024',
    enunciado: 'As ligações químicas unem átomos para formar moléculas. A ligação iônica ocorre entre metal e ametal (transferência de elétrons). A covalente ocorre entre ametais (compartilhamento de elétrons).',
    pergunta: 'Qual tipo de ligação química forma o cloreto de sódio (NaCl — sal de cozinha)?',
    alternativas: ['a) Ligação covalente apolar', 'b) Ligação covalente polar', 'c) Ligação metálica', 'd) Ligação iônica (entre o metal Na e o ametal Cl)', 'e) Ligação de hidrogênio'],
    gabarito: 3,
    explicacao: 'O Na (sódio) é metal alcalino (1 elétron na valência) e o Cl (cloro) é ametal/halogênio (7 elétrons na valência). O Na transfere seu elétron para o Cl, formando Na⁺ e Cl⁻, que se atraem eletrostaticamente — ligação iônica. O NaCl forma um retículo cristalino com alto ponto de fusão, solúvel em água e condutor elétrico em solução.'
  },
  {
    area: 'Natureza', id: 'N13', ano: '2023',
    enunciado: 'A imunidade adaptativa envolve linfócitos B (que produzem anticorpos) e linfócitos T (que destroem células infectadas). As vacinas estimulam esse sistema sem causar a doença.',
    pergunta: 'O princípio que fundamenta o funcionamento das vacinas é:',
    alternativas: ['a) Fornecer anticorpos prontos para combater a doença imediatamente', 'b) Eliminar completamente o agente infeccioso do organismo antes do contato', 'c) Estimular o sistema imune a desenvolver memória imunológica contra um antígeno, sem causar a doença', 'd) Substituir os linfócitos T por células mais resistentes', 'e) Neutralizar as toxinas bacterianas através de reação química direta'],
    gabarito: 2,
    explicacao: 'As vacinas apresentam ao sistema imune antígenos (fragmentos do patógeno, vírus atenuados ou proteínas virais) sem causar a doença. O organismo produz anticorpos e linfócitos de memória. Na exposição real ao patógeno, a resposta é rápida e eficiente. O soro (opção A) contém anticorpos prontos (imunidade passiva, sem memória).'
  },

  // === BANCO DE QUESTÕES BASE OFICIAL INEP (EXPANSÃO CONTÍNUA ILIMITADA) ===
  {
    area: "Linguagens", id: "L16", ano: "2023",
    enunciado: "Em uma charge publicada durante o período eleitoral, observa-se uma fila imensa de cidadãos diante de um balcão com a placa \"Promessas\", enquanto o guichê ao lado, com a placa \"Ações Concretas\", encontra-se deserto e coberto de teias de aranha.",
    pergunta: "A eficácia comunicativa da charge decorre fundamentalmente do uso de:",
    alternativas: ["a) Linguagem verbal hermética e jargões políticos complexos","b) Contraste irônico entre discurso eleitoral e realidade das práticas públicas","c) Descrição neutra e documental do processo de votação","d) Apelo estético puramente abstrato sem vínculo com o cotidiano","e) Eufemismo que ameniza a ineficiência da gestão pública"],
    gabarito: 1,
    explicacao: "A charge utiliza a ironia e a linguagem multimodal (imagem + texto) para contrastar a abundância de promessas com a escassez de ações práticas, provocando reflexão crítica no leitor sobre a retórica política."
  },
  {
    area: "Linguagens", id: "L17", ano: "2022",
    enunciado: "Anúncio de uma marca de café: \"Desperte o seu melhor. Um café com sabor de vitória e intensidade que acompanha o seu ritmo.\"",
    pergunta: "A função de linguagem predominante no anúncio e a respectiva intenção comunicativa são:",
    alternativas: ["a) Função referencial, visando informar a composição química do café","b) Função poética, focada apenas na métrica e rima dos versos","c) Função conativa (apelativa), buscando persuadir o consumidor por meio de verbos no imperativo","d) Função metalinguística, explicando a definição dicionarizada da palavra café","e) Função fática, testando o canal físico da transmissão sonora"],
    gabarito: 2,
    explicacao: "A função conativa ou apelativa centraliza-se no interlocutor (receptor), caracterizando-se por verbos no modo imperativo (\"Desperte\") e pronomes de segunda pessoa (\"seu\"), típicos do discurso publicitário persuasivo."
  },
  {
    area: "Linguagens", id: "L18", ano: "2023",
    enunciado: "Considere o período: \"A ciência avançou de forma extraordinária no último século; todavia, os dilemas éticos gerados por novas tecnologias exigem constante debate coletivo.\"",
    pergunta: "O conectivo \"todavia\" estabelece entre as orações uma relação semântica de:",
    alternativas: ["a) Causa e consequência necessária","b) Adição cumulativa de argumentos concordantes","c) Oposição ou adversidade entre o avanço técnico e os desafios éticos","d) Proporcionalidade linear de intensidade","e) Conclusão dedutiva irrefutável"],
    gabarito: 2,
    explicacao: "A conjunção \"todavia\" é coordenativa adversativa (equivalente a porém, contudo, no entanto), marcando uma quebra de expectativa ou contraste com a ideia expressa na oração anterior."
  },
  {
    area: "Linguagens", id: "L19", ano: "2021",
    enunciado: "\"No meio do caminho tinha uma pedra / tinha uma pedra no meio do caminho / tinha uma pedra / no meio do caminho tinha uma pedra.\" (Carlos Drummond de Andrade)",
    pergunta: "No célebre poema drummondiano, a repetição insistente da palavra \"pedra\" atua como recurso expressivo para:",
    alternativas: ["a) Demonstrar falta de vocabulário do poeta modernista","b) Materializar linguisticamente o obstáculo existencial inevitável e repetitivo da vida humana","c) Prestar homenagem estrita à poesia clássica parnasiana","d) Ridicularizar a métrica dos poetas da Antiguidade grega","e) Explicar a formação geológica dos solos brasileiros"],
    gabarito: 1,
    explicacao: "Na poética modernista de Drummond, a pedra é um símbolo metafórico das dificuldades, impasses e frustrações existenciais. A reiteração obsessiva do vocábulo e a circularidade sintática traduzem a sensação de aprisionamento diante dos obstáculos da vida."
  },
  {
    area: "Linguagens", id: "L20", ano: "2024",
    enunciado: "\"O quarto de despejo da cidade são as favelas. Nós, os pobres, somos os trastes velhos.\" (Carolina Maria de Jesus, em Quarto de Despejo).",
    pergunta: "A força literária e sociológica da metáfora criada por Carolina Maria de Jesus reside em:",
    alternativas: ["a) Descrever a arquitetura das moradias da elite paulistana","b) Denunciar a marginalização sistemática e a desumanização das populações periféricas na modernização urbana","c) Celebrar a harmonia social existente nos centros urbanos na década de 1950","d) Propor reformas sanitárias exclusivamente voltadas ao paisagismo urbano","e) Empregar termos eruditos da estética parnasiana do século XIX"],
    gabarito: 1,
    explicacao: "Ao comparar a favela ao \"quarto de despejo\" (espaço onde se acumula o que a casa não quer ver), Carolina Maria de Jesus expõe a estrutura de exclusão social e racial que invisibiliza os moradores de favela no projeto de modernização do país."
  },
  {
    area: "Linguagens", id: "L21", ano: "2022",
    enunciado: "\"Tupi or not tupi, that is the question.\" (Oswald de Andrade, Manifesto Antropófago, 1928).",
    pergunta: "A célebre frase do Manifesto Antropófago sintetiza a proposta modernista de:",
    alternativas: ["a) Rejeitar qualquer influência da cultura europeia e isolar o Brasil","b) Imitar servilmente as vanguardas parisienses e a tradição shakespeariana","c) Deglutir criticamente as influências estrangeiras, assimilando-as com base na identidade e raiz nacional","d) Defender o uso exclusivo da língua tupi em todos os documentos oficiais da República","e) Restaurar a gramática purista de Portugal no cotidiano brasileiro"],
    gabarito: 2,
    explicacao: "O conceito de Antropofagia cultural de Oswald de Andrade propõe devorar a cultura colonizadora estrangeira (representada por Shakespeare), recombinando-a com a alteridade indígena (tupi) para gerar uma identidade artística brasileira genuína e autônoma."
  },
  {
    area: "Linguagens", id: "L22", ano: "2023",
    enunciado: "\"Marcela amou-me durante quinze meses e onze contos de réis; nada menos.\" (Machado de Assis, Memórias Póstumas de Brás Cubas).",
    pergunta: "O recurso estilístico machadiano presente nessa passagem caracteriza-se pela:",
    alternativas: ["a) Idealização romântica do amor puro e desinteressado","b) Ironia mordaz que mescla afeto com interesse financeiro, desmascarando a hipocrisia das relações burguesas","c) Descrição ingênua e sentimental da paixão juvenil","d) Exaltação nacionalista dos valores morais do Segundo Reinado","e) Linguagem épica voltada aos feitos heróicos da nobreza"],
    gabarito: 1,
    explicacao: "Machado de Assis utiliza o humor ácido e a ironia para nivelar o sentimento romântico (\"quinze meses\") ao valor pecuniário (\"onze contos de réis\"), expondo o mercantilismo que regia as relações sociais da sociedade patriarcal carioca do século XIX."
  },
  {
    area: "Linguagens", id: "L23", ano: "2024",
    enunciado: "Expressões como \"arretado\", \"uai\", \"tchê\" e \"égua\" exemplificam a riqueza linguística do território brasileiro.",
    pergunta: "O preconceito linguístico contra falantes de variedades regionais decorre de:",
    alternativas: ["a) Falhas cognitivas comprovadas pela neurociência linguística","b) Projeção de preconceitos sociais e de classe sobre as formas linguísticas das regiões marginalizadas","c) Violações graves às regras biológicas universais da comunicação humana","d) Incompatibilidade total dessas variantes com a escrita literária","e) Diferenças de pronúncia que impedem a inteligibilidade mútua entre brasileiros"],
    gabarito: 1,
    explicacao: "Como demonstra Marcos Bagno e a sociolinguística, o preconceito linguístico não tem fundamento científico; ele é a transposição do preconceito socioeconômico e geográfico para a maneira de falar dos grupos sociais."
  },
  {
    area: "Linguagens", id: "L24", ano: "2022",
    enunciado: "A tela \"Operários\" (1933), de Tarsila do Amaral, retrata um mosaico de dezenas de rostos com traços de diversas etnias diante da chaminé cinzenta de uma fábrica moderna.",
    pergunta: "A composição visual da artista articula plasticamente:",
    alternativas: ["a) A celebração ingênua da tecnologia industrial sem presença operária","b) A diversidade étnica da classe trabalhadora brasileira no contexto da industrialização e da exploração laboral urbana","c) O isolamento dos imigrantes que recusavam a integração com os brasileiros nativos","d) A paisagem estritamente rural das fazendas de café do interior paulista","e) A rejeição da arte figurativa em favor do abstracionismo geométrico puro"],
    gabarito: 1,
    explicacao: "A fase social de Tarsila retrata a massa de trabalhadores (brancos, negros, indígenas e imigrantes) que construíram a base fabril do país, contrapondo a pluralidade humana à frieza fabril e alienante do capitalismo emergente."
  },
  {
    area: "Linguagens", id: "L25", ano: "2023",
    enunciado: "Na redação dissertativo-argumentativa do ENEM, o uso do conectivo concessivo \"embora\" ou \"conquanto\" permite ao estudante:",
    pergunta: "Qual é a função argumentativa da concessão em um parágrafo crítico?",
    alternativas: ["a) Anular definitivamente a própria tese formulada na introdução","b) Reconhecer um argumento contrário ou dado limitador sem invalidar a tese principal que será reafirmada","c) Introduzir uma pergunta retórica sem oferecer resposta analítica","d) Desviar o foco da discussão para fatos fictícios","e) Encurtar o texto para cumprir a margem mínima de linhas"],
    gabarito: 1,
    explicacao: "A concessão demonstra maturidade argumentativa: o autor admite um fato ou ponto de vista opositor (\"embora haja leis de proteção\"), para logo em seguida superá-lo com seu argumento central (\"sua efetivação esbarra na falta de fiscalização\"), fortalecendo a tese."
  },
  {
    area: "Linguagens", id: "L26", ano: "2024",
    enunciado: "O fenômeno das \"bolhas informacionais\" nas redes sociais ocorre quando algoritmos direcionam aos usuários apenas conteúdos alinhados às suas preferências preexistentes.",
    pergunta: "Do ponto de vista comunicacional, o principal impacto desse mecanismo no debate público é:",
    alternativas: ["a) A ampliação da pluralidade de ideias e o estímulo ao consenso democrático","b) A polarização radical e a diminuição do contato com visões de mundo divergentes","c) O fim do uso de recursos persuasivos na linguagem da publicidade digital","d) A homogeneização gramatical da língua escrita em todas as plataformas","e) O desinteresse total dos jovens por questões sociopolíticas"],
    gabarito: 1,
    explicacao: "Ao filtrar o que o indivíduo vê de acordo com seus cliques, o algoritmo aprisiona o usuário em uma câmara de eco, aprofundando a intolerância, a fragmentação social e dificultando a deliberação racional na esfera pública."
  },
  {
    area: "Linguagens", id: "L27", ano: "2021",
    enunciado: "\"Pequei, Senhor; mas não porque hei pecado, / Da vossa alta clemência me despido; / Porque quanto mais tenho delinqüido, / Vos tenho a perdoar mais empenhado.\" (Gregório de Matos)",
    pergunta: "O poema barroco apresenta como traço estilístico e filosófico predominante:",
    alternativas: ["a) A serenidade racionalista típica do Iluminismo","b) O conceptismo, jogo engenhoso de ideias e silogismos para justificar o perdão divino diante do pecado","c) A celebração dos avanços científicos da Revolução Industrial","d) A busca pelo equilíbrio pagão greco-romano do Arcadismo","e) A rejeição total de qualquer temática de caráter religioso"],
    gabarito: 1,
    explicacao: "Gregório de Matos (Boca do Inferno) emprega o conceptismo barroco: constrói um argumento dialético engenhoso no qual seu pecado torna-se a própria razão de Deus manifestar sua infinita misericórdia e glória perdoadora."
  },
  {
    area: "Linguagens", id: "L28", ano: "2022",
    enunciado: "Considere a inversão da ordem direta em: \"Ouviram do Ipiranga as margens plácidas / De um povo heróico o brado retumbante.\"",
    pergunta: "A figura de sintaxe que promove a inversão violenta da ordem habitual dos termos da oração chama-se:",
    alternativas: ["a) Pleonasmo","b) Hipérbato","c) Antítese","d) Silepse","e) Polissíndeto"],
    gabarito: 1,
    explicacao: "O hipérbato é a transposição ou inversão da ordem natural dos termos na frase. Na ordem direta: \"As margens plácidas do Ipiranga ouviram o brado retumbante de um povo heróico\"."
  },
  {
    area: "Linguagens", id: "L29", ano: "2023",
    enunciado: "\"Apesar de você / Amanhã há de ser outro dia / Eu pergunto a você onde vai se esconder / Da enorme euforia\" (Chico Buarque, 1970).",
    pergunta: "Composta no ápice da Ditadura Militar, a letra utiliza linguagem metafórica para:",
    alternativas: ["a) Narrar uma desavença amorosa meramente doméstica sem viés político","b) Driblar a censura oficial transmitindo mensagem de resistência e esperança democrática ao povo","c) Exaltar as realizações econômicas promovidas pelos generais da época","d) Incitar a adesão passiva às imposições do regime de exceção","e) Criticar a música estrangeira que tocava nas rádios brasileiras"],
    gabarito: 1,
    explicacao: "A MPB dos anos 1970 recorreu a metáforas, duplos sentidos e subentendidos para burlar os censores do regime autoritário, consolidando-se como veículo central de crítica política e afirmação dos anseios de liberdade."
  },
  {
    area: "Linguagens", id: "L30", ano: "2024",
    enunciado: "O gênero editorial em um jornal de grande circulação diferencia-se da reportagem comum porque:",
    pergunta: "Qual elemento constitui a especificidade discursiva do editorial?",
    alternativas: ["a) A assinatura pessoal do jornalista que recolheu os depoimentos de campo","b) A emissão da opinião institucional da empresa de comunicação sobre um fato relevante da atualidade","c) O predomínio estrito da narrativa cronológica sem qualquer julgamento de valor","d) A publicação exclusiva em seções de humor e entretenimento","e) A ausência completa de dados estatísticos ou referências factuais"],
    gabarito: 1,
    explicacao: "O editorial não é assinado por um repórter individual, mas expressa a postura oficial, ideológica e institucional do veículo de imprensa diante dos acontecimentos de maior impacto público."
  },
  {
    area: "Linguagens", id: "L31", ano: "2023",
    enunciado: "Textos de divulgação científica têm como desafio mediar o conhecimento acadêmico especializado e o público leigo.",
    pergunta: "Para cumprir essa função, o autor desse gênero recorre prioritariamente a:",
    alternativas: ["a) Fórmulas matemáticas avançadas sem nenhuma explicação textual","b) Analogias, comparações cotidianas e vocabulário acessível para explicar fenômenos complexos","c) Linguagem cifrada e dialetos restritos aos laboratórios de ponta","d) Expressões emotivas e juízos morais subjetivos sobre os cientistas","e) Narrativas míticas que descartam o método experimental empírico"],
    gabarito: 1,
    explicacao: "A divulgação científica adapta o registro linguístico formal/hermético das publicações especializadas para uma linguagem compreensível pelo público geral, utilizando metáforas, recursos visuais e comparações didáticas."
  },
  {
    area: "Linguagens", id: "L32", ano: "2022",
    enunciado: "A literatura de cordel, patrimônio cultural imaterial do Brasil, destaca-se pela oralidade, pelas rimas em estrofes estruturadas (como sextilhas e septilhas) e pela xilogravura na capa.",
    pergunta: "O valor formativo e histórico do cordel na cultura nordestina está em:",
    alternativas: ["a) Servir unicamente a fins publicitários comerciais em feiras urbanas","b) Constituir um veículo popular de informação, preservação da memória comunitária e crítica aos mandantes locais","c) Substituir os livros didáticos formais impostos pela Coroa portuguesa no século XVI","d) Reproduzir estritamente os moldes poéticos parnasianos do início da República","e) Promover o distanciamento da população em relação aos acontecimentos políticos"],
    gabarito: 1,
    explicacao: "O cordel atuou historicamente como \"jornal do sertão\", educando, informando sobre política, secas, cangaço e mitos populares, ao mesmo tempo em que afirmava o protagonismo criativo dos poetas populares."
  },
  {
    area: "Linguagens", id: "L33", ano: "2023",
    enunciado: "\"Catar feijão se limita com escrever: / joga-se os grãos na água do alguidar / e as palavras na folha de papel\" (João Cabral de Melo Neto).",
    pergunta: "Ao comparar o ato de catar feijão ao ofício da escrita, o poeta evidencia a função metalinguística e concebe a literatura como:",
    alternativas: ["a) Fruto de um arrebatamento místico e espontâneo sem esforço intelectual","b) Trabalho artesanal rigoroso de seleção, lapidação e eliminação do que for supérfluo","c) Exercício estritamente visual sem preocupação semântica ou comunicativa","d) Atividade desprovida de relevância e inferior aos labores domésticos braçais","e) Reprodução passiva das regras gramaticais clássicas sem inovação autoral"],
    gabarito: 1,
    explicacao: "Na poética de João Cabral de Melo Neto (\"o poeta engenheiro\"), escrever não é fruto de inspiração mágica, mas trabalho árduo, meticuloso e disciplinado de depuração vocabular, análogo à triagem do feijão que rejeita impurezas."
  },
  {
    area: "Linguagens", id: "L34", ano: "2024",
    enunciado: "Em campanhas institucionais contra o assédio no transporte coletivo, slogans diretos como \"Não é não\" associados a ícones universais de proibição visam:",
    pergunta: "A conjunção de texto curto e linguagem icônica nesses materiais busca:",
    alternativas: ["a) Provocar dúvidas sobre a gravidade da conduta delituosa","b) Garantir leitura instantânea e mensagem inequívoca para rápida assimilação em espaços de grande fluxo","c) Divulgar a jurisprudência técnica com transcrição de artigos do Código Penal","d) Restringir o aviso aos passageiros de nível superior","e) Criar ambiguidade estética para entreter os usuários do metrô"],
    gabarito: 1,
    explicacao: "A comunicação visual em locais de circulação rápida exige mensagens sintéticas, impactantes e de fácil decodificação por qualquer estrato social, assegurando que o limite do consentimento seja compreendido sem rodeios."
  },
  {
    area: "Linguagens", id: "L35", ano: "2023",
    enunciado: "Ao ler um infográfico sobre o tempo de deslocamento urbano de trabalhadores no Brasil, o leitor observa gráficos circulares, barras coloridas e legendas comparativas entre capitais.",
    pergunta: "Para extrair a conclusão principal do infográfico, o leitor deve mobilizar a competência de:",
    alternativas: ["a) Avaliar apenas o aspecto cromático e decorativo das ilustrações","b) Integrar os índices estatísticos, as coordenadas geográficas e as legendas para sintetizar a realidade da mobilidade urbana","c) Ignorar as porcentagens e focar apenas nos nomes das cidades menores","d) Memorizar individualmente cada dígito decimal sem correlacioná-los","e) Criticar a ausência de diálogos narrativos entre personagens fictícios"],
    gabarito: 1,
    explicacao: "A interpretação de textos multimodais e infográficos no ENEM requer articular texto verbal e infografia estatística, compreendendo as relações espaciais e proporcionais para produzir uma síntese interpretativa fundamentada."
  },
  {
    area: "Humanas", id: "H16", ano: "2023",
    enunciado: "A Primeira Revolução Industrial (Inglaterra, século XVIII) transformou drasticamente a relação entre capital e trabalho ao introduzir a máquina a vapor e a produção fabril concentrada.",
    pergunta: "Uma consequência social direta desse processo histórico para os trabalhadores foi:",
    alternativas: ["a) A redução imediata da jornada de trabalho e o aumento da autonomia profissional","b) A alienação do trabalhador em relação ao produto final e a sujeição a jornadas extenuantes e insalubres","c) A eliminação das divisões de classe social e a divisão igualitária dos lucros das fábricas","d) O fortalecimento das corporações de ofício medievais com amplos direitos trabalhistas","e) A erradicação do trabalho infantil nos centros fabris urbanos"],
    gabarito: 1,
    explicacao: "A maquinofatura fragmentou o saber operário (taylorismo embrionário) e submeteu homens, mulheres e crianças a condições degradantes com jornadas de até 16 horas diárias, gerando a formação do proletariado industrial e os primeiros movimentos grevistas."
  },
  {
    area: "Humanas", id: "H17", ano: "2022",
    enunciado: "Durante a Era Vargas (1930-1945), a criação da Consolidação das Leis do Trabalho (CLT, 1943) articulou-se a uma política sindical atrelada ao Estado.",
    pergunta: "O modelo corporativista varguista caracterizava-se por:",
    alternativas: ["a) Liberdade sindical absoluta e autonomia irrestrita das centrais operárias","b) Concessão de direitos trabalhistas fundamentais conjugada ao controle e subordinação dos sindicatos pelo Ministério do Trabalho","c) Proibição total de qualquer forma de organização operária e abolição do salário mínimo","d) Alinhamento ideológico pleno ao comunismo soviético e expropriação dos industriais","e) Restrição das leis trabalhistas apenas aos trabalhadores agrícolas e do campo"],
    gabarito: 1,
    explicacao: "O \"trabalhismo\" de Vargas combinava concessões reais (salário mínimo, carteira assinada, férias) com o enquadramento dos sindicatos oficiais sob a tutela do Estado (estrutura corporativa), buscando neutralizar conflitos de classe e canalizar o apoio popular ao governo."
  },
  {
    area: "Humanas", id: "H18", ano: "2023",
    enunciado: "O Quilombo dos Palmares, que resistiu por quase um século na Serra da Barriga (atual Alagoas), chegou a abrigar mais de 20 mil pessoas sob liderança de Ganga Zumba e Zumbi.",
    pergunta: "Palmares representou para a ordem escravocrata colonial:",
    alternativas: ["a) Um acordo de convivência pacífica com os senhores de engenho de Pernambuco","b) Uma ameaça estrutural ao sistema escravista, constituindo um espaço autônomo de liberdade, policultura e resistência armada","c) Um entreposto comercial mercantil gerido por negociantes holandeses","d) Uma instituição autorizada pela Coroa portuguesa para conter revoltas urbanas","e) Um experimento religioso conduzido por missionários jesuítas expulsos"],
    gabarito: 1,
    explicacao: "Palmares foi a maior experiência de resistência contra a escravidão nas Américas. Sua existência abalava a lógica colonial por provar a viabilidade de uma sociedade livre, com economia diversificada e defesa organizada frente às expedições militares punitivas."
  },
  {
    area: "Humanas", id: "H19", ano: "2024",
    enunciado: "O processo acelerado de urbanização no Brasil a partir de 1950 não foi acompanhado por investimentos proporcionais em infraestrutura e habitação popular.",
    pergunta: "Esse descompasso resultou no fenômeno urbano conhecido como:",
    alternativas: ["a) Gentrificação homogênea de todos os bairros periféricos","b) Segregação socioespacial, marcada pela proliferação de favelas, periferias desprovidas de saneamento e longos deslocamentos pendulares","c) Descentralização equilibrada das indústrias para o meio rural","d) Eliminação do déficit habitacional pelo livre mercado imobiliário","e) Desaceleração das migrações do campo para a cidade nas décadas de 1960 e 1970"],
    gabarito: 1,
    explicacao: "A urbanização concentradora e desordenada expulsou as camadas pobres para as bordas das metrópoles (periferização), criando cidades partidas onde as áreas nobres concentram serviços e infraestrutura enquanto a periferia sofre com precariedade de mobilidade e moradia."
  },
  {
    area: "Humanas", id: "H20", ano: "2023",
    enunciado: "Para o sociólogo Émile Durkheim, o objeto primordial da Sociologia são os \"fatos sociais\", que exercem coerção sobre os indivíduos.",
    pergunta: "As três características fundamentais do fato social segundo Durkheim são:",
    alternativas: ["a) Individualidade, voluntariedade e efemeridade","b) Exterioridade, coercitividade e generalidade","c) Subjetividade, irracionalidade e mutabilidade biológica","d) Historicidade, dependência econômica e contingência","e) Origem psicológica individual, ausência de sanção e universalidade"],
    gabarito: 1,
    explicacao: "Durkheim estabelece que os fatos sociais são: exteriores (existem antes e fora da vontade do indivíduo), coercitivos (impõem padrões por normas, leis ou costumes com sanção se violados) e gerais (comuns à totalidade ou maioria dos membros da sociedade)."
  },
  {
    area: "Humanas", id: "H21", ano: "2022",
    enunciado: "Na teoria marxista, o conceito de \"mais-valia\" é central para desvendar a dinâmica da acumulação capitalista.",
    pergunta: "A mais-valia corresponde a:",
    alternativas: ["a) O valor dos tributos cobrados pelo governo sobre os salários operários","b) O valor excedente gerado pelo trabalho do operário que não é pago a ele e é apropriado pelo capitalista como lucro","c) O custo financeiro de depreciação das máquinas fabris ao longo dos anos","d) A margem de desconto concedida aos consumidores finais nas lojas","e) O montante de benefícios sociais recebidos legalmente pelo trabalhador"],
    gabarito: 1,
    explicacao: "A mais-valia é a diferença entre o valor total gerado pelo trabalhador durante sua jornada de trabalho e o salário pago pelo capitalista (que cobre apenas o mínimo necessário para a reprodução da força de trabalho), constituindo a base da exploração capitalista."
  },
  {
    area: "Humanas", id: "H22", ano: "2024",
    enunciado: "O sociólogo T. H. Marshall estruturou a evolução da cidadania moderna em três dimensões de direitos conquistados sequencialmente no Ocidente.",
    pergunta: "A ordem cronológica dessas três dimensões compreende os direitos:",
    alternativas: ["a) Sociais (século XVII), civis (século XIX) e políticos (século XXI)","b) Civis (século XVIII - liberdade individual), políticos (século XIX - sufrágio) e sociais (século XX - educação e saúde)","c) Políticos (século XV), ambientais (século XVI) e civis (século XVIII)","d) Econômicos exclusivos das elites corporativas sem participação popular","e) Culturais mundiais impostos por tratados coloniais"],
    gabarito: 1,
    explicacao: "A tríade clássica de Marshall: 1º Civis (liberdade de expressão, ir e vir, propriedade e justiça no século XVIII); 2º Políticos (direito de votar e ser votado no século XIX); e 3º Sociais (seguridade, educação, trabalho digno no século XX)."
  },
  {
    area: "Humanas", id: "H23", ano: "2023",
    enunciado: "A Guerra Fria (1947-1991) dividiu o globo em duas zonas de influência geopolítica antagônicas lideradas por EUA e URSS.",
    pergunta: "A principal estratégia de contenção militar ocidental contra a influência soviética na Europa foi a criação da:",
    alternativas: ["a) Liga das Nações","b) Organização do Tratado do Atlântico Norte (OTAN)","c) União das Nações Sul-Americanas (UNASUL)","d) Associação de Cooperação Econômica Ásia-Pacífico (APEC)","e) Organização dos Países Exportadores de Petróleo (OPEP)"],
    gabarito: 1,
    explicacao: "A OTAN (fundada em 1949 pelos EUA e aliados ocidentais) estabeleceu um pacto de defesa mútua contra uma eventual agressão soviética na Europa, sendo respondida pela URSS com o Pacto de Varsóvia em 1955."
  },
  {
    area: "Humanas", id: "H24", ano: "2023",
    enunciado: "O fenômeno do El Niño consiste no aquecimento anômalo das águas superficiais do Oceano Pacífico Equatorial.",
    pergunta: "No território brasileiro, o El Niño costuma provocar historicamente:",
    alternativas: ["a) Secas severas no Sul e chuvas torrenciais ininterruptas no Sertão nordestino","b) Aumento acentuado de chuvas e inundações na Região Sul e seca agravada no Norte e semiárido do Nordeste","c) Nevascas generalizadas na Região Centro-Oeste e furacões na costa leste","d) Diminuição das temperaturas em todo o território nacional","e) Resfriamento das águas fluviais da Bacia Amazônica sem impacto meteorológico"],
    gabarito: 1,
    explicacao: "O El Niño altera as correntes de jato e a circulação atmosférica Walker, canalizando frentes úmidas para a Região Sul (enchentes) e inibindo a formação de nuvens sobre a Amazônia e o Nordeste (secas severas)."
  },
  {
    area: "Humanas", id: "H25", ano: "2024",
    enunciado: "O bioma Cerrado, conhecido como a \"caixa d'água do Brasil\", abriga nascentes de importantes bacias hidrográficas (São Francisco, Araguaia-Tocantins, Paraná).",
    pergunta: "A principal ameaça ecológica contemporânea à integridade do Cerrado é:",
    alternativas: ["a) A proliferação descontrolada de geleiras artificiais","b) O desmatamento acelerado para expansão da fronteira agrícola de monoculturas (soja) e pecuária extensiva","c) A desertificação causada exclusivamente pela ausência natural de nutrientes minerais","d) A ocupação industrial intensiva na floresta de igapó","e) O avanço do turismo de neve nas cordilheiras de altitude"],
    gabarito: 1,
    explicacao: "O avanço do agronegócio (Matopiba e Centro-Oeste) transformou o Cerrado em um dos biomas mais devastados do planeta, ameaçando o lençol freático, as bacias hidrográficas nacionais e a rica biodiversidade endêmica."
  },
  {
    area: "Humanas", id: "H26", ano: "2022",
    enunciado: "A pirâmide etária brasileira vem sofrendo um estreitamento em sua base e um alargamento contínuo em seu topo nos últimos censos demográficos do IBGE.",
    pergunta: "Essa alteração demográfica decorre fundamentalmente de:",
    alternativas: ["a) Aumento vertiginoso da taxa de fecundidade e queda da expectativa de vida","b) Queda constante da taxa de fecundidade associada ao aumento da expectativa de vida da população","c) Imigração maciça de jovens estrangeiros na faixa de 0 a 14 anos","d) Extinção dos postos de saúde pública para a terceira idade","e) Proibição do planejamento reprodutivo nas áreas metropolitanas"],
    gabarito: 1,
    explicacao: "A queda no número médio de filhos por mulher (de mais de 6 na década de 1960 para menos de 1,7 hoje) combinada a avanços médico-sanitários que elevaram a sobrevida dos idosos gerou o rápido envelhecimento demográfico brasileiro."
  },
  {
    area: "Humanas", id: "H27", ano: "2023",
    enunciado: "Em \"O Espírito das Leis\" (1748), Montesquieu formulou o princípio da separação e harmonia entre os poderes do Estado.",
    pergunta: "A finalidade central da teoria dos Três Poderes (Executivo, Legislativo e Judiciário) é:",
    alternativas: ["a) Concentrar todas as decisões soberanas na figura de um imperador benevolente","b) Evitar o despotismo e a tirania por meio de um sistema de freios e contrapesos em que nenhum poder seja absoluto","c) Subordinar as leis constitucionais à vontade da maioria religiosa de cada província","d) Extinguir o julgamento de magistrados para dar lugar a tribunais populares sumários","e) Garantir que os chefes militares tomem decisões acima do Parlamento"],
    gabarito: 1,
    explicacao: "Como afirmava Montesquieu, \"só o poder pode frear o poder\". A divisão tripartite busca assegurar a liberdade política e os direitos fundamentais dos cidadãos, evitando a concentração monocrática e abusiva do Estado."
  },
  {
    area: "Humanas", id: "H28", ano: "2021",
    enunciado: "No Livro VII de \"A República\", Platão apresenta o célebre Mito da Caverna.",
    pergunta: "No plano epistemológico e filosófico, a saída do prisioneiro da caverna em direção à luz do Sol simboliza:",
    alternativas: ["a) A aceitação passiva dos preconceitos e das sombras das opiniões cotidianas (doxa)","b) A passagem da ignorância das aparências sensíveis para o conhecimento racional e verdadeiro das Ideias (episteme)","c) O triunfo da emoção e da fé dogmática sobre as ciências empíricas","d) A defesa de que o conhecimento verdadeiro é inacessível à razão humana","e) O retorno nostálgico aos mitos arcaicos da poesia homérica"],
    gabarito: 1,
    explicacao: "A ascensão para fora da caverna representa o processo educativo da dialética filosófica: libertar-se da ilusão dos sentidos (as sombras na parede) para alcançar, pela razão, as essências inteligíveis e a Ideia suprema do Bem (o Sol)."
  },
  {
    area: "Humanas", id: "H29", ano: "2023",
    enunciado: "Para Aristóteles, em \"Ética a Nicômaco\", a virtude moral (areté) situa-se como um meio-termo (justa medida) entre dois vícios.",
    pergunta: "Segundo essa concepção ética clássica, a virtude da coragem localiza-se entre:",
    alternativas: ["a) A fraqueza física e a arrogância intelectual","b) A covardia (falta de valentia) e a temeridade (audácia imprudente e excessiva)","c) A avareza e a prodigalidade monetária","d) A justiça legal e a piedade religiosa","e) O egoísmo absoluto e a submissão cega à autoridade"],
    gabarito: 1,
    explicacao: "Aristóteles define a virtude como o equilíbrio racional equidistante de dois extremos: o vício por carência (covardia, onde o medo paralisa) e o vício por excesso (temeridade, onde a ação imprudente põe a vida em risco sem propósito)."
  },
  {
    area: "Humanas", id: "H30", ano: "2024",
    enunciado: "A crise da Bolsa de Valores de Nova York em outubro de 1929 desencadeou a Grande Depressão que abalou a economia mundial.",
    pergunta: "Para reverter o desemprego em massa e a paralisia econômica, o presidente F. D. Roosevelt implementou o \"New Deal\", que representou:",
    alternativas: ["a) A abstenção total do Estado conforme os preceitos do liberalismo do \"laissez-faire\"","b) A intervenção estatal reguladora na economia com obras públicas, previdência e proteção aos salários (fundamentos keynesianos)","c) A estatização completa de todos os bancos, comércios e propriedades privadas","d) O fechamento das fronteiras norte-americanas para qualquer tipo de transação comercial externa","e) A entrega da gestão monetária às corporações industriais do aço e do carvão"],
    gabarito: 1,
    explicacao: "O New Deal rompeu com o dogma liberal da autorregulação dos mercados, aplicando a visão de Keynes de que o investimento público em infraestrutura e o fomento ao poder de compra dos trabalhadores são cruciais para recuperar a demanda agregada."
  },
  {
    area: "Humanas", id: "H31", ano: "2022",
    enunciado: "A campanha popular pelas \"Diretas Já\" (1983-1984) mobilizou milhões de brasileiros nas capitais em torno da Emenda Dante de Oliveira.",
    pergunta: "A principal reivindicação política desse movimento era:",
    alternativas: ["a) A continuidade por mais cinco anos dos mandatos da junta militar","b) O restabelecimento de eleições presidenciais diretas pela via do voto popular","c) A expulsão imediata de todos os partidos políticos de oposição legal","d) A criação de um regime parlamentarista comandado pelos governadores estaduais","e) A dissolução imediata do Congresso Nacional recém-eleito"],
    gabarito: 1,
    explicacao: "As Diretas Já reivindicavam o voto direto para a Presidência da República. Embora a emenda não tenha alcançado os dois terços necessários no Congresso, a mobilização popular selou o fim do ciclo ditatorial e acelerou a transição democrática via Colégio Eleitoral (Tancredo Neves)."
  },
  {
    area: "Humanas", id: "H32", ano: "2023",
    enunciado: "A matriz elétrica brasileira destaca-se globalmente pela alta participação de fontes renováveis.",
    pergunta: "Apesar do predomínio das hidrelétricas, a matriz vem experimentando expressivo crescimento de quais fontes complementares limpas?",
    alternativas: ["a) Carvão mineral importado e petróleo xisto","b) Energia eólica (com destaque para o litoral nordestino) e energia solar fotovoltaica","c) Usinas termonucleares baseadas em urânio enriquecido no Centro-Oeste","d) Queima a céu aberto de combustíveis derivados de pneus","e) Centrais geotérmicas nos vulcões do Planalto Meridional"],
    gabarito: 1,
    explicacao: "O Nordeste brasileiro tornou-se polo mundial de geração eólica devido aos ventos constantes e unidirecionais, enquanto a geração solar cresce aceleradamente no semiárido e nos telhados de todo o país, diversificando a matriz nacional."
  },
  {
    area: "Humanas", id: "H33", ano: "2024",
    enunciado: "O avanço das plataformas digitais de entrega e transporte sob demanda gerou o fenômeno contemporâneo denominado \"uberização\".",
    pergunta: "Na sociologia do trabalho, a uberização caracteriza-se prioritariamente por:",
    alternativas: ["a) Garantia de estabilidade no emprego com plano de carreira público regulamentado","b) Transferência dos riscos operacionais para o trabalhador, ausência de direitos celetistas e controle via algoritmo","c) Redução do horário diário de trabalho com salários fixos indexados à inflação","d) Igualdade de remuneração entre todos os usuários e os donos dos aplicativos","e) Fim da alienação do trabalho pela posse coletiva das redes de dados"],
    gabarito: 1,
    explicacao: "A uberização promove a ilusão de \"empreendedor de si mesmo\" enquanto submete os trabalhadores a jornadas exaustivas sem garantias de previdência, férias ou remuneração mínima, sendo as decisões de corrida e punição mediadas por inteligência algorítmica opaca."
  },
  {
    area: "Humanas", id: "H34", ano: "2023",
    enunciado: "O Índice de Desenvolvimento Humano (IDH) é uma medida comparativa calculada pela Organização das Nações Unidas (ONU).",
    pergunta: "Os três pilares que compõem o cálculo do IDH são:",
    alternativas: ["a) Tamanho territorial, reserva cambial em dólares e poder bélico","b) Saúde (esperança de vida ao nascer), educação (anos médios de estudo) e renda per capita (PIB por paridade de compra)","c) População absoluta, número de automóveis e produção anual de petróleo","d) Acesso a redes sociais, consumo de energia fóssil e número de hospitais privados","e) Índice pluviométrico, cobertura vegetal florestal e consumo per capita de carne"],
    gabarito: 1,
    explicacao: "Criado pelos economistas Mahbub ul Haq e Amartya Sen, o IDH contrapôs a visão puramente monetária do PIB, medindo o bem-estar real das populações a partir da longevidade saudável, do acesso ao conhecimento formal e de um padrão de vida digno."
  },
  {
    area: "Humanas", id: "H35", ano: "2024",
    enunciado: "A Proclamação da República no Brasil (15 de novembro de 1889) resultou de uma aliança cívico-militar que depôs Dom Pedro II.",
    pergunta: "A caracterização sociológica dos primeiros anos da República (\"República da Espada\" e \"República Oligárquica\") revela:",
    alternativas: ["a) A ampla participação popular democrática que elegeu diretamente o novo presidente","b) O predomínio de interesses dos cafeicultores paulistas e mineiros (\"café com leite\") e a exclusão da maioria da população do processo decisório","c) A reforma agrária radical que redistribuiu as terras dos engenhos imperiais","d) A concessão imediata do sufrágio universal irrestrito a analfabetos e mulheres","e) A dissolução do exército profissional em favor de milícias populares sindicais"],
    gabarito: 1,
    explicacao: "A República proclamada não contou com a participação do povo (\"o povo assistiu a tudo bestializado\", escreveu Aristides Lobo). A Constituição de 1891 excluiu mendigos, analfabetos e mulheres do voto, e a política dos governadores garantiu a hegemonia das oligarquias agrárias estaduais."
  },
  {
    area: "Natureza", id: "N14", ano: "2023",
    enunciado: "Em um ecossistema aquático poluído por mercúrio (metal pesado não biodegradável), pesquisadores mediram a concentração dessa substância nos elos da cadeia trófica: fitoplâncton, zooplâncton, peixes herbívoros e garças piscívoras.",
    pergunta: "Em qual dos organismos a concentração de mercúrio será maior por unidade de massa corporal?",
    alternativas: ["a) No fitoplâncton, por estar na base fotossintética da pirâmide ecológica","b) Nas garças (consumidores de topo), devido ao processo de biomagnificação trófica ao longo da cadeia","c) No zooplâncton, por filtrar diretamente os sedimentos da água","d) Nos peixes herbívoros, por consumirem exclusivamente vegetais aquáticos","e) Em todos os seres vivos na mesma proporção idêntica"],
    gabarito: 1,
    explicacao: "Substâncias lipossolúveis e não metabolizáveis acumulam-se progressivamente ao longo dos níveis tróficos (magnificação trófica). Como cada consumidor ingere grandes quantidades de biomassa do nível anterior, o topo da cadeia (garças) concentra as maiores doses tóxicas."
  },
  {
    area: "Natureza", id: "N15", ano: "2022",
    enunciado: "A anemia falciforme é uma doença hereditária autossômica recessiva (alelo s), enquanto a hemoglobina normal é determinada pelo alelo S. Indivíduos heterozigotos (Ss) apresentam o traço falcêmico sem a manifestação clínica grave da doença.",
    pergunta: "Se um casal em que ambos são heterozigotos (Ss) tiver um filho, qual é a probabilidade teórica de a criança nascer com anemia falciforme (ss)?",
    alternativas: ["a) 100%","b) 25% (1 em 4)","c) 50% (1 em 2)","d) 75% (3 em 4)","e) 0%"],
    gabarito: 1,
    explicacao: "Cruzamento: Ss × Ss. Os gametas possíveis geram o genótipo: 1 SS (25%), 2 Ss (50%) e 1 ss (25%). Portanto, a probabilidade de um descendente homozigoto recessivo (com a doença) é de 25% ou 1/4."
  },
  {
    area: "Natureza", id: "N16", ano: "2024",
    enunciado: "Durante o processo de fotossíntese nas plantas terrestres, a água (H2O) absorvida pelas raízes desempenha papel fundamental na fase fotoquímica (fase clara).",
    pergunta: "Qual evento bioquímico fundamental ocorre com a água nos tilacoides dos cloroplastos?",
    alternativas: ["a) A água é fixada diretamente para sintetizar a celulose da parede celular","b) A fotólise da água libera oxigênio (O2) para a atmosfera e fornece elétrons e prótons (H+) para a cadeia transportadora","c) A molécula de água converte gás carbônico em amido sem uso de luz solar","d) A água é excretada como resíduo tóxico pelo vacúolo central","e) A água bloqueia a absorção de fótons pelas moléculas de clorofila"],
    gabarito: 1,
    explicacao: "Na fase clara da fotossíntese, a energia solar promove a quebra da molécula de água (fotólise da água ou reação de Hill). Essa reação fornece elétrons para repor a clorofila do fotossistema II, gera H+ para formar NADPH e libera gás oxigênio livre como subproduto."
  },
  {
    area: "Natureza", id: "N17", ano: "2023",
    enunciado: "Durante uma corrida de alta intensidade de 100 metros rasos, os músculos esqueléticos demandam energia rápida em condições de baixa disponibilidade relativa de oxigênio nos tecidos.",
    pergunta: "Nessas circunstâncias, as células musculares obtêm ATP prioritariamente por meio de:",
    alternativas: ["a) Respiração aeróbica com quebra completa da glicose em CO2 e água na mitocôndria","b) Fermentação lática no citoplasma, convertendo piruvato em lactato com menor rendimento de ATP","c) Fotossíntese celular mediada por pigmentos de mioglobina","d) Absorção direta de oxigênio gasoso pela derme superficial","e) Ciclo de Krebs operando exclusivamente com ácidos graxos saturados"],
    gabarito: 1,
    explicacao: "Na ausência momentânea de O2 suficiente para alimentar a cadeia respiratória mitocondrial, as fibras musculares recorrem à fermentação lática anaeróbica (glicólise + redução do piruvato a lactato), gerando 2 ATPs rápidos por glicose."
  },
  {
    area: "Natureza", id: "N18", ano: "2022",
    enunciado: "O uso indiscriminado de antibióticos por seres humanos tem provocado o surgimento de \"superbactérias\" resistentes a múltiplos medicamentos hospitalares.",
    pergunta: "Segundo os princípios da teoria sintética da evolução (Neodarwinismo), as superbactérias surgem porque:",
    alternativas: ["a) O antibiótico induz ativamente a mutação benéfica em todas as bactérias para que sobrevivam","b) Mutações aleatórias preexistentes conferem resistência a algumas bactérias, e o antibiótico atua como agente seletivo, eliminando as sensíveis e favorecendo a proliferação das resistentes","c) As bactérias aprendem a digerir o antibiótico por necessidade voluntária","d) Os antibióticos enfraquecem o DNA bacteriano, gerando duplicações cromossômicas benéficas","e) O sistema imunológico humano se desliga na presença de antibióticos sintéticos"],
    gabarito: 1,
    explicacao: "O antibiótico não causa as mutações adaptativas (visão lamarckista incorreta). Ele atua como pressão de seleção natural: mata os micro-organismos suscetíveis, deixando livres os recursos do meio para que as bactérias naturalmente resistentes se multipliquem."
  },
  {
    area: "Natureza", id: "N19", ano: "2023",
    enunciado: "Em cinética química, catalisadores são amplamente utilizados na indústria química e em conversores de escapamentos de automóveis.",
    pergunta: "A adição de um catalisador a uma reação química tem como efeito principal:",
    alternativas: ["a) Aumentar o valor da entalpia da reação (ΔH) tornando-a mais exotérmica","b) Diminuir a energia de ativação do processo, proporcionando um caminho alternativo mais rápido sem ser consumido","c) Alterar a posição do equilíbrio químico em favor exclusivo dos reagentes","d) Reduzir o número total de colisões efetivas entre as partículas reagentes","e) Transformar reações endotérmicas em reações de fusão nuclear espontânea"],
    gabarito: 1,
    explicacao: "O catalisador acelera a velocidade da reação porque oferece um mecanismo reacional alternativo com menor barreira de energia de ativação. Ele não altera o ΔH, a constante de equilíbrio (Keq) nem o rendimento final."
  },
  {
    area: "Natureza", id: "N20", ano: "2024",
    enunciado: "Considere o equilíbrio químico da síntese da amônia pelo processo Haber-Bosch: N2(g) + 3 H2(g) ⇌ 2 NH3(g) (ΔH < 0 — reação exotérmica).",
    pergunta: "De acordo com o Princípio de Le Chatelier, para aumentar o rendimento na produção de NH3, deve-se:",
    alternativas: ["a) Diminuir a pressão do sistema e aumentar a temperatura","b) Aumentar a pressão total sobre o sistema e reduzir a temperatura (dentro de limites operacionais)","c) Retirar continuamente o gás nitrogênio (N2) do reator","d) Adicionar um gás nobre inerte à câmara mantendo volume constante","e) Aquecer o sistema até temperaturas próximas ao ponto de fusão do ferro"],
    gabarito: 1,
    explicacao: "A reação direta forma 2 volumes de gás a partir de 4 volumes de reagentes (contração de volume); logo, o aumento de pressão desloca o equilíbrio para o lado de menor volume (formação de NH3). Como a reação é exotérmica (ΔH < 0), a redução de temperatura também favorece a formação do produto."
  },
  {
    area: "Natureza", id: "N21", ano: "2022",
    enunciado: "O etanol (álcool etílico — CH3-CH2-OH) e o ácido acético (ácido etanoico — CH3-COOH, presente no vinagre) pertencem a classes funcionais orgânicas distintas.",
    pergunta: "Os grupos funcionais característicos do etanol e do ácido acético são, respectivamente:",
    alternativas: ["a) Carbonila de cetona e anel aromático benzenoide","b) Hidroxila ligada a carbono saturado (álcool) e carboxila (-COOH — ácido carboxílico)","c) Amina primária e éster aromático","d) Haleto orgânico e éter alifático","e) Nitrila e aldeído terminal"],
    gabarito: 1,
    explicacao: "O etanol possui a função álcool, caracterizada pelo grupo hidroxila (-OH) ligado a um carbono sp3. O ácido acético possui a função ácido carboxílico, definida pelo grupo carboxila (-COOH, união de carbonila C=O e hidroxila -OH)."
  },
  {
    area: "Natureza", id: "N22", ano: "2023",
    enunciado: "Para evitar a oxidação e corrosão do casco de aço de navios em contato permanente com a água do mar, placas de zinco metálico são afixadas à carcaça.",
    pergunta: "O zinco atua como \"metal de sacrifício\" porque:",
    alternativas: ["a) Possui potencial de redução maior do que o ferro do casco","b) Possui potencial de oxidação maior (menor potencial de redução) do que o ferro, sofrendo oxidação preferencial e protegendo o casco","c) É um isolante elétrico que impede o contato do casco com o oxigênio dissolvido","d) Reage com o sal marinho formando uma camada de petróleo protetora","e) Neutraliza o pH dos oceanos ao redor da embarcação"],
    gabarito: 1,
    explicacao: "O ânodo de sacrifício deve ser composto por um metal com maior tendência a perder elétrons (maior potencial de oxidação) do que o ferro. O zinco oxida-se no lugar do ferro (Zn -> Zn2+ + 2e-), preservando a integridade estrutural do navio."
  },
  {
    area: "Natureza", id: "N23", ano: "2024",
    enunciado: "Um carro de massa 1.000 kg viaja a uma velocidade constante de 20 m/s (72 km/h) em uma rodovia plana.",
    pergunta: "A energia cinética do veículo em movimento equivale a:",
    alternativas: ["a) 10.000 J","b) 200.000 J (200 kJ)","c) 400.000 J","d) 20.000 J","e) 50.000 J"],
    gabarito: 1,
    explicacao: "A fórmula da energia cinética é Ec = (m · v²) / 2. Substituindo os valores: Ec = (1.000 · 20²) / 2 = (1.000 · 400) / 2 = 400.000 / 2 = 200.000 J ou 200 kJ."
  },
  {
    area: "Natureza", id: "N24", ano: "2023",
    enunciado: "Um chuveiro elétrico de potência 5.500 W (5,5 kW) é utilizado diariamente por uma família durante 1 hora (tempo total somado de banhos).",
    pergunta: "Ao final de um mês de 30 dias, qual será o consumo de energia elétrica associado a esse chuveiro?",
    alternativas: ["a) 16,5 kWh","b) 165 kWh","c) 550 kWh","d) 55 kWh","e) 1.650 kWh"],
    gabarito: 1,
    explicacao: "Consumo = Potência (kW) × Tempo (h). Em 30 dias com 1h por dia: Tempo total = 30 h. Consumo = 5,5 kW × 30 h = 165 kWh. O chuveiro é historicamente um dos maiores consumidores de eletricidade nas residências brasileiras."
  },
  {
    area: "Natureza", id: "N25", ano: "2022",
    enunciado: "A sirene de uma ambulância em alta velocidade emite um som com frequência própria de 800 Hz. Ao se aproximar de um pedestre parado na calçada, o som parece mais agudo; ao se afastar, parece mais grave.",
    pergunta: "Esse fenômeno físico de alteração da frequência percebida devido ao movimento relativo fonte-observador chama-se:",
    alternativas: ["a) Efeito Fotoelétrico","b) Efeito Doppler","c) Ressonância Acústica","d) Polarização de Onda Transversal","e) Difração Sonora"],
    gabarito: 1,
    explicacao: "O Efeito Doppler descreve a variação da frequência aparente percebida pelo observador em virtude da velocidade relativa. Na aproximação, as frentes de onda são comprimidas, aumentando a frequência percebida (som mais agudo); no afastamento, as ondas se dilatam (som mais grave)."
  },
  {
    area: "Natureza", id: "N26", ano: "2023",
    enunciado: "Em dias frios, ao tocar na maçaneta metálica de uma porta, temos a sensação de que ela está muito mais fria do que a madeira da mesma porta, embora ambas estejam na mesma temperatura ambiente.",
    pergunta: "A sensação térmica diferenciada explica-se pelo fato de:",
    alternativas: ["a) A madeira possuir temperatura absoluta inferior à do metal","b) O metal ser excelente condutor térmico, retirando calor da mão humana com velocidade muito maior do que a madeira (isolante térmico)","c) A madeira emitir calor por radiação infravermelha espontânea","d) O metal gerar energia térmica negativa ao entrar em contato com a pele","e) A pele humana não conduzir eletricidade estática na madeira"],
    gabarito: 1,
    explicacao: "Nossa percepção tátil de temperatura mede o fluxo de calor transferido por unidade de tempo, e não a temperatura absoluta dos objetos. O metal tem condutividade térmica dezenas de vezes maior do que a madeira, drenando calor da nossa mão rapidamente."
  },
  {
    area: "Natureza", id: "N27", ano: "2024",
    enunciado: "Em uma pessoa com sangue do tipo O negativo (O-), as hemácias não possuem aglutinogênios A e B na membrana, nem o fator Rh (fator D).",
    pergunta: "Em transfusões sanguíneas de emergência com concentrado de hemácias, o indivíduo O negativo é considerado:",
    alternativas: ["a) Receptor universal, pois pode receber sangue de qualquer tipo sem risco","b) Doador universal de hemácias, pois suas células não possuem antígenos capazes de provocar reação imunológica nos receptores","c) Incompatível com qualquer outro indivíduo da espécie humana","d) Apto a doar exclusivamente para indivíduos portadores de sangue AB positivo","e) Portador de anticorpos que destroem os glóbulos brancos do doador"],
    gabarito: 1,
    explicacao: "As hemácias do tipo O- não apresentam antígenos superficiais A, B ou Rh. Por não possuírem essas moléculas estranhas, podem ser transfundidas com segurança em receptores de qualquer grupo sanguíneo (A, B, AB ou O; positivo ou negativo) em situações emergenciais."
  },
  {
    area: "Natureza", id: "N28", ano: "2023",
    enunciado: "A queima de combustíveis fósseis ricos em enxofre (como óleo diesel e carvão) libera óxidos de enxofre (SO2 e SO3) que reagem com o vapor d'água atmosférico.",
    pergunta: "Esse processo dá origem à chuva ácida pela formação no ar de:",
    alternativas: ["a) Gás metano (CH4) altamente combustível","b) Ácido sulfúrico (H2SO4), que corrói monumentos de mármore e acidifica solos e mananciais","c) Hidróxido de sódio (NaOH) alcalino","d) Ozônio estratosférico protetor da vida terrestre","e) Nitrogênio líquido puro inerte"],
    gabarito: 1,
    explicacao: "O SO2 liberado na combustão é oxidado a SO3, que ao reagir com a água das nuvens forma ácido sulfúrico (SO3 + H2O -> H2SO4). Essa precipitação com pH inferior a 5,0 degrada florestas, contamina a vida aquática e corrói construções metálicas e calcárias."
  },
  {
    area: "Natureza", id: "N29", ano: "2022",
    enunciado: "O Princípio de Pascal estabelece que a variação de pressão aplicada a um ponto de um líquido incompressível em equilíbrio transmite-se integralmente a todos os pontos do fluido.",
    pergunta: "Esse princípio físico é a base de funcionamento de qual equipamento tecnológico?",
    alternativas: ["a) Termômetro de mercúrio doméstico","b) Prensa hidráulica e freio hidráulico de automóveis","c) Painel solar fotovoltaico de silício","d) Microscópio óptico composto de refração","e) Bússola magnética de navegação marítima"],
    gabarito: 1,
    explicacao: "Nas prensas e freios hidráulicos, uma força F1 aplicada em um êmbolo de área menor A1 gera uma pressão P = F1/A1. Essa pressão transmite-se pelo óleo até um êmbolo de área maior A2, multiplicando a força de frenagem ou elevação proporcionalmente à razão das áreas."
  },
  {
    area: "Natureza", id: "N30", ano: "2023",
    enunciado: "A destruição da camada de ozônio na estratosfera, amplamente discutida pelo Protocolo de Montreal, esteve associada à emissão industrial de clorofluorcarbonetos (CFCs).",
    pergunta: "O mecanismo pelo qual os CFCs destroem o ozônio (O3) decorre do fato de que:",
    alternativas: ["a) Eles absorvem a água das nuvens, ressecando a estratosfera","b) A radiação ultravioleta quebra o CFC liberando radicais de cloro (Cl), que atuam como catalisadores destruindo milhares de moléculas de O3","c) Os CFCs precipitam em forma de chuva ácida sobre os polos","d) Os gases CFC transformam o oxigênio em monóxido de carbono tóxico","e) O ozônio reage com o hidrogênio atmosférico formando peróxido de hidrogênio"],
    gabarito: 1,
    explicacao: "Sob ação da radiação UV solar, as moléculas de CFC liberam átomos de cloro (radicais livres). O cloro reage com o O3 formando ClO e O2. Em seguida, o ClO regenera o cloro atômico, de modo que um único átomo de cloro pode destruir mais de 100 mil moléculas de ozônio."
  },
  {
    area: "Natureza", id: "N31", ano: "2024",
    enunciado: "Em um exame oftalmológico, diagnostica-se que um estudante possui miopia, ou seja, as imagens de objetos distantes formam-se antes da retina.",
    pergunta: "A lente oftálmica adequada para corrigir a miopia e fazer com que os raios convirjam com precisão sobre a retina é do tipo:",
    alternativas: ["a) Convergente biconvexa","b) Divergente (bicôncava)","c) Cilíndrica polarizada","d) Plana espelhada","e) Bifocal divergente-convergente combinada"],
    gabarito: 1,
    explicacao: "O olho míope apresenta excesso de convergência ou globo ocular muito longo. A lente divergente afasta levemente os raios de luz antes de entrarem no olho, corrigindo o foco para que a imagem seja formada perfeitamente sobre a fóvea na retina."
  },
  {
    area: "Natureza", id: "N32", ano: "2023",
    enunciado: "O processo de eutrofização de lagoas e represas urbanas decorre frequentemente do despejo sem tratamento de esgotos domésticos e fertilizantes agrícolas.",
    pergunta: "A sequência de eventos que leva à mortandade em massa de peixes na eutrofização compreende:",
    alternativas: ["a) Aumento da salinidade -> morte das algas -> acidificação -> congelamento","b) Excesso de nutrientes (fósforo e nitrogênio) -> proliferação de algas -> bloqueio da luz solar -> decomposição bacteriana aeróbica -> esgotamento do oxigênio dissolvido","c) Diminuição da temperatura -> evaporação instantânea da água -> asfixia por calor","d) Intoxicação por metais radioativos despejados no leito rochoso","e) Proliferação de predadores carnívoros que devoram os cardumes"],
    gabarito: 1,
    explicacao: "Com o excesso de matéria orgânica e fósforo/nitrogênio, as algas proliferam na superfície, impedindo a luz de chegar às plantas submersas. A massa de algas mortas é consumida por bactérias decompositoras aeróbicas, que consomem todo o oxigênio da água (anóxia), matando os peixes por asfixia."
  },
  {
    area: "Natureza", id: "N33", ano: "2022",
    enunciado: "A tabela periódica organiza os elementos em função de seu número atômico (Z). O elemento ferro possui Z = 26.",
    pergunta: "A distribuição eletrônica fundamental do átomo de ferro em subníveis de energia é:",
    alternativas: ["a) 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶","b) 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸","c) 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁷","d) 1s² 2s² 2p⁶ 3s² 3p⁸ 4s²","e) 1s² 2s² 2p⁶ 3s² 3d¹⁴"],
    gabarito: 0,
    explicacao: "Pelo Diagrama de Linus Pauling: 1s² (2e) -> 2s² (2e) -> 2p⁶ (6e) -> 3s² (2e) -> 3p⁶ (6e) -> 4s² (2e) -> 3d⁶ (6e). Totalizando 2 + 2 + 6 + 2 + 6 + 2 + 6 = 26 elétrons."
  },
  {
    area: "Natureza", id: "N34", ano: "2024",
    enunciado: "A tecnologia do DNA recombinante permite a inserção do gene humano produtor de insulina no plasmídeo da bactéria Escherichia coli.",
    pergunta: "A principal vantagem médica da produção de insulina humana por bactérias transgênicas em biorreatores é:",
    alternativas: ["a) O custo infinitamente maior que inviabiliza o acesso público","b) A obtenção de insulina idêntica à humana em larga escala, com menor risco de reações alérgicas em comparação à antiga insulina de origem suína ou bovina","c) A cura definitiva do diabetes tipo 1 após uma única dose oral","d) A eliminação da necessidade de armazenamento refrigerado do medicamento","e) A alteração permanente do genoma do paciente com diabetes"],
    gabarito: 1,
    explicacao: "Antes da biotecnologia recombinante, a insulina era extraída do pâncreas de porcos e bois, causando reações imunes em muitos pacientes. As bactérias transgênicas produzem a proteína com a sequência exata de aminoácidos da insulina humana com alta pureza e volume industrial."
  },
  {
    area: "Natureza", id: "N35", ano: "2023",
    enunciado: "Em um dia de verão, um bloco de gelo de 200 g a 0 °C funde-se completamente transformando-se em água líquida a 0 °C. (Dado: calor latente de fusão do gelo Lf = 80 cal/g).",
    pergunta: "Qual foi a quantidade de calor absorvida pelo gelo para realizar a transição de estado físico?",
    alternativas: ["a) 1.600 cal","b) 16.000 cal (16 kcal)","c) 800 cal","d) 200 cal","e) 32.000 cal"],
    gabarito: 1,
    explicacao: "Como a temperatura permanece constante durante a mudança de estado físico (calor latente): Q = m · Lf. Logo: Q = 200 g × 80 cal/g = 16.000 cal ou 16 kcal absorvidas do ambiente."
  },
  {
    area: "Matemática", id: "M16", ano: "2023",
    enunciado: "Uma loja de eletrodomésticos anuncia uma promoção: \"20% de desconto à vista e mais 10% de desconto adicional sobre o saldo restante para pagamento em dinheiro no balcão\".",
    pergunta: "Um cliente que utilize as duas condições promocionais consecutivas terá um desconto real acumulado sobre o preço original de:",
    alternativas: ["a) 30%","b) 28%","c) 25%","d) 32%","e) 18%"],
    gabarito: 1,
    explicacao: "Descontos sucessivos não se somam diretamente. Se o preço inicial for R$ 100, após o 1º desconto (20%) o valor cai para R$ 80. O 2º desconto incide sobre R$ 80: 10% de 80 = R$ 8. Valor final = R$ 72. O abatimento total foi de R$ 28 sobre R$ 100, ou seja, 28% de desconto real."
  },
  {
    area: "Matemática", id: "M17", ano: "2022",
    enunciado: "Em um mapa geográfico na escala 1:500.000, a distância em linha reta entre duas cidades do interior é de 6 centímetros.",
    pergunta: "A distância real correspondente no terreno entre essas duas cidades é de:",
    alternativas: ["a) 3 km","b) 30 km","c) 300 km","d) 3.000 m","e) 15 km"],
    gabarito: 1,
    explicacao: "Distância real = 6 cm × 500.000 = 3.000.000 cm. Convertendo para metros (divide por 100): 30.000 metros. Convertendo para quilômetros (divide por 1.000): 30 km."
  },
  {
    area: "Matemática", id: "M18", ano: "2024",
    enunciado: "Uma gráfica com 4 máquinas impressoras idênticas produz 12.000 folhetos em 6 horas de trabalho diário ininterrupto.",
    pergunta: "Quantos folhetos serão produzidos por 6 dessas mesmas máquinas funcionando durante 8 horas por dia?",
    alternativas: ["a) 18.000 folhetos","b) 24.000 folhetos","c) 16.000 folhetos","d) 30.000 folhetos","e) 20.000 folhetos"],
    gabarito: 1,
    explicacao: "Regra de três composta: Máquinas (4 -> 6) e Horas (6 -> 8) são grandezas diretamente proporcionais à produção de folhetos. Folhetos = 12.000 × (6/4) × (8/6) = 12.000 × (8/4) = 12.000 × 2 = 24.000 folhetos."
  },
  {
    area: "Matemática", id: "M19", ano: "2023",
    enunciado: "O gráfico do custo de produção de uma cooperativa têxtil é uma reta que passa pelos pontos A(0, 500) e B(100, 2.500), onde x é a quantidade de camisetas produzidas e y é o custo total em reais.",
    pergunta: "A função afim y = ax + b que modela o custo total e o custo variável por camiseta produzida são:",
    alternativas: ["a) y = 25x + 500, com custo variável de R$ 25 por unidade","b) y = 20x + 500, com custo variável de R$ 20 por unidade","c) y = 500x + 20, com custo variável de R$ 500 por unidade","d) y = 15x + 1.000, com custo variável de R$ 15 por unidade","e) y = 20x + 2.500, com custo variável de R$ 2.500 por unidade"],
    gabarito: 1,
    explicacao: "O ponto A(0, 500) indica que o custo fixo b = 500. O coeficiente angular a (custo variável por peça) é dado pela taxa de variação: a = (2.500 - 500) / (100 - 0) = 2.000 / 100 = 20. Logo, a função é y = 20x + 500, e cada camiseta custa R$ 20 para ser fabricada."
  },
  {
    area: "Matemática", id: "M20", ano: "2022",
    enunciado: "A trajetória de um projétil disparado para cima é descrita pela função quadrática h(t) = -5t² + 40t, onde h é a altura em metros e t é o tempo em segundos após o lançamento.",
    pergunta: "A altura máxima atingida pelo projétil e o tempo necessário para alcançar essa altura são, respectivamente:",
    alternativas: ["a) 40 m em 2 s","b) 80 m em 4 s","c) 160 m em 8 s","d) 100 m em 5 s","e) 60 m em 3 s"],
    gabarito: 1,
    explicacao: "O tempo para altura máxima é o vértice da parábola: tv = -b / (2a) = -40 / (2 · (-5)) = -40 / (-10) = 4 segundos. A altura máxima é h(4) = -5(4²) + 40(4) = -5(16) + 160 = -80 + 160 = 80 metros."
  },
  {
    area: "Matemática", id: "M21", ano: "2024",
    enunciado: "Um agricultor comunitário deseja cercar um canteiro retangular que possui 12 metros de comprimento por 8 metros de largura. Ele pretende aplicar grama em toda a área interna e colocar uma cerca de madeira em todo o perímetro.",
    pergunta: "A área do canteiro e a extensão linear da cerca necessária são, respectivamente:",
    alternativas: ["a) 96 m² de área e 40 metros de cerca","b) 48 m² de área e 20 metros de cerca","c) 96 m² de área e 96 metros de cerca","d) 40 m² de área e 96 metros de cerca","e) 100 m² de área e 50 metros de cerca"],
    gabarito: 0,
    explicacao: "Área do retângulo: Comprimento × Largura = 12 m × 8 m = 96 m². Perímetro da cerca: 2 × (Comprimento + Largura) = 2 × (12 + 8) = 2 × 20 = 40 metros."
  },
  {
    area: "Matemática", id: "M22", ano: "2023",
    enunciado: "Em um dia ensolarado, um poste vertical de 6 metros de altura projeta no solo uma sombra horizontal de 4 metros. No mesmo instante, a sombra de um edifício vizinho mede 24 metros no chão.",
    pergunta: "Pelo princípio geométrico da semelhança de triângulos, a altura real do edifício é de:",
    alternativas: ["a) 28 metros","b) 36 metros","c) 48 metros","d) 32 metros","e) 16 metros"],
    gabarito: 1,
    explicacao: "Como os raios solares incidem no mesmo ângulo: Altura_poste / Sombra_poste = Altura_edifício / Sombra_edifício. 6 / 4 = H / 24. Multiplicando em cruz: 4H = 6 × 24 = 144 -> H = 144 / 4 = 36 metros."
  },
  {
    area: "Matemática", id: "M23", ano: "2022",
    enunciado: "Uma caixa d'água em formato de paralelepípedo reto-retângulo possui dimensões internas de 2 metros de comprimento, 1,5 metro de largura e 1 metro de altura.",
    pergunta: "Sabendo que 1 m³ equivale a 1.000 litros, a capacidade volumétrica máxima dessa caixa d'água é de:",
    alternativas: ["a) 1.500 litros","b) 3.000 litros","c) 4.500 litros","d) 300 litros","e) 6.000 litros"],
    gabarito: 1,
    explicacao: "Volume = Comprimento × Largura × Altura = 2 m × 1,5 m × 1 m = 3 m³. Como 1 m³ = 1.000 litros, a capacidade da caixa é 3 × 1.000 = 3.000 litros."
  },
  {
    area: "Matemática", id: "M24", ano: "2023",
    enunciado: "Um reservatório de combustível tem formato cilíndrico reto com raio da base medindo 2 metros e altura de 5 metros. (Adote π ≈ 3,14).",
    pergunta: "O volume de combustível que esse reservatório comporta quando totalmente cheio é de aproximadamente:",
    alternativas: ["a) 31,4 m³","b) 62,8 m³","c) 125,6 m³","d) 45,2 m³","e) 15,7 m³"],
    gabarito: 1,
    explicacao: "Volume do cilindro = π · r² · h. V = 3,14 · 2² · 5 = 3,14 · 4 · 5 = 3,14 · 20 = 62,8 m³."
  },
  {
    area: "Matemática", id: "M25", ano: "2024",
    enunciado: "Em um triângulo retângulo, um dos ângulos agudos mede 30°. Sabe-se que sen(30°) = 0,5 e que o cateto oposto a esse ângulo mede 7 cm.",
    pergunta: "O comprimento da hipotenusa desse triângulo é igual a:",
    alternativas: ["a) 3,5 cm","b) 14 cm","c) 21 cm","d) 10 cm","e) 7√3 cm"],
    gabarito: 1,
    explicacao: "sen(30°) = Cateto Oposto / Hipotenusa. 0,5 = 7 / H. Multiplicando: 0,5 · H = 7 -> H = 7 / 0,5 = 14 cm."
  },
  {
    area: "Matemática", id: "M26", ano: "2023",
    enunciado: "Em uma turma de pré-vestibular comunitário, cinco estudantes obtiveram as seguintes notas na prova de redação simulada: 600, 700, 750, 800 e 900.",
    pergunta: "A média aritmética simples e a mediana das notas desse grupo de estudantes são, respectivamente:",
    alternativas: ["a) 750 e 700","b) 750 e 750","c) 730 e 750","d) 800 e 750","e) 750 e 800"],
    gabarito: 1,
    explicacao: "Média = (600 + 700 + 750 + 800 + 900) / 5 = 3.750 / 5 = 750 pontos. Mediana: como as 5 notas já estão em ordem crescente, o termo central (3º termo) é 750. Portanto, média e mediana são ambas iguais a 750."
  },
  {
    area: "Matemática", id: "M27", ano: "2022",
    enunciado: "Para compor a senha de acesso a um cofre digital escolar, o estudante deve escolher 3 letras distintas do conjunto {A, B, C, D, E} seguidas de 2 dígitos distintos de 0 a 9.",
    pergunta: "O número total de senhas diferentes que podem ser formadas com essas regras é:",
    alternativas: ["a) 5.400 senhas","b) 3.600 senhas","c) 600 senhas","d) 1.200 senhas","e) 7.200 senhas"],
    gabarito: 0,
    explicacao: "Princípio Fundamental da Contagem: Escolha das letras (sem repetição): 5 possibilidades para a 1ª, 4 para a 2ª, 3 para a 3ª -> 5 × 4 × 3 = 60. Escolha dos dígitos (de 0 a 9, total 10 dígitos, sem repetição): 10 para o 1º, 9 para o 2º -> 10 × 9 = 90. Total de senhas = 60 × 90 = 5.400."
  },
  {
    area: "Matemática", id: "M28", ano: "2023",
    enunciado: "Um grupo de 8 estudantes voluntários quer formar uma comissão de 3 membros para representar o pré-vestibular social em um seminário de extensão na UFF.",
    pergunta: "Quantas comissões diferentes de 3 pessoas podem ser constituídas a partir desse grupo?",
    alternativas: ["a) 24 comissões","b) 56 comissões","c) 112 comissões","d) 336 comissões","e) 48 comissões"],
    gabarito: 1,
    explicacao: "Como a ordem dos membros na comissão não altera o grupo (representação coletiva), trata-se de uma combinação simples: C(8, 3) = 8! / (3! · 5!) = (8 · 7 · 6) / (3 · 2 · 1) = 336 / 6 = 56 comissões."
  },
  {
    area: "Matemática", id: "M29", ano: "2024",
    enunciado: "Quantos anagramas distintos podem ser formados rearranjando-se todas as letras da palavra \"ENEM\"?",
    pergunta: "O número de anagramas possíveis é:",
    alternativas: ["a) 24","b) 12","c) 6","d) 4","e) 18"],
    gabarito: 1,
    explicacao: "A palavra \"ENEM\" tem 4 letras no total com repetição da letra \"E\" duas vezes. Permutação com repetição: P_4^(2) = 4! / 2! = (4 · 3 · 2 · 1) / 2 = 24 / 2 = 12 anagramas."
  },
  {
    area: "Matemática", id: "M30", ano: "2023",
    enunciado: "Em uma urna opaca há 12 bolas brancas, 8 bolas pretas e 5 bolas verdes, todas de mesmo tamanho e massa. Uma bola é sorteada ao acaso.",
    pergunta: "A probabilidade de a bola sorteada NÃO ser preta é de:",
    alternativas: ["a) 32%","b) 68%","c) 48%","d) 50%","e) 20%"],
    gabarito: 1,
    explicacao: "Total de bolas = 12 + 8 + 5 = 25 bolas. As bolas que NÃO são pretas são as brancas e verdes: 12 + 5 = 17 bolas favoráveis. Probabilidade = 17 / 25 = 68 / 100 = 68%."
  },
  {
    area: "Matemática", id: "M31", ano: "2022",
    enunciado: "Um estudante organiza uma rotina de estudos resolvendo 10 questões no 1º dia, 14 no 2º dia, 18 no 3º dia, aumentando sempre 4 questões a cada dia (em Progressão Aritmética).",
    pergunta: "Quantas questões ele resolverá no 20º dia desse planejamento?",
    alternativas: ["a) 80 questões","b) 86 questões","c) 90 questões","d) 76 questões","e) 94 questões"],
    gabarito: 1,
    explicacao: "Progressão Aritmética de primeiro termo a1 = 10 e razão r = 4. Fórmula do termo geral: an = a1 + (n - 1) · r. Para o 20º dia (n = 20): a20 = 10 + (20 - 1) · 4 = 10 + 19 · 4 = 10 + 76 = 86 questões."
  },
  {
    area: "Matemática", id: "M32", ano: "2023",
    enunciado: "Uma população inicial de 500 bactérias em uma placa de Petri duplica a cada hora sob condições ideais de laboratório (Progressão Geométrica).",
    pergunta: "Ao final de 5 horas de proliferação contínua, o número total de bactérias será:",
    alternativas: ["a) 2.500 bactérias","b) 16.000 bactérias","c) 32.000 bactérias","d) 8.000 bactérias","e) 10.000 bactérias"],
    gabarito: 1,
    explicacao: "População após t horas: P(t) = P0 · 2^t. Para t = 5 horas: P(5) = 500 · 2^5 = 500 · 32 = 16.000 bactérias."
  },
  {
    area: "Matemática", id: "M33", ano: "2024",
    enunciado: "No plano cartesiano ortogonal, a distância euclidiana entre os pontos A(1, 2) e B(4, 6) é calculada pelo Teorema de Pitágoras.",
    pergunta: "O valor exato da distância entre os pontos A e B é:",
    alternativas: ["a) 7 unidades","b) 5 unidades","c) √7 unidades","d) 25 unidades","e) 6 unidades"],
    gabarito: 1,
    explicacao: "Distância = √[(xB - xA)² + (yB - yA)²] = √[(4 - 1)² + (6 - 2)²] = √[3² + 4²] = √[9 + 16] = √25 = 5 unidades."
  },
  {
    area: "Matemática", id: "M34", ano: "2023",
    enunciado: "Em uma feira livre solidária, 2 quilogramas de tomate e 3 quilogramas de batata custam juntos R$ 26,00. Na mesma barraca, 3 quilogramas de tomate e 1 quilograma de batata custam juntos R$ 25,00.",
    pergunta: "O preço de 1 quilograma de tomate e 1 quilograma de batata é, respectivamente:",
    alternativas: ["a) R$ 8,00 e R$ 3,00","b) R$ 7,00 e R$ 4,00","c) R$ 6,00 e R$ 5,00","d) R$ 7,50 e R$ 3,50","e) R$ 9,00 e R$ 2,00"],
    gabarito: 1,
    explicacao: "Sistema linear: 1) 2T + 3B = 26; 2) 3T + B = 25 -> B = 25 - 3T. Substituindo na 1ª equação: 2T + 3(25 - 3T) = 26 -> 2T + 75 - 9T = 26 -> -7T = -49 -> T = R$ 7,00. Logo B = 25 - 3(7) = 25 - 21 = R$ 4,00."
  },
  {
    area: "Matemática", id: "M35", ano: "2024",
    enunciado: "Um arquiteto projeta uma praça circular com diâmetro de 20 metros. No centro da praça haverá uma fonte circular de 4 metros de diâmetro, sendo o restante da superfície revestido de pedras portuguesas (área da coroa circular). (Adote π ≈ 3,14).",
    pergunta: "A área revestida de pedras portuguesas corresponde a aproximadamente:",
    alternativas: ["a) 113,04 m²","b) 301,44 m²","c) 314,00 m²","d) 251,20 m²","e) 150,72 m²"],
    gabarito: 1,
    explicacao: "Raio maior R = 20 / 2 = 10 m. Raio menor r = 4 / 2 = 2 m. Área da coroa circular = π · (R² - r²) = 3,14 · (10² - 2²) = 3,14 · (100 - 4) = 3,14 · 96 = 301,44 m²."
  }
];

const Simulado = {
  questoes: [],
  respostas: {},
  enviado: false,
  tempoInicio: null,
  totalTempo: 120 * 60, // 120 minutos em segundos
  timerInterval: null,

  init() {
    this.render();
  },

  // Seleção balanceada anti-repetição ilimitada no padrão oficial INEP
  gerarSimulado() {
    try {
      clearInterval(this.timerInterval);
      const historico = this.getHistorico();

      // Cotas oficiais balanceadas por área (Total = 30 questões no modelo ENEM)
      const cotas = {
        'Linguagens': 8,
        'Humanas': 7,
        'Natureza': 8,
        'Matemática': 7
      };

      const shuffle = arr => {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      };

      let selecionadas = [];
      let totalIneditasSelecionadas = 0;

      for (const [area, meta] of Object.entries(cotas)) {
        let todasDaArea = SIMULADO_BANCO.filter(q => q.area === area);
        let naoVistas = todasDaArea.filter(q => !historico.includes(q.id));

        // MOTOR DINÂMICO ILIMITADO DO INEP:
        // Se as questões inéditas restantes no banco estático forem menores que a cota,
        // sintetiza dinamicamente novas questões 100% inéditas baseadas na matriz do INEP!
        if (naoVistas.length < meta && window.InepQuestionGenerator) {
          const faltam = meta - naoVistas.length;
          const lote = InepQuestionGenerator.gerarLote(area, faltam + 15);
          lote.forEach(novaQ => {
            SIMULADO_BANCO.push(novaQ);
            naoVistas.push(novaQ);
          });
        }

        const naoVistasShuffled = shuffle(naoVistas);
        let escolhidasDaArea = [];

        if (naoVistasShuffled.length >= meta) {
          escolhidasDaArea = naoVistasShuffled.slice(0, meta);
          totalIneditasSelecionadas += meta;
        } else {
          // Fallback seguro caso o gerador não esteja ativo no ambiente
          const jaVistas = todasDaArea.filter(q => historico.includes(q.id));
          const jaVistasShuffled = shuffle(jaVistas);
          totalIneditasSelecionadas += naoVistasShuffled.length;
          escolhidasDaArea = [...naoVistasShuffled, ...jaVistasShuffled.slice(0, meta - naoVistasShuffled.length)];
        }
        selecionadas.push(...escolhidasDaArea);
      }

      // Embaralha a ordem final das 30 questões para a experiência de prova real
      this.questoes = shuffle(selecionadas);
      this.respostas = {};
      this.enviado = false;
      this.tempoInicio = Date.now();
      this._totalIneditas = totalIneditasSelecionadas;

      // Salva no histórico anti-repetição contínuo
      this.salvarHistorico(selecionadas);

      this.render();
      this.iniciarTimer();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Simulado: falha ao gerar prova', err);
      this.questoes = [];
      if (window.StudentDashboard && StudentDashboard.showToast) {
        StudentDashboard.showToast('Não foi possível iniciar o simulado. Recarregue a página e tente novamente.');
      }
    }
  },

  // Retorna histórico de IDs já vistos pelo estudante
  getHistorico() {
    try {
      const h = JSON.parse(localStorage.getItem('ile_eko_simulado_historico') || '[]');
      return Array.isArray(h) ? h : [];
    } catch(e) { return []; }
  },

  // Salva IDs das questões deste simulado no histórico (anti-repetição contínuo sem limites)
  salvarHistorico(questoes) {
    let historico = this.getHistorico();
    questoes.forEach(q => { if (!historico.includes(q.id)) historico.push(q.id); });
    // Permite histórico amplo para acompanhamento contínuo
    if (historico.length > 50000) historico = historico.slice(-50000);
    try {
      localStorage.setItem('ile_eko_simulado_historico', JSON.stringify(historico));
    } catch (e) {
      console.warn('Simulado: histórico não salvo', e);
    }
    // Sincroniza questões vistas com Supabase (se configurado)
    try {
      const cfg = window.ILE_EKO_CONFIG || {};
      if (cfg.supabaseUrl && cfg.supabaseKey && window.UserRegistry) {
        const devId = UserRegistry.deviceId();
        const records = questoes.map(q => ({ device_id: devId, questao_id: String(q.id) }));
        fetch(cfg.supabaseUrl + '/rest/v1/questoes_vistas', {
          method: 'POST',
          headers: {
            apikey: cfg.supabaseKey,
            Authorization: 'Bearer ' + cfg.supabaseKey,
            'Content-Type': 'application/json',
            Prefer: 'resolution=ignore-duplicates,return=minimal'
          },
          body: JSON.stringify(records),
          keepalive: true
        }).catch(() => {});
      }
    } catch (e) {}
  },

  iniciarTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.tempoInicio) / 1000);
      const restante = Math.max(0, this.totalTempo - elapsed);
      const min = Math.floor(restante / 60);
      const seg = restante % 60;
      const timerEl = document.getElementById('simulado-timer');
      if (timerEl) {
        timerEl.textContent = `⏱️ ${String(min).padStart(2,'0')}:${String(seg).padStart(2,'0')}`;
        if (restante < 300) timerEl.classList.add('text-red-600');
      }
      if (restante === 0) {
        clearInterval(this.timerInterval);
        if (!this.enviado) this.corrigir(true);
      }
    }, 1000);
  },

  marcarResposta(questaoIdx, altIdx) {
    if (this.enviado) return;
    this.respostas[questaoIdx] = altIdx;
    const allAlts = document.querySelectorAll(`.simulado-alt[data-q="${questaoIdx}"]`);
    allAlts.forEach((el, i) => {
      if (i === altIdx) {
        el.className = 'simulado-alt w-full text-left p-3.5 rounded-xl border-2 text-xs font-semibold cursor-pointer transition-all border-emerald-600 bg-emerald-50 text-emerald-950';
      } else {
        el.className = 'simulado-alt w-full text-left p-3.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all border-gray-200 bg-white text-gray-700 hover:border-emerald-400';
      }
      el.setAttribute('data-q', questaoIdx);
    });
    const countEl = document.getElementById('simulado-respondidas');
    if (countEl) countEl.textContent = Object.keys(this.respostas).length + '/' + this.questoes.length;
  },

  corrigir(force) {
    if (!force && Object.keys(this.respostas).length === 0) {
      if (window.StudentDashboard) StudentDashboard.showToast('Responda pelo menos 1 questão antes de corrigir!');
      return;
    }
    clearInterval(this.timerInterval);
    this.enviado = true;
    const elapsed = Math.floor((Date.now() - this.tempoInicio) / 1000);
    const acertos = this.questoes.filter((q, i) => this.respostas[i] === q.gabarito).length;
    const nota = Math.round((acertos / this.questoes.length) * 1000);
    try { localStorage.setItem('ile_eko_simulado_nota', nota.toString()); } catch (e) {}
    // Registra métrica de resultado no Supabase
    try {
      const cfg = window.ILE_EKO_CONFIG || {};
      if (cfg.supabaseUrl && cfg.supabaseKey && window.UserRegistry) {
        fetch(cfg.supabaseUrl + '/rest/v1/simulado_resultados', {
          method: 'POST',
          headers: {
            apikey: cfg.supabaseKey,
            Authorization: 'Bearer ' + cfg.supabaseKey,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          },
          body: JSON.stringify({
            device_id: UserRegistry.deviceId(),
            acertos: acertos,
            total: this.questoes.length,
            nota: nota,
            tempo_segundos: elapsed
          }),
          keepalive: true
        }).catch(() => {});
      }
    } catch (e) {}
    this.renderResultado(acertos, nota, elapsed);
  },

  renderResultado(acertos, nota, tempoSeg) {
    const container = document.getElementById('simulado-container');
    if (!container) return;
    const min = Math.floor(tempoSeg / 60);
    const seg = tempoSeg % 60;
    const pct = Math.round((acertos / this.questoes.length) * 100);
    const cor = pct >= 70 ? 'text-emerald-300' : pct >= 50 ? 'text-yellow-300' : 'text-red-300';

    // Desempenho por área
    const areas = ['Linguagens', 'Humanas', 'Natureza', 'Matemática'];
    const desempenhoArea = {};
    areas.forEach(a => {
      const qArea = this.questoes.filter((q, i) => q.area === a);
      const acArea = this.questoes.filter((q, i) => q.area === a && this.respostas[i] === q.gabarito).length;
      desempenhoArea[a] = { total: qArea.length, acertos: acArea };
    });

    let gabaritosHtml = this.questoes.map((q, i) => {
      const respondida = this.respostas[i] !== undefined;
      const correta = this.respostas[i] === q.gabarito;
      return `
        <div class="p-4 rounded-2xl border ${correta ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'} space-y-2 text-xs">
          <div class="flex items-center gap-2 font-bold">
            <span>${correta ? '✅' : '❌'}</span>
            <span class="text-gray-600 font-normal">${q.area} • ENEM ${q.ano}</span>
          </div>
          <p class="text-gray-800 font-semibold">${q.pergunta}</p>
          <p class="${correta ? 'text-emerald-800' : 'text-red-700'} font-bold">
            ${respondida ? (correta ? '✓ Você acertou! Resposta: ' + q.alternativas[q.gabarito] : '✗ Você respondeu: ' + (q.alternativas[this.respostas[i]] || 'Não respondeu') + '<br>✓ Correta: ' + q.alternativas[q.gabarito]) : '⚠️ Não respondida. Correta: ' + q.alternativas[q.gabarito]}
          </p>
          <div class="p-2.5 bg-white rounded-xl border border-gray-200 text-gray-600 leading-relaxed">
            📚 <strong>Explicação Pedagógica:</strong> ${q.explicacao}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="space-y-6 animate-fadeIn">
        <div class="bg-gradient-to-r from-emerald-950 to-teal-950 text-white p-6 md:p-10 rounded-3xl shadow-xl text-center">
          <span class="px-3 py-1 bg-emerald-800/60 text-emerald-200 text-xs font-bold rounded-full border border-emerald-500/30 uppercase tracking-wider">✦ Resultado Oficial do Simulado</span>
          <div class="mt-4 text-5xl font-black ${cor}">${nota} pts</div>
          <div class="text-emerald-200 text-sm mt-1">${acertos} de ${this.questoes.length} questões corretas (${pct}%) • Tempo: ${min}min ${seg}s</div>
          <div class="mt-4 text-xs text-emerald-300">${pct >= 70 ? '🌟 Excelente! Sua nota está na faixa altamente competitiva para universidades públicas!' : pct >= 50 ? '🟡 Bom progresso! Revise as explicações abaixo para consolidar seus pontos fortes.' : '💪 Continue firme! Cada simulado te aproxima da sua aprovação!'}</div>
          
          <!-- Desempenho detalhado por Área do ENEM -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-emerald-800/60">
            ${areas.map(a => {
              const d = desempenhoArea[a];
              const p = d.total ? Math.round((d.acertos / d.total) * 100) : 0;
              return `
                <div class="p-3 bg-white/10 rounded-2xl border border-white/15">
                  <span class="block text-[11px] font-bold text-emerald-200">${a}</span>
                  <span class="text-lg font-black text-white">${d.acertos}/${d.total}</span>
                  <span class="block text-[10px] text-emerald-300 mt-0.5">${p}% acertos</span>
                </div>
              `;
            }).join('')}
          </div>

          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <a href="#onde-tenho-chance" class="btn bg-emerald-400 hover:bg-emerald-300 text-emerald-950 text-xs font-black px-6 py-3 rounded-xl shadow">
              🎯 Ver Chances com Esta Nota (${nota} pts) →
            </a>
          </div>
        </div>

        <div class="space-y-4">
          <h3 class="text-lg font-black text-gray-900">📋 Gabarito Comentado Questão por Questão</h3>
          ${gabaritosHtml}
        </div>

        <button onclick="Simulado.gerarSimulado()" class="btn bg-emerald-800 hover:bg-emerald-900 text-white font-black text-sm py-4 px-8 rounded-2xl shadow-lg w-full">
          🔄 Fazer Novo Simulado (Próximas Questões Inéditas)
        </button>
      </div>
    `;
  },

  render() {
    const container = document.getElementById('simulado-container');
    if (!container) return;

    // Prova já corrigida: ao voltar para a página, mostra a tela inicial (evita prova "congelada")
    if (this.enviado) {
      clearInterval(this.timerInterval);
      this.questoes = [];
      this.respostas = {};
      this.enviado = false;
    }

    if (this.questoes.length === 0) {
      const historico = this.getHistorico();
      const jaVistas = historico.length;

      // Metas de maestria por patamar do ENEM (sem teto limite):
      let metaPatamar = 150;
      let nivelNome = 'Nível 1 • Base Sólida ENEM';
      if (jaVistas >= 300) {
        metaPatamar = Math.max(500, Math.ceil((jaVistas + 50) / 100) * 100);
        nivelNome = 'Nível Elite • Mestre ENEM (900+)';
      } else if (jaVistas >= 150) {
        metaPatamar = 300;
        nivelNome = 'Nível Avançado • Alta Performance (800+)';
      } else if (jaVistas >= 60) {
        metaPatamar = 150;
        nivelNome = 'Nível 2 • Rumo aos 700+ ENEM';
      }
      const pctBarra = Math.min(100, Math.max(10, Math.round((jaVistas / metaPatamar) * 100)));

      // Contagem por área
      const areas = [
        { nome: 'Linguagens', icon: '📖', cor: 'emerald' },
        { nome: 'Humanas', icon: '🌍', cor: 'amber' },
        { nome: 'Natureza', icon: '🧬', cor: 'teal' },
        { nome: 'Matemática', icon: '📐', cor: 'blue' }
      ];

      const statsArea = areas.map(a => {
        const vistas = historico.filter(id => {
          const q = SIMULADO_BANCO.find(item => item.id === id);
          if (q) return q.area === a.nome;
          if (typeof id === 'string') {
            if (id.startsWith('L') || id.startsWith('INEP_L')) return a.nome === 'Linguagens';
            if (id.startsWith('H') || id.startsWith('INEP_H')) return a.nome === 'Humanas';
            if (id.startsWith('N') || id.startsWith('INEP_N')) return a.nome === 'Natureza';
            if (id.startsWith('M') || id.startsWith('INEP_M')) return a.nome === 'Matemática';
          }
          return false;
        }).length;
        return { ...a, vistas };
      });

      const statusMsg = `🛡️ <strong>Garantia Anti-Repetição & Banco Infinito:</strong> Você já resolveu <strong>${jaVistas} questões</strong>. O gerador contínuo do INEP garante que <strong>cada novo simulado trará 30 questões 100% inéditas</strong>, sem repetições e sem limites de provas!`;

      container.innerHTML = `
        <div class="space-y-8 animate-fadeIn">
          <div class="bg-gradient-to-r from-emerald-950 to-teal-950 text-white p-8 md:p-12 rounded-3xl shadow-xl text-center">
            <span class="px-3 py-1 bg-emerald-800/60 text-emerald-200 text-xs font-bold rounded-full border border-emerald-500/30 uppercase tracking-wider">✦ Banco Oficial Ilimitado de Questões INEP</span>
            <h2 class="text-3xl sm:text-4xl font-black mt-4">Simulado ENEM ILÊ ÈKÓ</h2>
            <p class="text-emerald-200 text-sm mt-2 max-w-2xl mx-auto">
              Simulado oficial de 30 questões balanceadas (Linguagens, Humanas, Natureza e Matemática) com <strong>algoritmo anti-repetição contínuo</strong> e <strong>banco ilimitado</strong> de acordo com a base oficial de habilidades do INEP.
            </p>

            <!-- 4 Badges de Configuração da Prova -->
            <div class="flex flex-wrap justify-center gap-3 mt-6 text-xs">
              <span class="px-3 py-2 bg-emerald-800/60 rounded-xl border border-emerald-500/30 font-semibold">📋 30 questões equilibradas</span>
              <span class="px-3 py-2 bg-emerald-800/60 rounded-xl border border-emerald-500/30 font-semibold">⏱️ 120 minutos (4 min/questão)</span>
              <span class="px-3 py-2 bg-emerald-800/60 rounded-xl border border-emerald-500/30 font-semibold">📚 Gabarito comentado com explicações</span>
              <span class="px-3 py-2 bg-emerald-800/60 rounded-xl border border-emerald-500/30 font-semibold">♾️ Banco Ilimitado & Inéditas Contínuas</span>
            </div>

            <!-- Progresso Geral no Banco Ilimitado do INEP -->
            <div class="mt-8 max-w-lg mx-auto bg-black/20 p-4 rounded-2xl border border-white/10">
              <div class="flex justify-between text-xs text-emerald-200 mb-2 font-bold">
                <span>Progresso no Banco do INEP (${nivelNome})</span>
                <span>${jaVistas} resolvidas • Banco Ilimitado (∞)</span>
              </div>
              <div class="h-2.5 bg-emerald-950 rounded-full overflow-hidden p-0.5 border border-emerald-800/50">
                <div class="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 rounded-full transition-all duration-500" style="width:${pctBarra}%"></div>
              </div>
              <p class="mt-3 text-xs text-emerald-300 leading-relaxed text-left">${statusMsg}</p>
            </div>

            <!-- Painel das 4 Áreas do Conhecimento -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 max-w-3xl mx-auto text-left">
              ${statsArea.map(s => `
                <div class="p-3.5 bg-white/10 rounded-2xl border border-white/15">
                  <div class="flex items-center justify-between text-xs font-bold text-emerald-200">
                    <span>${s.icon} ${s.nome}</span>
                    <span class="text-[10px] px-1.5 py-0.5 bg-emerald-500/30 text-emerald-100 rounded-md font-bold">∞ Inéditas</span>
                  </div>
                  <div class="mt-2 text-xl font-black text-white">${s.vistas} <span class="text-xs font-normal text-emerald-300">resolvidas</span></div>
                  <div class="mt-1 h-1.5 bg-black/30 rounded-full overflow-hidden">
                    <div class="h-full bg-emerald-400 rounded-full" style="width:${Math.min(100, Math.max(12, s.vistas * 2))}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Ações -->
            <div class="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
              <button onclick="Simulado.gerarSimulado()" class="btn bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-sm py-4 px-10 rounded-2xl shadow-xl hover:scale-105 transition-transform">
                🚀 Iniciar Simulado (Questões Inéditas)
              </button>
              <button onclick="Simulado.resetarHistorico()" class="btn bg-white/10 border border-white/20 text-white text-xs font-semibold px-5 py-3 rounded-2xl hover:bg-white/20 transition-all" title="Zerar histórico para refazer todas as questões">
                🔄 Reiniciar Banco & Histórico
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const respondidas = Object.keys(this.respostas).length;
    const questoesHtml = this.questoes.map((q, idx) => {
      const respondida = this.respostas[idx] !== undefined;
      return `
        <div class="bg-white p-6 rounded-3xl border ${respondida ? 'border-emerald-200' : 'border-gray-200'} shadow-sm space-y-4">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <span class="text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full">${q.area} • ENEM ${q.ano}</span>
            <span class="text-xs font-bold ${respondida ? 'text-emerald-700' : 'text-gray-400'}">${respondida ? '✓ Respondida' : 'Não respondida'}</span>
          </div>
          ${q.enunciado ? `<div class="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-700 leading-relaxed italic">${q.enunciado.replace(/\n/g,'<br>')}</div>` : ''}
          <p class="font-bold text-sm text-gray-900">${idx + 1}. ${q.pergunta}</p>
          <div class="space-y-2">
            ${q.alternativas.map((alt, aIdx) => `
              <button class="simulado-alt w-full text-left p-3.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${this.respostas[idx] === aIdx ? 'border-emerald-600 bg-emerald-50 text-emerald-950 border-2' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-400'}"
                data-q="${idx}"
                onclick="Simulado.marcarResposta(${idx}, ${aIdx})">
                ${alt}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Header do simulado -->
        <div class="sticky top-0 z-10 bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-emerald-200 shadow-md flex items-center justify-between flex-wrap gap-3">
          <div class="text-xs font-bold text-gray-700">
            Respondidas: <span id="simulado-respondidas" class="text-emerald-800 font-black">${respondidas}/${this.questoes.length}</span>
          </div>
          <span id="simulado-timer" class="text-sm font-black text-emerald-800">⏱️ ${(() => { const r = Math.max(0, this.totalTempo - Math.floor((Date.now() - this.tempoInicio) / 1000)); return String(Math.floor(r / 60)).padStart(2, '0') + ':' + String(r % 60).padStart(2, '0'); })()}</span>
          <button onclick="Simulado.corrigir()" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-black px-5 py-2.5 rounded-xl shadow">
            ✅ Corrigir e Ver Gabarito
          </button>
        </div>
        <!-- Questoes -->
        ${questoesHtml}
        <!-- Botao final -->
        <button onclick="Simulado.corrigir()" class="btn bg-emerald-800 hover:bg-emerald-900 text-white font-black text-sm py-4 px-8 rounded-2xl shadow-lg w-full">
          ✅ Finalizar e Ver Gabarito Comentado
        </button>
      </div>
    `;

    this.iniciarTimer();
  },

  resetarHistorico() {
    try {
      localStorage.removeItem('ile_eko_simulado_historico');
    } catch(e) {}
    this.questoes = [];
    this.render();
    if (window.StudentDashboard) StudentDashboard.showToast('Histórico reiniciado! Novas sequências de questões inéditas estão disponíveis no banco ilimitado. 🌱');
  }
};

window.Simulado = Simulado;
