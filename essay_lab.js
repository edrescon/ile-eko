// Laboratório de Redação C1-C5 — ILÊ ÈKÓ v2.0
// Análise pedagógica completa das 5 competências ENEM
// C5 com camada qualitativa: Coerência, Relação com argumentos, Direitos Humanos

const EssayLab = {

  init() { this.render(); },

  analyzeEssay() {
    const text = document.getElementById("essay-input-text")?.value || "";
    const resultsContainer = document.getElementById("essay-analysis-results");
    if (!resultsContainer) return;
    if (!text.trim() || text.trim().length < 80) {
      resultsContainer.innerHTML = `<div class="p-6 bg-amber-50 rounded-2xl border border-amber-200 text-center text-xs text-amber-800">✍️ Escreva pelo menos <strong>80 caracteres</strong> para receber a análise completa.</div>`;
      return;
    }
    const low = text.toLowerCase();
    const paragraphs = text.split(/\n\s*\n|\n/).filter(p => p.trim().length > 20);
    const wordCount = text.trim().split(/\s+/).length;
    const charCount = text.length;
    const estimatedLines = Math.round(charCount / 65);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 5).length;

    // C1 - Norma Culta
    const c1Score = (wordCount >= 200 && wordCount <= 500) ? 180 : wordCount >= 100 ? 140 : 80;
    const typoIndicators = (text.match(/\b(vc|pq|tbm|blz|né\s|ta\s)/gi) || []).length;
    const informalPenalty = typoIndicators > 2;
    const c1Feedback = wordCount < 100
      ? "⚠️ Texto muito curto. A banca exige estrutura completa (introdução, 2 desenvolvimentos e conclusão)."
      : wordCount < 150
        ? "⚠️ Extensão abaixo do esperado. Desenvolva melhor seus argumentos — ao menos 7 linhas por parágrafo."
        : wordCount > 550
          ? "⚠️ Textos muito longos podem indicar dificuldade de seleção. O ENEM valoriza objetividade e precisão."
          : informalPenalty
            ? "⚠️ Detectadas marcas de informalidade (vc, pq, né). Evite contrações — a C1 avalia a norma culta escrita."
            : "✓ Extensão e registro adequados para a proposta do ENEM.";

    // C2 - Repertório
    const repertoireTerms = {
      "filósofos/pensadores": ["rousseau","kant","marx","foucault","bourdieu","gramsci","arendt","nietzsche","beauvoir","tocqueville"],
      "dados/fontes": ["ibge","ipea","onu","unesco","oms","ocde","inep","relatório","pesquisa","estudo","estatística","censo","dados"],
      "legislação": ["constituição","artigo","lei","decreto","portaria","resolução","convenção","tratado","código"],
      "contexto histórico": ["século","período","movimento","revolução","reforma","contexto histórico","historicamente","colonialismo"],
      "referências culturais": ["literatura","obra","autor","escritor","filme","cinema","música","arte","manifesto","poema"]
    };
    let foundRepertoires = [];
    let reperCategories = [];
    Object.entries(repertoireTerms).forEach(([cat, terms]) => {
      const found = terms.filter(t => low.includes(t));
      if (found.length > 0) { foundRepertoires = [...foundRepertoires, ...found]; reperCategories.push(cat); }
    });
    const c2Score = Math.min(200, Math.max(80, reperCategories.length * 50));
    const c2Feedback = reperCategories.length === 0
      ? "⚠️ Nenhum repertório sociocultural detectado. Inclua: filósofo, dados do IBGE/ONU, legislação ou contexto histórico."
      : reperCategories.length === 1
        ? `✓ Repertório básico identificado (${reperCategories[0]}). Diversifique — combine dados estatísticos com referências teóricas.`
        : `✓ Repertório diversificado: ${reperCategories.slice(0,3).join(", ")}. Excelente base argumentativa!`;

    // C3 - Estrutura
    const c3Score = paragraphs.length >= 4 ? 200 : paragraphs.length === 3 ? 160 : paragraphs.length === 2 ? 120 : 80;
    const hasMarkers = ["portanto","dessa forma","diante disso","nesse sentido","percebe-se","nota-se","é evidente","em suma"].some(m => low.includes(m));
    const c3Feedback = paragraphs.length < 4
      ? `⚠️ ${paragraphs.length} parágrafo(s). O ENEM espera 4: Introdução (tese), Desenvolvimento 1, Desenvolvimento 2, Conclusão. Separe com linha em branco.`
      : hasMarkers
        ? "✓ Estrutura de 4 parágrafos completa, com marcadores argumentativos. Boa organização textual!"
        : "✓ 4 parágrafos identificados. Reforce a tese e a retomada na conclusão com marcadores como 'portanto', 'dessa forma'.";

    // C4 - Coesão
    const connectiveGroups = {
      "adição": ["ademais","outrossim","além disso","igualmente","bem como"],
      "conclusão": ["portanto","logo","assim","dessa forma","destarte","por conseguinte","diante disso"],
      "adversidade": ["contudo","entretanto","todavia","porém","no entanto","apesar disso"],
      "explicação": ["nesse sentido","com efeito","pois","visto que","uma vez que","já que"],
      "exemplificação": ["por exemplo","como","tal como","a exemplo"],
      "ordem": ["primeiramente","em seguida","por fim","antes de tudo","sob essa ótica"]
    };
    let foundConnectives = [];
    let connGroups = [];
    Object.entries(connectiveGroups).forEach(([grp, conns]) => {
      const found = conns.filter(c => low.includes(c));
      if (found.length > 0) { foundConnectives = [...foundConnectives, ...found]; connGroups.push(grp); }
    });
    const c4Score = Math.min(200, Math.max(80, connGroups.length * 35 + foundConnectives.length * 8));
    const c4Feedback = connGroups.length === 0
      ? "⚠️ Conectivos não detectados. Use: \"ademais\", \"contudo\", \"portanto\", \"nesse sentido\", \"sob essa ótica\"."
      : connGroups.length === 1
        ? `✓ Conectivos de ${connGroups[0]} identificados. Varie — combine adição, adversidade e conclusão.`
        : `✓ Boa variedade de conectivos: ${connGroups.join(", ")}. Isso confere fluidez e coesão!`;

    // C5 - 5 Elementos Formais
    const agentKw = ["ministério","mec","governo federal","governo","poder público","estado","escola","família","mídia","secretaria","poder legislativo","poder judiciário","ong","prefeitura","município","empresa","universidade","sociedade civil","terceiro setor"];
    const foundAgent = agentKw.find(a => low.includes(a));
    const actionKw = ["deve","devem","cabe ao","cabe à","criar","desenvolver","promover","distribuir","instituir","elaborar","implementar","fomentar","investir","capacitar","conscientizar","regulamentar","fiscalizar","ampliar","garantir","assegurar"];
    const foundAction = actionKw.find(a => low.includes(a));
    const meanKw = ["por meio de","por meio da","mediante","através de","por intermédio","com a alocação","via parceria","com o direcionamento","pela elaboração","pela criação","com o investimento"];
    const foundMean = meanKw.find(m => low.includes(m));
    const effectKw = ["a fim de","com o objetivo","para que","com a finalidade","no intuito","visando","com vistas","objetivando","de modo a","para diminuir","para combater","para garantir","para assegurar","para promover"];
    const foundEffect = effectKw.find(e => low.includes(e));
    const hasDetailing = text.includes("—") || text.includes(" - ") || text.includes("(") || text.includes("responsável") || text.includes("especializado") || (text.length > 250);

    const c5Elements = [
      { label: "Agente", icon: "👤", found: !!foundAgent, detail: foundAgent ? `Detectado: "${foundAgent}"` : "Quem vai agir? Ex: O Ministério da Educação, A Escola..." },
      { label: "Ação", icon: "⚡", found: !!foundAction, detail: foundAction ? `Detectado: "${foundAction}"` : "O que fazer? Ex: deve promover, cabe ao Estado criar..." },
      { label: "Meio/Modo", icon: "🔧", found: !!foundMean, detail: foundMean ? `Detectado: "${foundMean}"` : "Como? Ex: por meio de campanhas, mediante parceria..." },
      { label: "Finalidade", icon: "🎯", found: !!foundEffect, detail: foundEffect ? `Detectado: "${foundEffect}"` : "Para quê? Ex: a fim de garantir, com o objetivo de..." },
      { label: "Detalhamento", icon: "📝", found: hasDetailing, detail: hasDetailing ? "Detectado (travessão, aposto ou especificação)" : "Detalhe com travessão (—): ...por meio de campanhas — financiadas pelo MEC..." }
    ];
    const c5FormalScore = c5Elements.filter(e => e.found).length;
    const c5Score = c5FormalScore * 40;

    // CAMADA QUALITATIVA C5
    const problemWords = ["violência","preconceito","discriminação","desigualdade","exclusão","pobreza","racismo","machismo","analfabetismo","corrupção","poluição","desmatamento","vulnerabilidade"];
    const discussedProblem = problemWords.find(w => low.includes(w));
    const coherenceStatus = c5FormalScore >= 4 ? "Adequada" : c5FormalScore >= 2 ? "Parcial" : "Precisa melhorar";
    const coherenceStyle = c5FormalScore >= 4 ? "bg-emerald-50 border-emerald-200 text-emerald-800" : c5FormalScore >= 2 ? "bg-yellow-50 border-yellow-200 text-yellow-800" : "bg-red-50 border-red-200 text-red-800";
    const coherenceIcon = c5FormalScore >= 4 ? "✓" : c5FormalScore >= 2 ? "⚡" : "⚠️";
    const coherenceTip = c5FormalScore >= 4 ? "A proposta articula bem os elementos exigidos e dialoga com o tema desenvolvido." : c5FormalScore >= 2 ? "Proposta parcialmente construída. Adicione os elementos faltantes para fortalecer a C5." : "Construa a proposta de intervenção completa na conclusão — é onde mora a nota máxima em C5!";

    const hasArgLink = foundConnectives.length >= 2 && paragraphs.length >= 3;
    const argRelStatus = hasArgLink ? "Adequada" : paragraphs.length >= 3 ? "Parcial" : "Precisa melhorar";
    const argRelStyle = hasArgLink ? "bg-emerald-50 border-emerald-200 text-emerald-800" : paragraphs.length >= 3 ? "bg-yellow-50 border-yellow-200 text-yellow-800" : "bg-red-50 border-red-200 text-red-800";
    const argRelIcon = hasArgLink ? "✓" : paragraphs.length >= 3 ? "⚡" : "⚠️";
    const argRelTip = hasArgLink ? "A conclusão retoma os argumentos e propõe a intervenção de forma articulada — excelente!" : paragraphs.length >= 3 ? "Use conectivos conclusivos (\"Diante disso\", \"Portanto\") para ligar a proposta aos argumentos desenvolvidos." : "Certifique-se de que a conclusão retoma a tese e apresenta a intervenção como resposta ao problema discutido.";

    const dhViolation = ["eliminar","exterminar","expulsar","deportar","prender todos","matar","acabar com todos","banir"].some(v => low.includes(v));
    const dhStatus = dhViolation ? "Risco de violação" : "Adequado";
    const dhStyle = dhViolation ? "bg-red-50 border-red-200 text-red-800" : "bg-emerald-50 border-emerald-200 text-emerald-800";
    const dhIcon = dhViolation ? "⚠️" : "✓";
    const dhTip = dhViolation ? "ATENÇÃO: Detectada linguagem que pode ser interpretada como violação de Direitos Humanos. O ENEM pode anular a redação. Revise sua proposta." : "A proposta respeita a dignidade e os direitos fundamentais — requisito essencial para nota máxima em C5.";

    const totalScore = Math.min(1000, c1Score + c2Score + c3Score + c4Score + c5Score);
    const scoreColor = totalScore >= 900 ? "text-emerald-300" : totalScore >= 700 ? "text-yellow-300" : "text-orange-300";
    const scoreBadge = totalScore >= 900 ? "🌟 Faixa Nota 1000" : totalScore >= 800 ? "🟢 Excelente (800+)" : totalScore >= 700 ? "🟡 Bom desempenho" : totalScore >= 600 ? "🟠 Regular — Ajuste elementos" : "🔴 Atenção — Revise estrutura";

    // Salva nota da redação no localStorage para o Simulador de Compatibilidade
    localStorage.setItem('ile_eko_redacao_nota', totalScore.toString());

    resultsContainer.innerHTML = `
<div class="space-y-6 animate-fadeIn">
  <!-- NOTA ESTIMADA -->
  <div class="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-6 md:p-10 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-6">
    <div>
      <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-800/80 rounded-full text-emerald-200 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/30">✦ Diagnóstico Pedagógico — 5 Competências ENEM</span>
      <h3 class="text-4xl font-black">Nota Estimada: <span class="${scoreColor}">${totalScore}<span class="text-2xl text-emerald-300"> / 1000</span></span></h3>
      <p class="text-xs text-emerald-300 mt-2">${wordCount} palavras (~${estimatedLines} linhas) • ${paragraphs.length} parágrafos • ${sentences} frases</p>
      <p class="text-xs text-emerald-400 mt-1 italic">⚠️ Estimativa estrutural — a nota oficial ENEM envolve avaliação humana qualificada.</p>
    </div>
    <div class="text-center">
      <span class="px-5 py-3 bg-emerald-500 text-emerald-950 font-black text-sm rounded-2xl shadow inline-block">${scoreBadge}</span>
      <div class="mt-3 grid grid-cols-5 gap-1 text-[10px] text-center text-emerald-300">
        <div>C1<br><strong class="text-white">${c1Score}</strong></div>
        <div>C2<br><strong class="text-white">${c2Score}</strong></div>
        <div>C3<br><strong class="text-white">${c3Score}</strong></div>
        <div>C4<br><strong class="text-white">${c4Score}</strong></div>
        <div>C5<br><strong class="text-white">${c5Score}</strong></div>
      </div>
    </div>
  </div>

  <!-- C1 -->
  <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <h4 class="font-black text-gray-900 flex items-center gap-2"><span class="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-black">C1</span> Domínio da Norma Culta</h4>
      <span class="text-xs font-black px-3 py-1 ${c1Score >= 160 ? "bg-emerald-100 text-emerald-900" : "bg-yellow-100 text-yellow-900"} rounded-full">${c1Score}/200 pts</span>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
      <div class="p-3 bg-gray-50 rounded-xl border border-gray-200 text-center"><span class="block font-bold text-gray-500 text-[11px]">Palavras</span><span class="font-black text-gray-900">${wordCount}</span><span class="block text-gray-400">${wordCount >= 200 && wordCount <= 500 ? "✓ Ideal" : "⚡ Ajuste"}</span></div>
      <div class="p-3 bg-gray-50 rounded-xl border border-gray-200 text-center"><span class="block font-bold text-gray-500 text-[11px]">Linhas est.</span><span class="font-black text-gray-900">~${estimatedLines}</span><span class="block text-gray-400">${estimatedLines >= 7 ? "✓" : "⚠️"}</span></div>
      <div class="p-3 bg-gray-50 rounded-xl border border-gray-200 text-center"><span class="block font-bold text-gray-500 text-[11px]">Frases</span><span class="font-black text-gray-900">${sentences}</span><span class="block text-gray-400">${sentences >= 8 ? "✓ Bom" : "⚡"}</span></div>
      <div class="p-3 bg-gray-50 rounded-xl border border-gray-200 text-center"><span class="block font-bold text-gray-500 text-[11px]">Registro</span><span class="font-black text-gray-900">${informalPenalty ? "⚠️ Informal" : "✓ Formal"}</span></div>
    </div>
    <p class="text-xs text-gray-600 p-3 bg-gray-50 rounded-xl">${c1Feedback}</p>
  </div>

  <!-- C2 -->
  <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <h4 class="font-black text-gray-900 flex items-center gap-2"><span class="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-lg text-xs font-black">C2</span> Repertório Sociocultural</h4>
      <span class="text-xs font-black px-3 py-1 ${c2Score >= 160 ? "bg-emerald-100 text-emerald-900" : "bg-yellow-100 text-yellow-900"} rounded-full">${c2Score}/200 pts</span>
    </div>
    ${reperCategories.length > 0 ? `<div class="flex flex-wrap gap-2">${reperCategories.map(cat => `<span class="px-2.5 py-1 bg-blue-50 text-blue-800 border border-blue-200 rounded-lg text-xs font-semibold">✓ ${cat}</span>`).join("")}</div>` : ""}
    <p class="text-xs text-gray-600 p-3 bg-gray-50 rounded-xl">${c2Feedback}</p>
    ${reperCategories.length < 2 ? `<div class="p-3 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900">💡 <strong>Dica C2:</strong> Combine pelo menos 2 tipos de repertório: Ex: <em>"Segundo Bourdieu, o capital cultural..."</em> + <em>"dados do IBGE (2023) revelam que..."</em></div>` : ""}
  </div>

  <!-- C3 -->
  <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <h4 class="font-black text-gray-900 flex items-center gap-2"><span class="px-2 py-0.5 bg-purple-100 text-purple-800 rounded-lg text-xs font-black">C3</span> Seleção e Organização de Argumentos</h4>
      <span class="text-xs font-black px-3 py-1 ${c3Score >= 160 ? "bg-emerald-100 text-emerald-900" : "bg-yellow-100 text-yellow-900"} rounded-full">${c3Score}/200 pts</span>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
      ${["Introdução (Tese)","Desenvolvimento 1","Desenvolvimento 2","Conclusão (C5)"].map((step,i) => `<div class="p-3 rounded-xl border ${paragraphs.length > i ? "bg-emerald-50 border-emerald-200" : "bg-gray-50 border-dashed border-gray-200"}"><span class="block text-[10px] font-bold ${paragraphs.length > i ? "text-emerald-700" : "text-gray-400"}">${paragraphs.length > i ? "✓" : "○"} §${i+1}</span><span class="text-gray-600">${step}</span></div>`).join("")}
    </div>
    <p class="text-xs text-gray-600 p-3 bg-gray-50 rounded-xl">${c3Feedback}</p>
  </div>

  <!-- C4 -->
  <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <h4 class="font-black text-gray-900 flex items-center gap-2"><span class="px-2 py-0.5 bg-teal-100 text-teal-800 rounded-lg text-xs font-black">C4</span> Coesão e Mecanismos Linguísticos</h4>
      <span class="text-xs font-black px-3 py-1 ${c4Score >= 160 ? "bg-emerald-100 text-emerald-900" : "bg-yellow-100 text-yellow-900"} rounded-full">${c4Score}/200 pts</span>
    </div>
    ${foundConnectives.length > 0 ? `<div class="flex flex-wrap gap-1.5">${foundConnectives.slice(0,10).map(c => `<span class="px-2 py-0.5 bg-teal-50 text-teal-800 border border-teal-200 rounded-lg text-[11px] font-semibold">"${c}"</span>`).join("")}</div>` : ""}
    <p class="text-xs text-gray-600 p-3 bg-gray-50 rounded-xl">${c4Feedback}</p>
    ${connGroups.length < 3 ? `<div class="p-3 bg-teal-50 rounded-xl border border-teal-200 text-xs text-teal-900">💡 <strong>Dica C4:</strong> Varie os tipos: Adição (<em>ademais</em>), Contraposição (<em>contudo</em>), Conclusão (<em>portanto</em>), Explicação (<em>nesse sentido</em>).</div>` : ""}
  </div>

  <!-- C5 COMPLETO -->
  <div class="bg-white p-6 rounded-3xl border-2 border-emerald-200 shadow-sm space-y-5">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <h4 class="font-black text-gray-900 flex items-center gap-2"><span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-lg text-xs font-black">C5</span> Proposta de Intervenção — Análise Pedagógica Completa</h4>
      <span class="text-xs font-black px-3 py-1 ${c5Score >= 160 ? "bg-emerald-100 text-emerald-900" : "bg-yellow-100 text-yellow-900"} rounded-full">${c5Score}/200 • ${c5FormalScore}/5 elementos</span>
    </div>

    <div>
      <p class="text-xs font-bold text-gray-700 mb-3">📋 Identificação dos 5 Elementos Formais:</p>
      <div class="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
        ${c5Elements.map(el => `<div class="p-3.5 rounded-2xl border ${el.found ? "bg-emerald-50 border-emerald-200 text-emerald-950" : "bg-red-50 border-red-200 text-red-900"}"><div class="flex items-center gap-1.5 font-bold mb-1.5"><span>${el.icon}</span><span class="flex-1">${el.label}</span><span class="text-base">${el.found ? "✓" : "✗"}</span></div><p class="text-[11px] leading-relaxed opacity-80">${el.detail}</p></div>`).join("")}
      </div>
    </div>

    <div class="border-t border-emerald-100 pt-4 space-y-3">
      <p class="text-xs font-bold text-gray-700">🎓 Avaliação Qualitativa da Proposta:</p>

      <div class="flex items-start gap-3 p-4 rounded-2xl border ${coherenceStyle}">
        <span class="text-lg">${coherenceIcon}</span>
        <div class="flex-1">
          <div class="flex items-center justify-between flex-wrap gap-1 mb-1"><span class="font-bold text-xs">Coerência com o problema discutido</span><span class="font-black text-[11px] px-2 py-0.5 rounded-full bg-white/60 border">${coherenceStatus}</span></div>
          <p class="text-[11px] opacity-85">${coherenceTip}</p>
        </div>
      </div>

      <div class="flex items-start gap-3 p-4 rounded-2xl border ${argRelStyle}">
        <span class="text-lg">${argRelIcon}</span>
        <div class="flex-1">
          <div class="flex items-center justify-between flex-wrap gap-1 mb-1"><span class="font-bold text-xs">Relação com os argumentos desenvolvidos</span><span class="font-black text-[11px] px-2 py-0.5 rounded-full bg-white/60 border">${argRelStatus}</span></div>
          <p class="text-[11px] opacity-85">${argRelTip}</p>
        </div>
      </div>

      <div class="flex items-start gap-3 p-4 rounded-2xl border ${dhStyle}">
        <span class="text-lg">${dhIcon}</span>
        <div class="flex-1">
          <div class="flex items-center justify-between flex-wrap gap-1 mb-1"><span class="font-bold text-xs">Respeito aos Direitos Humanos</span><span class="font-black text-[11px] px-2 py-0.5 rounded-full bg-white/60 border">${dhStatus}</span></div>
          <p class="text-[11px] opacity-85">${dhTip}</p>
        </div>
      </div>
    </div>

    ${c5FormalScore < 5 ? `<div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900"><strong>💡 Modelo C5 Nota 200:</strong><br><em>"O [<strong>Agente</strong>: Ministério da Educação] deve [<strong>Ação</strong>: implementar] programas de letramento digital [<strong>Meio</strong>: por meio de parcerias com Institutos Federais], a fim de [<strong>Finalidade</strong>: democratizar o acesso à informação] — [<strong>Detalhamento</strong>: com formação de professores e distribuição de dispositivos para alunos de baixa renda]."</em></div>` : `<div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900">🌟 <strong>Todos os 5 elementos detectados!</strong> Verifique: sua proposta é <em>exequível</em> (pode ser realizada?), <em>coerente</em> (resolve o problema?) e <em>específica</em> (não é genérica demais?)</div>`}
  </div>
</div>`;
  },

  render() {
    const container = document.getElementById("essay-lab-container");
    if (!container) return;
    container.innerHTML = `
<div class="space-y-8">
  <div class="bg-white p-6 md:p-8 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
    <div>
      <span class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider rounded-full">✦ Laboratório Pedagógico • 5 Competências ENEM</span>
      <h3 class="text-2xl sm:text-3xl font-black text-gray-900 mt-2">Laboratório de Redação C1–C5</h3>
      <p class="text-xs sm:text-sm text-gray-600 mt-1">Escreva qualquer redação dissertativo-argumentativa e receba análise completa das <strong>5 competências do ENEM</strong> — incluindo avaliação qualitativa da C5 com Coerência, Relação com Argumentos e Direitos Humanos.</p>
    </div>
    <div class="grid grid-cols-5 gap-2 text-[11px] text-center">
      ${[{c:"C1",l:"Norma Culta",s:"bg-gray-100 text-gray-800 border-gray-200"},{c:"C2",l:"Repertório",s:"bg-blue-50 text-blue-800 border-blue-200"},{c:"C3",l:"Estrutura",s:"bg-purple-50 text-purple-800 border-purple-200"},{c:"C4",l:"Coesão",s:"bg-teal-50 text-teal-800 border-teal-200"},{c:"C5",l:"Proposta",s:"bg-emerald-50 text-emerald-800 border-emerald-200"}].map(x => `<div class="p-2 rounded-xl border ${x.s}"><span class="block font-black text-sm">${x.c}</span><span>${x.l}</span><span class="block font-bold text-[10px] mt-0.5">0–200 pts</span></div>`).join("")}
    </div>
    <div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900">
      <strong class="block mb-2">💡 Sugestões de temas (ou escreva sobre qualquer assunto):</strong>
      <div class="flex flex-wrap gap-2">
        ${["Desafios para a valorização da herança cultural africana no Brasil","Caminhos para combater a exclusão digital na educação pública","O estigma das doenças mentais na sociedade brasileira","A invisibilidade da mulher negra no mercado de trabalho","Desafios para a democratização do ensino superior","Impactos da desinformação na saúde pública"].map(t => `<span class="px-2.5 py-1 bg-white border border-emerald-300 rounded-lg cursor-pointer hover:bg-emerald-100 transition-colors text-[11px]" onclick="document.getElementById('essay-theme-display').textContent='Tema: ${t}'">${t}</span>`).join("")}
      </div>
    </div>
    <div id="essay-theme-display" class="text-sm text-gray-400 italic">← Clique em um tema ou escreva diretamente sobre qualquer assunto.</div>
  </div>

  <div class="bg-white p-6 md:p-8 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
    <h4 class="text-base font-black text-gray-900 flex items-center gap-2">
      <span>✍️</span> Escreva sua Redação
      <span class="ml-auto text-xs text-gray-400 font-normal hidden sm:inline">4 parágrafos: Introdução → D1 → D2 → Conclusão</span>
    </h4>
    <textarea id="essay-input-text" rows="18"
      placeholder="Escreva aqui sua redação dissertativo-argumentativa...&#10;&#10;Estrutura sugerida:&#10;§1 — Introdução: apresente o tema e sua tese&#10;§2 — Desenvolvimento 1: argumento + repertório (filósofo, dado, lei)&#10;§3 — Desenvolvimento 2: segundo argumento + exemplificação&#10;§4 — Conclusão: proposta de intervenção completa (Agente + Ação + Meio + Finalidade + Detalhamento)"
      class="w-full p-4 bg-gray-50 border border-gray-300 rounded-2xl text-xs sm:text-sm leading-relaxed text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all font-serif"></textarea>
    <div class="flex items-center justify-between pt-2 flex-wrap gap-3">
      <span class="text-xs text-gray-500">💡 Separe os parágrafos com linha em branco. Mínimo recomendado: ~200 palavras.</span>
      <button onclick="EssayLab.analyzeEssay()" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-6 py-3 rounded-xl shadow flex items-center gap-2">
        <span>🔍</span> Analisar Redação C1–C5
      </button>
    </div>
  </div>

  <div id="essay-analysis-results">
    <div class="p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center text-xs text-gray-500">
      Escreva sua redação e clique em "Analisar" para o diagnóstico completo das 5 competências ENEM com avaliação qualitativa da C5.
    </div>
  </div>
</div>`;
  }
};
window.EssayLab = EssayLab;
