// Central de Dúvidas Frequentes & Guia do Vestibulando — ILÊ ÈKÓ
// Curadoria pedagógica oficial do Pré-Vestibular Social ILÊ ÈKÓ (IEAR / UFF)
// Funciona 100% offline, sem requisições de API externas, com busca em tempo real e categorias.

const DuvidasFrequentes = {
  activeCategory: 'todas',
  searchQuery: '',
  expandedIds: new Set([1]), // Primeira dúvida aberta por padrão

  categories: [
    { id: 'todas', label: '🌟 Todas as Dúvidas', count: 18 },
    { id: 'cotas', label: '📜 Lei de Cotas & Documentos', count: 5 },
    { id: 'sisu', label: '📊 ENEM, SISU & TRI', count: 5 },
    { id: 'redacao', label: '✍️ Redação Nota 1000', count: 3 },
    { id: 'permanencia', label: '🏠 Permanência & PNAES', count: 3 },
    { id: 'estudos', label: '📅 Rotina & Saúde Mental', count: 2 }
  ],

  duvidas: [
    // ---------------- COTAS & DOCUMENTAÇÃO ----------------
    {
      id: 1,
      category: 'cotas',
      categoryLabel: 'Lei de Cotas & Documentos',
      icon: '📜',
      question: 'Como funciona a Nova Lei de Cotas (Lei nº 14.723/2023)?',
      summary: 'Mudança histórica: agora todos os candidatos concorrem primeiro na Ampla Concorrência e o teto de renda caiu para 1 salário mínimo.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            A <strong>Lei Federal nº 14.723/2023</strong> modernizou e fortaleceu a Lei de Cotas nas universidades e institutos federais do Brasil. As principais mudanças são:
          </p>
          <div class="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2">
            <div class="flex items-start gap-2">
              <span class="text-emerald-700 font-black">1.</span>
              <div><strong>Concorrência Universal Primeiro:</strong> Todos os cotistas concorrem inicialmente às vagas da <em>Ampla Concorrência</em>. Se a sua nota for suficiente para passar na ampla, você entra por ela! As vagas reservadas da sua cota ficam então disponíveis para outros cotistas com notas menores.</div>
            </div>
            <div class="flex items-start gap-2">
              <span class="text-emerald-700 font-black">2.</span>
              <div><strong>Redução do Teto de Renda:</strong> O critério de baixa renda caiu de 1,5 salário mínimo para <strong>1 salário mínimo per capita</strong> (R$ 1.518,00 em 2026), focando o benefício nas famílias que mais precisam.</div>
            </div>
            <div class="flex items-start gap-2">
              <span class="text-emerald-700 font-black">3.</span>
              <div><strong>Inclusão de Quilombolas:</strong> Os povos quilombolas agora têm subcota específica garantida por lei, além de pretos, pardos, indígenas e pessoas com deficiência (PCD).</div>
            </div>
            <div class="flex items-start gap-2">
              <span class="text-emerald-700 font-black">4.</span>
              <div><strong>Prioridade na Permanência:</strong> Cotistas têm prioridade legal no recebimento de bolsas de assistência estudantil (PNAES).</div>
            </div>
          </div>
          <div class="flex items-center gap-2 pt-1 text-xs">
            <span class="text-emerald-800 font-bold">💡 Dica Prática:</span>
            <span>Use o nosso simulador para conferir as notas da sua modalidade de cota:</span>
            <a href="#notas-de-corte" class="text-emerald-700 font-bold underline hover:text-emerald-900">Ver Notas de Corte ↗</a>
          </div>
        </div>
      `
    },
    {
      id: 2,
      category: 'cotas',
      categoryLabel: 'Lei de Cotas & Documentos',
      icon: '🏫',
      question: 'Quem tem direito às cotas de escola pública nas federais (L1 a L14)?',
      summary: 'Exclusivamente quem cursou todo o Ensino Médio em escola pública regular, EJA ou ENCCEJA público.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>Para concorrer a qualquer vaga reservada pela Lei de Cotas (seja com critério de renda, PPI, PCD ou quilombola), a regra matriz e inegociável é:</p>
          <ul class="list-disc list-inside space-y-1.5 pl-2 font-medium text-gray-800">
            <li>Ter cursado o <strong>1º, 2º e 3º ano do Ensino Médio integralmente em escola pública brasileira</strong> (municipal, estadual ou federal como IFRJ, Pedro II, FAETEC, CEFET, etc.);</li>
            <li>Ou ter obtido a certificação do Ensino Médio por meio de <strong>EJA (Educação de Jovens e Adultos) em escola pública</strong>;</li>
            <li>Ou ter sido certificado pelo <strong>ENCCEJA</strong> realizado pela rede pública.</li>
          </ul>
          <div class="p-3 bg-red-50 rounded-xl border border-red-200 text-red-900 text-xs">
            <strong>⚠️ Atenção Fundamental:</strong> Se você estudou qualquer um dos 3 anos em colégio particular — <em>mesmo que com bolsa de estudos de 100% integral</em> —, a legislação federal <strong>não permite</strong> concorrer pelas cotas de escola pública. Nesse caso, você concorre pela Ampla Concorrência.
          </div>
        </div>
      `
    },
    {
      id: 3,
      category: 'cotas',
      categoryLabel: 'Lei de Cotas & Documentos',
      icon: '💵',
      question: 'Como é calculada a renda familiar per capita de 1 salário mínimo?',
      summary: 'Soma da renda bruta de todos os moradores da casa dividida pelo número total de residentes.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            A <strong>renda familiar bruta mensal per capita</strong> é a média do que cada pessoa que mora com você tem disponível por mês. O cálculo é simples:
          </p>
          <div class="p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-xs text-center text-gray-800">
            <strong>Renda Per Capita = (Soma dos rendimentos brutos de todos os moradores) ÷ (Número total de moradores)</strong>
          </div>
          <p><strong>Exemplo Prático:</strong></p>
          <p>Em uma casa moram 4 pessoas: mãe, pai e dois filhos. A mãe ganha R$ 2.000,00 e o pai faz bicos totalizando R$ 1.500,00. Os filhos não trabalham.</p>
          <ul class="list-disc list-inside pl-2 space-y-1 text-xs">
            <li>Renda total da casa: R$ 3.500,00</li>
            <li>Divisão por 4 moradores: <strong>R$ 875,00 por pessoa</strong></li>
            <li>Como R$ 875,00 é menor que o salário mínimo (R$ 1.518,00), a família <strong>tem direito pleno à cota de baixa renda</strong>!</li>
          </ul>
          <p class="text-xs text-gray-600">
            <strong>Documentos comprobatórios:</strong> Contracheques, extratos bancários dos últimos 3 meses, CTPS ou Folha Resumo do <em>CadÚnico</em> atualizada.
          </p>
        </div>
      `
    },
    {
      id: 4,
      category: 'cotas',
      categoryLabel: 'Lei de Cotas & Documentos',
      icon: '✊🏾',
      question: 'Como funciona a Banca de Heteroidentificação (Cotas PPI — Pretos e Pardos)?',
      summary: 'A banca avalia exclusivamente o fenótipo visível do candidato. Ancestralidade e testes de DNA não são considerados.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            A comissão de heteroidentificação é um procedimento legal e transparente criado pelas universidades públicas para validar a autodeclaração e combater fraudes nas cotas raciais.
          </p>
          <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-1.5">
            <p><strong>Critério Único: Fenótipo</strong></p>
            <p>A banca avalia o conjunto de características visíveis do candidato: tom de pele, textura do cabelo, formato do nariz e dos lábios. <em>Documentos de pais, avós, árvores genealógicas ou testes genéticos não são aceitos pela jurisprudência do STF.</em></p>
          </div>
          <p><strong>Dicas Importantes para o Dia da Banca:</strong></p>
          <ol class="list-decimal list-inside space-y-1 pl-2 text-xs">
            <li>Compareça com seu cabelo em formato natural (sem químicas recentes de alisamento);</li>
            <li>Não use maquiagem pesada, boné, touca, óculos escuros ou qualquer acessório que altere ou cubra o rosto;</li>
            <li>O procedimento é rápido, cordial e filmado para garantir o direito de ambas as partes;</li>
            <li>Caso a comissão inicial indefira a autodeclaração, você tem <strong>direito garantido a recurso</strong> perante uma nova banca recursal com outros avaliadores.</li>
          </ol>
        </div>
      `
    },
    {
      id: 5,
      category: 'cotas',
      categoryLabel: 'Lei de Cotas & Documentos',
      icon: '📂',
      question: 'Quais documentos devo providenciar com antecedência para a matrícula?',
      summary: 'Checklist completo para não correr o risco de perder a vaga após a aprovação no SISU.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>Não espere o resultado final sair para reunir a documentação. Várias universidades dão apenas <strong>48 a 72 horas</strong> para o envio dos arquivos digitais no sistema de pré-matrícula!</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <h5 class="font-bold text-gray-900 mb-1.5">📄 Documentos Pessoais Básicos:</h5>
              <ul class="space-y-1 list-disc list-inside text-gray-700">
                <li>Documento com foto (RG ou CNH);</li>
                <li>CPF (ou RG com número de CPF);</li>
                <li>Título de Eleitor + Quitação Eleitoral do TSE;</li>
                <li>Certificado de Reservista (homens 18–45 anos);</li>
                <li>Certidão de Nascimento ou Casamento;</li>
                <li>Comprovante de Residência recente (luz, água).</li>
              </ul>
            </div>
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <h5 class="font-bold text-gray-900 mb-1.5">🎓 Documentos Escolares & Cotas:</h5>
              <ul class="space-y-1 list-disc list-inside text-gray-700">
                <li>Certificado de Conclusão do Ensino Médio;</li>
                <li>Histórico Escolar completo de escola pública;</li>
                <li>Declaração de Conclusão (se o diploma não saiu);</li>
                <li>Para Cotas de Renda: comprovantes de todos da casa;</li>
                <li>Para PCD: Laudo médico com CID recente.</li>
              </ul>
            </div>
          </div>
          <p class="text-xs text-emerald-800 font-medium">
            💡 Dica: Tenha todos esses documentos digitalizados em PDF legível no seu celular ou Google Drive.
          </p>
        </div>
      `
    },

    // ---------------- ENEM, SISU & TRI ----------------
    {
      id: 6,
      category: 'sisu',
      categoryLabel: 'ENEM, SISU & TRI',
      icon: '📈',
      question: 'O que é e como funciona a TRI (Teoria de Resposta ao Item) no ENEM?',
      summary: 'A TRI mede a coerência das suas respostas. Acertar questões fáceis valoriza seus acertos médios e difíceis.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            Muitos vestibulandos se assustam ao ver que duas pessoas que acertaram exatamente 30 questões de Matemática tiraram notas completamente diferentes (ex: uma tirou 720 e a outra tirou 610). Isso acontece por causa da <strong>TRI (Teoria de Resposta ao Item)</strong>.
          </p>
          <div class="p-3.5 bg-blue-50 rounded-xl border border-blue-200 space-y-2 text-xs text-blue-950">
            <p><strong>Como o algoritmo pensa:</strong></p>
            <p>O ENEM classifica cada questão em <em>fácil</em>, <em>média</em> ou <em>difícil</em>. Ele busca **coerência pedagógica**:</p>
            <ul class="list-disc list-inside space-y-1 pl-1">
              <li><strong>Candidato Coerente:</strong> Acerta as fáceis, acerta a maioria das médias e erra as difíceis. A TRI conclui que ele tem domínio da matéria e dá nota alta.</li>
              <li><strong>Candidato Incoerente:</strong> Erra questões muito fáceis mas acerta questões dificílimas. O sistema conclui que o acerto nas difíceis foi por <em>chute casual</em> e desvaloriza a pontuação.</li>
            </ul>
          </div>
          <p class="font-bold text-gray-900">
            🎯 A Regra de Ouro do ENEM: <strong>Nunca perca tempo no início brigando com questões longas e difíceis!</strong> Garanta primeiro todas as questões fáceis e diretas da prova.
          </p>
        </div>
      `
    },
    {
      id: 7,
      category: 'sisu',
      categoryLabel: 'ENEM, SISU & TRI',
      icon: '⚖️',
      question: 'Como funcionam os Pesos Diferentes nas Universidades (ex: UFF e UFRJ)?',
      summary: 'Cada universidade e cada curso define pesos de 1 a 5 para cada área, mudando radicalmente a sua média.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            Nem todo curso calcula a nota do ENEM pela média simples (soma das 5 notas dividida por 5). No SISU, a maioria das universidades públicas adota a <strong>Média Ponderada com Pesos Específicos</strong>:
          </p>
          <ul class="list-disc list-inside space-y-1 pl-2 text-xs">
            <li><strong>Medicina na UFRJ:</strong> Peso 3 para Redação e Peso 4 para Ciências da Natureza. Tirar 900 na Redação e 750 em Natureza alavanca a nota muito mais do que Humanas.</li>
            <li><strong>Direito na UFF:</strong> Dá pesos maiores para Ciências Humanas e Redação.</li>
            <li><strong>Engenharias:</strong> Costumam colocar peso 4 ou 5 em Matemática.</li>
          </ul>
          <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900">
            <strong>Calcule sua nota exata:</strong> Acesse a nossa <a href="#calculadora-enem" class="font-bold underline text-emerald-800 hover:text-emerald-950">Calculadora ENEM ILÊ ÈKÓ</a> para inserir suas notas e ver a média calculada automaticamente com os pesos de cada curso da UFF, UFRJ, UERJ e outras!
          </div>
        </div>
      `
    },
    {
      id: 8,
      category: 'sisu',
      categoryLabel: 'ENEM, SISU & TRI',
      icon: '🎯',
      question: 'Qual a diferença estratégica entre a 1ª Opção e a 2ª Opção no SISU?',
      summary: 'Cuidado fatal: se você for aprovado na 1ª opção, perde automaticamente a chance da 2ª e da Lista de Espera.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>Na hora de se inscrever no SISU, a ordem das suas opções é uma das decisões mais importantes:</p>
          <div class="space-y-2 text-xs">
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-gray-900">1ª Opção (Curso dos seus Sonhos):</strong> Deve ser o curso e a universidade que você realmente mais deseja fazer. Se for aprovado nela na chamada regular, você é convocado e não tem direito a escolher a 2ª opção.
            </div>
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-gray-900">2ª Opção (Alternativa Viável):</strong> Um curso de seu interesse com nota de corte mais próxima da sua realidade, ou o mesmo curso em outro turno ou campus.
            </div>
          </div>
          <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950">
            <strong>⚠️ Regra de Ouro:</strong> Se você for selecionado na sua 1ª opção, você <em>não pode</em> participar da lista de espera da 2ª opção. Só pode participar da lista de espera quem <strong>não foi aprovado em nenhuma das duas opções</strong> na chamada regular.
          </div>
        </div>
      `
    },
    {
      id: 9,
      category: 'sisu',
      categoryLabel: 'ENEM, SISU & TRI',
      icon: '⏳',
      question: 'Como funciona a Lista de Espera e por que vale tanto a pena acompanhar?',
      summary: 'Centenas de candidatos desistem ou não entregam documentos. Universidades convocam até a 7ª chamada!',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            Muitos vestibulandos acham que não passar na 1ª chamada regular significa que o ano está perdido. <strong>Isso é um mito perigoso!</strong>
          </p>
          <p>Em universidades gigantes como a <strong>UFF e a UFRJ</strong>, centenas de vagas sobram porque muitos candidatos foram aprovados em mais de um vestibular, desistem da matrícula ou não conseguem apresentar a documentação exigida a tempo.</p>
          <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1.5 text-xs text-emerald-950">
            <p><strong>Passo a Passo para Não Perder a Vaga:</strong></p>
            <ol class="list-decimal list-inside space-y-1 pl-1">
              <li>No último dia do SISU, se não foi convocado, clique no botão <strong>"Manifestar Interesse na Lista de Espera"</strong> no portal do MEC.</li>
              <li>A partir daí, o MEC encerra o SISU e entrega a lista para a universidade.</li>
              <li><strong>Monitore semanalmente a página oficial de ingresso da instituição</strong> (ex: <em>ingresso.uff.br</em>). As chamadas de reclassificação acontecem até semanas depois do início das aulas!</li>
            </ol>
          </div>
        </div>
      `
    },
    {
      id: 10,
      category: 'sisu',
      categoryLabel: 'ENEM, SISU & TRI',
      icon: '📍',
      question: 'O que é o Bônus Regional (Bonificação Estadual/Interior)?',
      summary: 'Acréscimo de 10% a 20% na nota final para quem concluiu o ensino médio na região do campus.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            A <strong>Bonificação Regional</strong> é uma política de equidade territorial adotada por diversas universidades federais e estaduais com campi no interior.
          </p>
          <p>
            Ela concede um bônus percentual (geralmente entre <strong>+10% e +20% sobre a média do ENEM</strong>) para estudantes que cursaram todo o Ensino Médio em escolas dos municípios próximos ou do mesmo estado.
          </p>
          <div class="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs">
            <p><strong>Exemplo:</strong> Se a sua média no ENEM foi 650 e a faculdade concede bônus de 10%, sua nota sobe para <strong>715 pontos</strong> no sistema!</p>
          </div>
          <div class="pt-1">
            <a href="#bonificacao-regional" class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline">
              🗺️ Consultar lista de universidades com Bônus Regional ↗
            </a>
          </div>
        </div>
      `
    },

    // ---------------- REDAÇÃO NOTA 1000 ----------------
    {
      id: 11,
      category: 'redacao',
      categoryLabel: 'Redação Nota 1000',
      icon: '✍️',
      question: 'Quais são as 5 Competências do ENEM e quanto vale cada uma?',
      summary: 'Cada competência vale de 0 a 200 pontos, totalizando 1000 pontos na nota final.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>A redação dissertativo-argumentativa do ENEM é corrigida por dois corretores independentes que avaliam 5 competências:</p>
          <div class="space-y-2 text-xs">
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-900">C1 (200 pts) — Domínio da Norma Culta:</strong> Avalia gramática, pontuação, ortografia, concordância e estrutura sintática.
            </div>
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-900">C2 (200 pts) — Compreensão do Tema e Repertório:</strong> Não tangenciar o tema e utilizar conceitos legítimos de sociologia, história, filosofia, arte ou literatura de forma produtiva.
            </div>
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-900">C3 (200 pts) — Projeto de Texto e Argumentação:</strong> Raciocínio lógico, defesa consistente de uma tese central e progressão textual sem contradições.
            </div>
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-900">C4 (200 pts) — Coesão e Conectivos:</strong> Uso variado e adequado de conectivos interparágrafos e intraparágrafos para ligar orações e ideias sem repetições cansativas.
            </div>
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-900">C5 (200 pts) — Proposta de Intervenção:</strong> Solução prática e cidadã contendo os 5 elementos obrigatórios detalhados.
            </div>
          </div>
          <div class="pt-1">
            <a href="#laboratorio-redacao" class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline">
              📝 Treinar no Laboratório de Redação ILÊ ÈKÓ ↗
            </a>
          </div>
        </div>
      `
    },
    {
      id: 12,
      category: 'redacao',
      categoryLabel: 'Redação Nota 1000',
      icon: '🎯',
      question: 'Quais são os 5 elementos OBRIGATÓRIOS da Proposta de Intervenção (C5)?',
      summary: 'Para garantir 200 pontos na C5: Agente, Ação, Meio/Modo, Efeito e Detalhamento.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>A Competência 5 é a forma mais fácil e garantida de somar 200 pontos no ENEM se você decorar a fórmula dos <strong>5 elementos obrigatórios</strong>:</p>
          <ol class="space-y-2 text-xs">
            <li class="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>1. Agente (Quem executa?):</strong> O órgão competente (ex: <em>Ministério da Educação</em>, <em>Ministério dos Direitos Humanos</em>, <em>Prefeituras Municipais</em>). Nunca use agentes genéricos como "alguém", "nós" ou "a sociedade".
            </li>
            <li class="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>2. Ação (O que deve ser feito?):</strong> Ação afirmativa e concreta com verbo no infinitivo ou futuro (ex: <em>deve implementar oficinas formativas de alfabetização midiática</em>).
            </li>
            <li class="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>3. Meio / Modo (Por onde? De que forma?):</strong> Instrumento de realização (ex: <em>por meio de convênios com universidades públicas e associações comunitárias...</em>).
            </li>
            <li class="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>4. Efeito / Finalidade (Para que?):</strong> Impacto e objetivo social da ação (ex: <em>a fim de capacitar a juventude na identificação de desinformação digital</em>).
            </li>
            <li class="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>5. Detalhamento (Explicação adicional):</strong> Uma oração explicando ou exemplificando um dos quatro itens acima (ex: detalhar o meio: <em>— tais como rodas de conversa semanais e cartilhas ilustrativas —</em>).
            </li>
          </ol>
        </div>
      `
    },
    {
      id: 13,
      category: 'redacao',
      categoryLabel: 'Redação Nota 1000',
      icon: '🚫',
      question: 'O que ZERA imediatamente a Redação do ENEM?',
      summary: 'Fuga ao tema, texto menor que 7 linhas, trechos desconexos ou desrespeito à estrutura dissertativa.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>Tirar nota zero na redação desqualifica o candidato automaticamente do SISU e do PROUNI. Veja o que você deve evitar a todo custo:</p>
          <ul class="list-disc list-inside space-y-1.5 pl-2 text-xs text-red-950 font-medium">
            <li><strong>Fuga Total ao Tema:</strong> Escrever sobre um assunto totalmente diferente do proposto pela banca examinadora.</li>
            <li><strong>Não atender ao tipo textual:</strong> Escrever em forma de poema, conto, narrativa, carta ou lista. O texto deve ser estritamente <em>dissertativo-argumentativo</em>.</li>
            <li><strong>Texto insuficiente:</strong> Redações com menos de 7 linhas escritas na folha oficial recebem nota zero sem correção.</li>
            <li><strong>Trecho deliberadamente desconexo:</strong> Inserir receitas culinárias, frases de deboche, mensagens políticas soltas ou hinos de futebol no meio dos parágrafos.</li>
            <li><strong>Folha de redação em branco:</strong> Mesmo que o rascunho esteja preenchido, a banca só corrige a folha definitiva.</li>
            <li><strong>Identificação:</strong> Assinar o nome, desenhar ou colocar símbolos que identifiquem sua autoria fora do campo de assinatura.</li>
          </ul>
        </div>
      `
    },

    // ---------------- PERMANÊNCIA ESTUDANTIL & PNAES ----------------
    {
      id: 14,
      category: 'permanencia',
      categoryLabel: 'Permanência & PNAES',
      icon: '🏠',
      question: 'Passei na universidade pública, mas sou de baixa renda: como me manter?',
      summary: 'O PNAES garante auxílios mensais de moradia, transporte, alimentação e apoio financeiro.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            Entrar na faculdade pública é a primeira vitória; permanecer nela até a formatura é o compromisso social. O governo federal mantém o <strong>PNAES (Programa Nacional de Assistência Estudantil)</strong> com recursos geridos pelas Pró-Reitorias de Assuntos Estudantis (como a <strong>PROAES na UFF</strong> ou a <strong>PR7 na UFRJ</strong>).
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-950">🏠 Auxílio Moradia:</strong>
              <p class="text-gray-600 mt-1">Valor financeiro mensal (em torno de R$ 400 a R$ 600) ou vaga na Moradia Estudantil do campus para quem mora longe de sua família.</p>
            </div>
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-950">🚌 Auxílio Transporte:</strong>
              <p class="text-gray-600 mt-1">Subsídio mensal para despesas de deslocamento diário entre casa e faculdade.</p>
            </div>
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-950">🍛 Gratuidade no RU:</strong>
              <p class="text-gray-600 mt-1">Acesso gratuito às refeições diárias (almoço e jantar) no Restaurante Universitário.</p>
            </div>
            <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-emerald-950">👶 Auxílio Creche / Apoio:</strong>
              <p class="text-gray-600 mt-1">Para mães e pais estudantes com filhos pequenos, além de bolsas de apoio acadêmico.</p>
            </div>
          </div>
          <p class="text-xs text-emerald-800">
            👉 Calcule sua elegibilidade no módulo: <a href="#permanencia-estudantil" class="font-bold underline hover:text-emerald-950">Simulador de Permanência Estudantil ↗</a>
          </p>
        </div>
      `
    },
    {
      id: 15,
      category: 'permanencia',
      categoryLabel: 'Permanência & PNAES',
      icon: '🍽️',
      question: 'Como funciona o Restaurante Universitário (RU) nas federais? Quanto custa?',
      summary: 'Almoço e jantar com custo simbólico (R$ 0,70 na UFF) ou 100% gratuito para estudantes vulneráveis.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            O <strong>Restaurante Universitário (Bandejão)</strong> é um dos maiores pilares da permanência estudantil. Oferece refeições completas balanceadas por nutricionistas (prato principal, guarnição, salada fresca, opção vegetariana/vegana, suco e sobremesa).
          </p>
          <ul class="list-disc list-inside space-y-1.5 pl-2 text-xs">
            <li><strong>Na UFF:</strong> A refeição custa apenas <strong>R$ 0,70</strong> para qualquer aluno de graduação regular.</li>
            <li><strong>Gratuidade Total (R$ 0,00):</strong> Estudantes cotistas com renda familiar comprovada na PROAES têm direito à isenção de 100% nas refeições.</li>
            <li><strong>Na UFRJ:</strong> Custa R$ 2,00 por refeição, também com gratuidade integral para bolsistas de vulnerabilidade.</li>
            <li><strong>Horários:</strong> Funciona nos turnos de almoço (11h às 14h) e jantar (17h30 às 20h) em dias letivos.</li>
          </ul>
        </div>
      `
    },
    {
      id: 16,
      category: 'permanencia',
      categoryLabel: 'Permanência & PNAES',
      icon: '🔬',
      question: 'É possível conseguir bolsas remuneradas de pesquisa logo nos primeiros períodos?',
      summary: 'Bolsas de Iniciação Científica (PIBIC), Extensão e Monitoria pagam R$ 700/mês e impulsionam o currículo.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            <strong>Sim!</strong> A universidade pública não é só sala de aula — ela é fundamentada no tripé <em>Ensino, Pesquisa e Extensão</em>. Você pode concorrer a bolsas remuneradas já a partir do 2º período letivo:
          </p>
          <div class="space-y-2 text-xs">
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-gray-900">Bolsas PIBIC / PIBITI (Pesquisa Científica):</strong> Financiadas pelo CNPq ou FAPERJ. Você desenvolve um projeto de pesquisa com a orientação de um professor (valor de <strong>R$ 700,00 mensais</strong>).
            </div>
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-gray-900">Bolsas de Extensão Comunitária:</strong> Atuação em projetos de intervenção direta com escolas públicas, comunidades e movimentos sociais.
            </div>
            <div class="p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <strong class="text-gray-900">Monitoria de Disciplinas:</strong> Ajuda outros estudantes em matérias que você já cursou e foi aprovado com nota de destaque.
            </div>
          </div>
        </div>
      `
    },

    // ---------------- ROTINA DE ESTUDOS & SAÚDE MENTAL ----------------
    {
      id: 17,
      category: 'estudos',
      categoryLabel: 'Rotina & Saúde Mental',
      icon: '⏰',
      question: 'Como estudar para o ENEM trabalhando o dia todo ou cuidando da família?',
      summary: 'Qualidade supera quantidade: 2 horas de estudo ativo e focado rendem mais do que 6 horas de estudo passivo.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>A realidade da maioria dos alunos do pré-vestibular social é a dupla ou tripla jornada. Para fazer seu tempo render:</p>
          <div class="space-y-2 text-xs">
            <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>1. Priorize o Estudo Ativo:</strong> Em vez de gastar horas lendo textos longos passivamente, resolva questões de provas anteriores comentadas. Quando errar uma questão, volte na teoria especificamente daquele ponto.
            </div>
            <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>2. Foco nas Disciplinas de Maior Alavancagem:</strong> <strong>Redação e Matemática Básica</strong> são as áreas onde a sua nota sobe mais rápido na TRI. Garantir 800+ na redação e 700+ em matemática eleva a média final para disputar quase qualquer curso.
            </div>
            <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <strong>3. Utilize o Nosso Planner Semanal:</strong> Organize seus 3 blocos de estudo diários sem sobrecarregar sua rotina.
            </div>
          </div>
          <div class="pt-1">
            <a href="#cronograma-estudos" class="text-xs font-bold text-emerald-800 underline hover:text-emerald-950">
              📅 Montar meu Planner de Estudos no ILÊ ÈKÓ ↗
            </a>
          </div>
        </div>
      `
    },
    {
      id: 18,
      category: 'estudos',
      categoryLabel: 'Rotina & Saúde Mental',
      icon: '🧘🏾',
      question: 'Como lidar com o nervosismo e a ansiedade no dia da prova?',
      summary: 'Estratégia de prova com ordem certa, hidratação e tranquilidade emocional.',
      answer: `
        <div class="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>O preparo emocional no dia da prova vale tanto quanto o estudo teórico:</p>
          <ul class="list-disc list-inside space-y-1.5 pl-2 text-xs text-gray-800">
            <li><strong>Ordem de Prova Inteligente:</strong> Abra o caderno e leia a proposta de redação primeiro. Enquanto seu subconsciente processa o tema, responda 15 a 20 questões fáceis de Linguagens ou Humanas. Depois faça o rascunho da redação e passe a limpo com calma.</li>
            <li><strong>Não discuta gabarito na saída:</strong> No intervalo entre o 1º e o 2º domingo de prova, evite conferir gabaritos não-oficiais na internet. Isso só aumenta a ansiedade e prejudica a concentração para a prova de Exatas e Natureza.</li>
            <li><strong>Lembre-se de sua trajetória:</strong> Você se dedicou e tem o direito de ocupar o espaço universitário público. Confie no seu processo!</li>
          </ul>
        </div>
      `
    }
  ],

  init() {
    this.render();
    this.bindEvents();
  },

  bindEvents() {
    const searchInput = document.getElementById('faq-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.setSearch(e.target.value);
      });
    }
  },

  setCategory(cat) {
    this.activeCategory = cat;
    this.render();
  },

  setSearch(query) {
    this.searchQuery = (query || '').trim().toLowerCase();
    this.render();
  },

  toggle(id) {
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
    this.renderAccordionStateOnly();
  },

  expandAll() {
    const visibleList = this.getFilteredDuvidas();
    visibleList.forEach(item => this.expandedIds.add(item.id));
    this.renderAccordionStateOnly();
  },

  collapseAll() {
    this.expandedIds.clear();
    this.renderAccordionStateOnly();
  },

  getFilteredDuvidas() {
    return this.duvidas.filter(item => {
      // Filtro de Categoria
      const matchesCat = this.activeCategory === 'todas' || item.category === this.activeCategory;
      if (!matchesCat) return false;

      // Filtro de Busca
      if (!this.searchQuery) return true;
      const haystack = (item.question + ' ' + item.summary + ' ' + item.categoryLabel + ' ' + item.answer).toLowerCase();
      return haystack.includes(this.searchQuery);
    });
  },

  render() {
    const container = document.getElementById('faq-items-container');
    const categoriesContainer = document.getElementById('faq-category-pills');
    const countEl = document.getElementById('faq-results-count');

    // 1. Renderiza os botões de categorias (Pills)
    if (categoriesContainer) {
      let pillsHtml = '';
      this.categories.forEach(cat => {
        const isActive = this.activeCategory === cat.id;
        const activeClasses = 'bg-emerald-800 text-white font-black shadow-md border-emerald-800';
        const inactiveClasses = 'bg-white text-gray-700 hover:bg-emerald-50 hover:text-emerald-900 border-gray-200 font-semibold';
        
        pillsHtml += `
          <button type="button" onclick="DuvidasFrequentes.setCategory('${cat.id}')"
            class="px-3.5 py-1.5 rounded-full text-xs border transition-all whitespace-nowrap flex items-center gap-1.5 ${isActive ? activeClasses : inactiveClasses}">
            <span>${cat.label}</span>
          </button>
        `;
      });
      categoriesContainer.innerHTML = pillsHtml;
    }

    // 2. Filtra as dúvidas
    const filtered = this.getFilteredDuvidas();

    if (countEl) {
      countEl.innerHTML = `Mostrando <strong>${filtered.length}</strong> ${filtered.length === 1 ? 'dúvida oficial' : 'dúvidas oficiais'}${this.searchQuery ? ` para a busca "<em>${this.searchQuery}</em>"` : ''}`;
    }

    // 3. Renderiza a lista de dúvidas
    if (!container) return;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="p-12 text-center bg-white rounded-3xl border border-gray-200 shadow-sm space-y-4 animate-fadeIn">
          <div class="text-4xl">🔍</div>
          <h4 class="text-lg font-bold text-gray-800">Nenhuma dúvida encontrada para sua busca</h4>
          <p class="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            Não encontramos resultados para "<strong>${this.searchQuery}</strong>". Tente outras palavras como <em>cota, redação, SISU, UFF, bolsa ou TRI</em>.
          </p>
          <div class="pt-2">
            <button type="button" onclick="document.getElementById('faq-search-input').value=''; DuvidasFrequentes.setSearch('');"
              class="px-4 py-2 bg-emerald-800 text-white text-xs font-bold rounded-xl hover:bg-emerald-900 transition-colors shadow-sm">
              Limpar Busca e Ver Todas
            </button>
          </div>
        </div>
      `;
      return;
    }

    let itemsHtml = '';
    filtered.forEach(item => {
      const isExpanded = this.expandedIds.has(item.id);
      itemsHtml += `
        <article class="bg-white rounded-2xl sm:rounded-3xl border ${isExpanded ? 'border-emerald-300 shadow-md ring-1 ring-emerald-200/50' : 'border-gray-200 shadow-sm hover:border-gray-300'} transition-all overflow-hidden" id="faq-card-${item.id}">
          <header class="p-4 sm:p-6 cursor-pointer select-none flex items-start justify-between gap-4" onclick="DuvidasFrequentes.toggle(${item.id})">
            <div class="flex items-start gap-3.5 flex-1 text-left">
              <span class="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center text-lg shrink-0 border border-emerald-100 shadow-xs">
                ${item.icon}
              </span>
              <div class="space-y-1 flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-gray-100 text-gray-700">
                    ${item.categoryLabel}
                  </span>
                </div>
                <h3 class="font-bold text-sm sm:text-base text-gray-900 hover:text-emerald-950 transition-colors">
                  ${item.question}
                </h3>
                <p class="text-xs text-gray-500 line-clamp-1 sm:line-clamp-none">
                  ${item.summary}
                </p>
              </div>
            </div>
            <button type="button" class="w-8 h-8 rounded-full bg-gray-100 text-gray-600 hover:bg-emerald-100 hover:text-emerald-900 flex items-center justify-center text-xs shrink-0 transition-transform ${isExpanded ? 'rotate-180 bg-emerald-100 text-emerald-900' : ''}" aria-label="Expandir ou recolher resposta">
              ▼
            </button>
          </header>
          
          <div id="faq-body-${item.id}" class="${isExpanded ? 'block' : 'hidden'} border-t border-emerald-100 bg-gray-50/40 p-4 sm:p-6 animate-fadeIn">
            ${item.answer}
          </div>
        </article>
      `;
    });

    container.innerHTML = itemsHtml;
  },

  renderAccordionStateOnly() {
    const filtered = this.getFilteredDuvidas();
    filtered.forEach(item => {
      const isExpanded = this.expandedIds.has(item.id);
      const card = document.getElementById(`faq-card-${item.id}`);
      const body = document.getElementById(`faq-body-${item.id}`);
      if (card && body) {
        if (isExpanded) {
          card.classList.add('border-emerald-300', 'shadow-md', 'ring-1', 'ring-emerald-200/50');
          card.classList.remove('border-gray-200', 'shadow-sm');
          body.classList.remove('hidden');
          const btn = card.querySelector('header button');
          if (btn) btn.classList.add('rotate-180', 'bg-emerald-100', 'text-emerald-900');
        } else {
          card.classList.remove('border-emerald-300', 'shadow-md', 'ring-1', 'ring-emerald-200/50');
          card.classList.add('border-gray-200', 'shadow-sm');
          body.classList.add('hidden');
          const btn = card.querySelector('header button');
          if (btn) btn.classList.remove('rotate-180', 'bg-emerald-100', 'text-emerald-900');
        }
      }
    });
  }
};

// Compatibilidade total com chamadas legadas
window.DuvidasFrequentes = DuvidasFrequentes;
window.IAAdvisor = {
  init: () => DuvidasFrequentes.init(),
  renderChat: () => DuvidasFrequentes.render(),
  updateStatusUI: () => {},
  openGeminiKeyModal: () => {},
  sendMessage: (q) => {
    DuvidasFrequentes.setSearch(q);
    const input = document.getElementById('faq-search-input');
    if (input) input.value = q;
  }
};
