// Guias Oficiais de Formas de Ingresso - ILÊ ÈKÓ
// Estruturados com 'O que é', 'Como funciona', 'Critérios' e 'Passo a Passo'
// Fontes: Ministério da Educação (MEC), INEP, Portal Único de Acesso e Lei Federal nº 14.723/2023

const FORMAS_INGRESSO_DATA = {
  sisu: {
    title: "SISU 2025 — Sistema de Seleção Unificada",
    badge: "Universidades Públicas Gratuitas (Federais e Estaduais)",
    oque: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-3">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>🏛️</span> O que é o SISU?
        </h4>
        <p class="text-sm text-gray-700 leading-relaxed">
          O <strong>Sistema de Seleção Unificada (SISU)</strong> é o portal digital oficial do Ministério da Educação (MEC) pelo qual instituições públicas de ensino superior (Universidades Federais, Estaduais e Institutos Federais) oferecem <strong>vagas 100% gratuitas</strong> para estudantes de todo o Brasil utilizando exclusivamente a nota do Exame Nacional do Ensino Médio (ENEM) mais recente.
        </p>
        <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900">
          <strong>✓ Sem mensalidades:</strong> Todas as universidades do SISU (como UFRJ, UFF, UNIRIO, UFMG, USP, UnB) são públicas, gratuitas e de excelência.
        </div>
      </div>
    `,
    comofunciona: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-4">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>⚙️</span> Como Funciona o SISU Passo a Passo:
        </h4>
        <ol class="space-y-3 text-xs sm:text-sm text-gray-700">
          <li class="flex items-start gap-2.5 p-2 rounded-xl bg-gray-50 border border-gray-100">
            <span class="font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">1</span>
            <div>
              <strong>Inscrição Gratuita:</strong> Você acessa o portal <em>acessounico.mec.gov.br/sisu</em> com sua conta Gov.br durante o prazo do edital oficial.
            </div>
          </li>
          <li class="flex items-start gap-2.5 p-2 rounded-xl bg-gray-50 border border-gray-100">
            <span class="font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">2</span>
            <div>
              <strong>Escolha de até 2 Opções de Curso:</strong> Você seleciona em ordem de preferência a instituição, campus, curso, turno e modalidade (Ampla Concorrência ou Cota).
            </div>
          </li>
          <li class="flex items-start gap-2.5 p-2 rounded-xl bg-gray-50 border border-gray-100">
            <span class="font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">3</span>
            <div>
              <strong>Notas de Corte Parciais Diárias:</strong> À meia-noite de cada dia de inscrição, o sistema calcula a nota de corte para cada curso. Você pode alterar suas escolhas quantas vezes quiser até o último segundo!
            </div>
          </li>
          <li class="flex items-start gap-2.5 p-2 rounded-xl bg-gray-50 border border-gray-100">
            <span class="font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">4</span>
            <div>
              <strong>A Estratégia da Lista de Espera:</strong> Se não for aprovado na chamada regular, você deve manifestar interesse na Lista de Espera da 1ª ou 2ª opção. As universidades chegam a convocar até a 7ª chamada!
            </div>
          </li>
        </ol>
      </div>
    `
  },

  prouni: {
    title: "PROUNI — Programa Universidade para Todos",
    badge: "Bolsas de Estudo Integrais (100%) e Parciais (50%)",
    oque: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-3">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>🎓</span> O que é o PROUNI?
        </h4>
        <p class="text-sm text-gray-700 leading-relaxed">
          O <strong>PROUNI</strong> é o programa do Governo Federal gerido pelo MEC que concede <strong>bolsas de estudo integrais (100% gratuitas)</strong> e <strong>parciais (50% de desconto)</strong> em cursos de graduação em faculdades privadas conceituadas (como PUC-Rio, PUC-SP, Mackenzie, FGV, etc.) para estudantes brasileiros que ainda não possuem diploma de ensino superior.
        </p>
      </div>
    `,
    comofunciona: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-4">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>⚙️</span> Como Funciona o PROUNI e Critérios de Renda:
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
            <strong class="text-emerald-950 text-sm block mb-1">Bolsa Integral (100% Gratuita)</strong>
            <p class="text-emerald-800">Exige renda familiar bruta de até <strong>1,5 salário mínimo por pessoa</strong> da casa.</p>
          </div>
          <div class="p-4 bg-teal-50 rounded-xl border border-teal-200">
            <strong class="text-teal-950 text-sm block mb-1">Bolsa Parcial (50% de Desconto)</strong>
            <p class="text-teal-800">Exige renda familiar bruta de até <strong>3 salários mínimos por pessoa</strong> da casa.</p>
          </div>
        </div>

        <div class="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-700 space-y-2">
          <strong class="block text-gray-900 font-bold">Exemplo Prático de Cálculo da Renda Per Capita:</strong>
          <p>Some o rendimento bruto de todos os moradores da sua casa e divida pela quantidade de pessoas. Se mãe ganha R$ 1.800 e vivem 3 pessoas: R$ 1.800 ÷ 3 = R$ 600 por pessoa (abaixo de 1,5 salário mínimo, garantindo bolsa de 100%!).</p>
          <p><strong>Requisitos do ENEM:</strong> Mínimo de 450 pontos na média das 5 provas e não ter zerado a Redação.</p>
        </div>
      </div>
    `
  },

  fies: {
    title: "FIES & FIES Social — Financiamento Estudantil",
    badge: "Financiamento de até 100% com Juros Zero",
    oque: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-3">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>💰</span> O que é o FIES e o FIES Social?
        </h4>
        <p class="text-sm text-gray-700 leading-relaxed">
          O <strong>Fundo de Financiamento Estudantil (FIES)</strong> financia o valor das mensalidades de cursos de graduação em faculdades privadas bem avaliadas no MEC.
        </p>
        <p class="text-sm text-gray-700 leading-relaxed">
          Com a criação do <strong>FIES Social</strong>, estudantes com renda familiar per capita de até meio salário mínimo que estejam inscritos no <strong>CadÚnico</strong> podem financiar até <strong>100% do curso com juros zero</strong>!
        </p>
      </div>
    `,
    comofunciona: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-4">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>⚙️</span> Como Funciona o Pagamento do FIES:
        </h4>
        <ul class="space-y-2.5 text-xs sm:text-sm text-gray-700">
          <li class="flex items-start gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100">
            <span class="text-emerald-700 font-bold">1. Durante o Curso:</span>
            <span>O estudante paga apenas encargos operacionais e seguro de vida (valor simbólico).</span>
          </li>
          <li class="flex items-start gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100">
            <span class="text-emerald-700 font-bold">2. Após a Formatura:</span>
            <span>O financiamento só começa a ser cobrado quando o formando estiver empregado com carteira assinada ou renda formal. As parcelas são descontadas diretamente na fonte de forma proporcional aos seus ganhos reais.</span>
          </li>
          <li class="flex items-start gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100">
            <span class="text-emerald-700 font-bold">3. Se Estiver Desempregado:</span>
            <span>O pagamento das mensalidades é suspenso temporariamente até a reinserção no mercado de trabalho, impedindo que o estudante fique endividado.</span>
          </li>
        </ul>
      </div>
    `
  },

  cotas: {
    title: "Nova Lei de Cotas — Lei Federal nº 14.723/2023",
    badge: "Ações Afirmativas e Justiça Social no Ensino Superior",
    oque: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-3">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>📜</span> O que é a Nova Lei de Cotas (Lei 14.723)?
        </h4>
        <p class="text-sm text-gray-700 leading-relaxed">
          A <strong>Lei nº 14.723/2023</strong> aprimorou a legislação de cotas no Brasil, garantindo que no mínimo <strong>50% de todas as vagas</strong> de todas as universidades federais e institutos federais sejam destinadas a estudantes que cursaram integralmente o Ensino Médio em escolas públicas, com reservas para Pretos, Pardos, Indígenas (PPI), Quilombolas e Pessoas com Deficiência (PCD).
        </p>
      </div>
    `,
    comofunciona: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-4">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>⚙️</span> Como Funciona a Nova Regra de Classificação:
        </h4>
        <div class="space-y-3 text-xs sm:text-sm text-gray-700">
          <div class="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200">
            <strong class="text-emerald-950 font-bold block mb-1">1. Ampla Concorrência Prévia para Todos:</strong>
            <p>Todos os cotistas agora concorrem primeiro às vagas de Ampla Concorrência. Somente se a sua nota não for suficiente para entrar na Ampla é que a sua classificação vai para a reserva de cotas. Isso multiplicou as aprovações de estudantes de escola pública!</p>
          </div>
          <div class="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
            <strong class="text-gray-900 font-bold block mb-1">2. Inclusão Específica de Quilombolas:</strong>
            <p>Estudantes remanescentes de comunidades quilombolas possuem agora cota própria e garantida em todas as instituições federais.</p>
          </div>
          <div class="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
            <strong class="text-gray-900 font-bold block mb-1">3. Novo Teto de Renda Familiar:</strong>
            <p>O limite de renda familiar per capita para cotas sociais caiu de 1,5 para <strong>1 salário mínimo por pessoa</strong>, priorizando famílias de maior vulnerabilidade.</p>
          </div>
        </div>
      </div>
    `
  },

  vestibulares: {
    title: "Vestibulares Próprios e Programas Seriados",
    badge: "UERJ, USP/FUVEST, UNICAMP, UnB e UFJF",
    oque: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-3">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>📝</span> O que são Vestibulares Próprios e Seriados?
        </h4>
        <p class="text-sm text-gray-700 leading-relaxed">
          São processos seletivos autônomos organizados pelas próprias universidades estaduais e federais que não utilizam o SISU como forma principal de ingresso, com provas elaboradas por comissões acadêmicas específicas.
        </p>
      </div>
    `,
    comofunciona: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-4">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>⚙️</span> Como Funcionam os Principais Vestibulares:
        </h4>
        <ul class="space-y-2.5 text-xs sm:text-sm text-gray-700">
          <li class="p-3 bg-gray-50 rounded-xl border border-gray-100">
            <strong class="text-emerald-900 block font-bold">UERJ (Vestibular Estadual):</strong>
            <span>Realiza 2 Exames de Qualificação (questões objetivas de múltipla escolha) e 1 Exame Discursivo (Redação + duas provas discursivas específicas da carreira escolhida).</span>
          </li>
          <li class="p-3 bg-gray-50 rounded-xl border border-gray-100">
            <strong class="text-emerald-900 block font-bold">USP (FUVEST) & UNICAMP (COMVEST):</strong>
            <span>1ª fase com 90 questões de conhecimentos gerais e 2ª fase discursiva com redação e obras literárias de leitura obrigatória.</span>
          </li>
          <li class="p-3 bg-gray-50 rounded-xl border border-gray-100">
            <strong class="text-emerald-900 block font-bold">Programas de Avaliação Seriada (PAS / UnB e PISM / UFJF):</strong>
            <span>O estudante faz uma prova ao final de cada um dos três anos do Ensino Médio (Etapa 1, 2 e 3). O somatório acumulado garante vaga direta na universidade federal!</span>
          </li>
        </ul>
      </div>
    `
  },

  transferencia: {
    title: "Transferência Externa, Reopção e Portador de Diploma",
    badge: "Acesso por Vagas Ociosas e Mudança de Curso",
    oque: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-3">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>🔄</span> O que é Transferência Externa e Reopção?
        </h4>
        <p class="text-sm text-gray-700 leading-relaxed">
          São formas de ingresso em universidades públicas voltadas para quem já está matriculado em uma faculdade (pública ou privada) e deseja transferir de instituição, para quem deseja trocar de curso internamente (reopção) ou para quem já possui um diploma universitário e quer fazer uma segunda graduação.
        </p>
      </div>
    `,
    comofunciona: `
      <div class="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm space-y-4">
        <h4 class="text-lg font-black text-emerald-950 flex items-center gap-2">
          <span>⚙️</span> Como Funciona a Seleção por Vagas Ociosas:
        </h4>
        <ol class="space-y-2 text-xs sm:text-sm text-gray-700 list-decimal list-inside">
          <li><strong>Publicação do Edital de Vagas Ociosas:</strong> As universidades (como UFF, UFRJ e UERJ) publicam editais semestrais com as vagas remanescentes de alunos que desistiram ou se formaram.</li>
          <li><strong>Análise Curricular e Prova Específica:</strong> O candidato envia seu histórico acadêmico para aproveitamento de disciplinas e realiza prova de conhecimentos específicos.</li>
          <li><strong>Matrícula Direta:</strong> Uma vez aprovado, o aluno ingressa diretamente na faculdade pública sem precisar prestar o ENEM ou vestibular tradicional novamente!</li>
        </ol>
      </div>
    `
  }
};

const EDUCATIONAL_GUIDES = [
  {
    id: "guia-sisu",
    title: "SISU 2025: Guia Definitivo de Inscrição, Regras e Lista de Espera",
    category: "SISU (Universidades Públicas)",
    readTimeMinutes: 8,
    summary: "Como funciona a escolha de 1ª e 2ª opções, notas de corte parciais em tempo real, bonificações regionais e a estratégia vencedora da Lista de Espera.",
    content: FORMAS_INGRESSO_DATA.sisu.oque + FORMAS_INGRESSO_DATA.sisu.comofunciona
  },
  {
    id: "guia-prouni",
    title: "PROUNI: Como Conquistar Bolsas de Estudo Integrais (100%) e Parciais (50%)",
    category: "PROUNI (Bolsas em Privadas)",
    readTimeMinutes: 7,
    summary: "Critérios de renda familiar bruta per capita, cálculo passo a passo, notas mínimas no ENEM e documentação comprobatória.",
    content: FORMAS_INGRESSO_DATA.prouni.oque + FORMAS_INGRESSO_DATA.prouni.comofunciona
  },
  {
    id: "guia-fies",
    title: "FIES & FIES Social: Financiamento Estudantil com Juros Zero",
    category: "FIES (Financiamento)",
    readTimeMinutes: 6,
    summary: "Tudo sobre o FIES Social (100% de financiamento para famílias de baixa renda), carência e pagamento proporcional após se formar.",
    content: FORMAS_INGRESSO_DATA.fies.oque + FORMAS_INGRESSO_DATA.fies.comofunciona
  },
  {
    id: "guia-cotas-lei-atualizada",
    title: "Nova Lei de Cotas (Lei nº 14.723): O Que Mudou?",
    category: "Cotas & Ações Afirmativas",
    readTimeMinutes: 6,
    summary: "Conheça a regra da Ampla Concorrência prévia para todos os cotistas, a inclusão de quilombolas e a nova renda per capita.",
    content: FORMAS_INGRESSO_DATA.cotas.oque + FORMAS_INGRESSO_DATA.cotas.comofunciona
  },
  {
    id: "guia-vestibulares-proprios",
    title: "Vestibulares Próprios e Seriados: UERJ, USP, UNICAMP, UnB e UFJF",
    category: "Vestibulares Próprios",
    readTimeMinutes: 7,
    summary: "Entenda os processos seletivos de instituições renomadas que mantêm vestibular próprio ou avaliação seriada ao longo do Ensino Médio.",
    content: FORMAS_INGRESSO_DATA.vestibulares.oque + FORMAS_INGRESSO_DATA.vestibulares.comofunciona
  },
  {
    id: "guia-transferencia",
    title: "Transferência Externa e Segunda Graduação",
    category: "Reopção e Transferência",
    readTimeMinutes: 5,
    summary: "Como trocar de curso ou ingressar em uma universidade pública mesmo após já ter iniciado o ensino superior.",
    content: FORMAS_INGRESSO_DATA.transferencia.oque + FORMAS_INGRESSO_DATA.transferencia.comofunciona
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FORMAS_INGRESSO_DATA, EDUCATIONAL_GUIDES };
}
