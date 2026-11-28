// Motor "Descubra Onde Sua Nota Pode Chegar" - ILÊ ÈKÓ
// Comparação probabilística e histórica com notas de corte do SISU e Cursos Menos Concorridos

const MatchEngine = {
  selectedState: "TODOS",
  selectedQuota: "TODAS",
  activeTab: "TODOS", // 'TODOS' | 'HIGH' | 'MEDIUM' | 'COMPETITIVE' | 'ACCESSIBLE'
  currentScore: null,    // nota ativa escolhida pelo aluno (null = usar calculadora/padrão)
  scoreOriginLabel: "",  // descrição da origem da nota

  init() {
    this.render();
  },

  render() {
    const container = document.getElementById('match-results-container');
    if (!container) return;

    // Obtém a nota média do aluno salva na calculadora ou valor padrão 680
    let userScore = 680;
    const savedScores = localStorage.getItem('ile_eko_enem_scores');
    if (savedScores) {
      try {
        const parsed = JSON.parse(savedScores);
        userScore = (parsed.linguagens + parsed.humanas + parsed.natureza + parsed.matematica + parsed.redacao) / 5;
      } catch (e) {}
    }

    // Nota escolhida (manual, simulado, redação, combinada) tem prioridade
    if (this.currentScore !== null) {
      userScore = this.currentScore;
    }

    // Filtra cutoffs
    let results = CUTOFFS_DATA.filter(item => {
      if (this.selectedState !== "TODOS" && item.state !== this.selectedState) return false;
      if (this.selectedQuota !== "TODAS" && !item.competitionQuota.includes(this.selectedQuota)) return false;
      return true;
    });

    // Classifica em categorias
    const highMatch = [];
    const mediumMatch = [];
    const competitiveMatch = [];
    const accessibleMatch = []; // Cursos menos concorridos (abaixo de 660 pontos)

    results.forEach(item => {
      const diff = item.score - userScore;
      if (diff <= 3) {
        highMatch.push({ ...item, diff, status: 'high' });
      } else if (diff <= 25) {
        mediumMatch.push({ ...item, diff, status: 'medium' });
      } else {
        competitiveMatch.push({ ...item, diff, status: 'competitive' });
      }

      if (item.score <= 660) {
        accessibleMatch.push({ ...item, diff, status: 'accessible' });
      }
    });

    let html = `
      <!-- Cabeçalho de Resumo -->
      <div class="bg-white p-6 md:p-8 rounded-3xl border border-emerald-100 shadow-sm mb-8 flex flex-wrap items-center justify-between gap-6">
        <div>
          <span class="text-xs font-extrabold text-emerald-800 uppercase tracking-wider block mb-1">Sua Nota Média de Referência</span>
          <div class="text-4xl font-black text-emerald-950 font-['Space_Grotesk']">${userScore.toFixed(2)} pts</div>
          <p class="text-xs text-gray-500 mt-1">${this.scoreOriginLabel || 'Calculada a partir das 5 áreas do ENEM'}</p>
        </div>

        <!-- Painel de Entrada de Nota Personalizada -->
        <div class="w-full mt-4 p-5 bg-emerald-50 rounded-2xl border border-emerald-200">
          <h4 class="text-xs font-black text-emerald-950 mb-3">🎯 Simule com Qualquer Nota:</h4>
          <div class="flex flex-wrap items-center gap-3">
            <input type="number" id="match-custom-score" min="0" max="1000" step="0.5"
              placeholder="Digite uma nota (ex: 650)"
              class="w-48 p-2.5 bg-white border border-emerald-300 rounded-xl text-sm font-bold text-emerald-950 focus:ring-2 focus:ring-emerald-500"
              value="${userScore.toFixed(1)}" />
            <button onclick="MatchEngine.applyCustomScore()" class="btn bg-emerald-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-emerald-900">
              Recalcular
            </button>
            <button onclick="MatchEngine.importSimuladoScore()" class="btn bg-orange-100 text-orange-900 border border-orange-300 text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-orange-200">
              📝 Usar Nota do Simulado
            </button>
            <button onclick="MatchEngine.importCalculadoraScore()" class="btn bg-gray-100 text-gray-800 border border-gray-300 text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-gray-200">
              🧮 Usar Nota da Calculadora
            </button>
            <button onclick="MatchEngine.combinarSimuladoRedacao()" class="btn bg-purple-100 text-purple-900 border border-purple-300 text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-purple-200">
              ✍️+📝 Combinar Simulado + Redação
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <button onclick="MatchEngine.setTab('TODOS')" class="text-center px-4 py-2.5 rounded-2xl border transition-all ${this.activeTab === 'TODOS' ? 'bg-emerald-900 text-white border-emerald-900 shadow-md' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'}">
            <span class="text-[11px] font-bold block">Todos</span>
            <span class="text-base font-black">${results.length}</span>
          </button>
          <button onclick="MatchEngine.setTab('HIGH')" class="text-center px-4 py-2.5 rounded-2xl border transition-all ${this.activeTab === 'HIGH' ? 'bg-emerald-700 text-white border-emerald-700 shadow-md' : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'}">
            <span class="text-[11px] font-bold block">🟢 Alta (${highMatch.length})</span>
          </button>
          <button onclick="MatchEngine.setTab('MEDIUM')" class="text-center px-4 py-2.5 rounded-2xl border transition-all ${this.activeTab === 'MEDIUM' ? 'bg-amber-600 text-white border-amber-600 shadow-md' : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'}">
            <span class="text-[11px] font-bold block">🟡 Média (${mediumMatch.length})</span>
          </button>
          <button onclick="MatchEngine.setTab('ACCESSIBLE')" class="text-center px-4 py-2.5 rounded-2xl border transition-all ${this.activeTab === 'ACCESSIBLE' ? 'bg-teal-700 text-white border-teal-700 shadow-md' : 'bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-100'}">
            <span class="text-[11px] font-bold block">🌱 Menor Concorrência (${accessibleMatch.length})</span>
          </button>
          <button onclick="MatchEngine.setTab('COMPETITIVE')" class="text-center px-4 py-2.5 rounded-2xl border transition-all ${this.activeTab === 'COMPETITIVE' ? 'bg-red-700 text-white border-red-700 shadow-md' : 'bg-red-50 text-red-900 border-red-200 hover:bg-red-100'}">
            <span class="text-[11px] font-bold block">🔴 Alta Concorrência (${competitiveMatch.length})</span>
          </button>
        </div>
      </div>

      <!-- Aviso Metodológico -->
      <div class="p-4 bg-emerald-50 border-l-4 border-emerald-600 rounded-r-2xl text-xs text-emerald-950 mb-8 flex items-start gap-3 shadow-sm">
        <span class="text-lg">💡</span>
        <div>
          <strong>Transparência e Responsabilidade:</strong> As notas apresentadas são referências históricas do SISU/MEC. A concorrência varia anualmente. A ferramenta não garante aprovação, mas serve como um mapa seguro para suas escolhas no edital oficial.
        </div>
      </div>

      <!-- SEÇÃO ESPECIAL: Cursos com Menor Concorrência / Acesso Facilitado 🌱 -->
      ${(this.activeTab === 'TODOS' || this.activeTab === 'ACCESSIBLE') ? `
        <div class="mb-12 bg-gradient-to-br from-teal-950 via-emerald-900 to-emerald-950 text-white p-8 rounded-3xl shadow-xl">
          <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div class="flex items-center gap-3">
              <span class="p-2 rounded-xl bg-teal-500/20 text-teal-300 text-xl font-bold">🌱</span>
              <div>
                <h3 class="text-xl sm:text-2xl font-black text-white">Cursos com Menor Concorrência / Acesso Facilitado</h3>
                <p class="text-xs text-teal-200 mt-0.5">Notas de corte históricas entre 520 e 660 pontos (Pedagogia, Letras, História, Serviço Social, etc.)</p>
              </div>
            </div>
            <span class="text-xs font-extrabold px-3 py-1 bg-teal-800 rounded-full border border-teal-500/30 text-teal-200">
              ${accessibleMatch.length} Opções Mapeadas
            </span>
          </div>

          <p class="text-xs sm:text-sm text-emerald-100 leading-relaxed mb-6">
            <strong>Dica Estratégica ILÊ ÈKÓ:</strong> Cursos com notas de corte mais acessíveis são portas de entrada excelentes para o ambiente universitário federal. Muitos formam para concursos públicos com alta empregabilidade ou permitem posterior transferência interna de curso!
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${accessibleMatch.map(item => this.renderMatchCard(item, userScore, true)).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Seção 1: Alta Compatibilidade 🟢 -->
      ${(this.activeTab === 'TODOS' || this.activeTab === 'HIGH') ? `
        <div class="mb-10">
          <div class="flex items-center gap-3 mb-4">
            <span class="w-4 h-4 rounded-full bg-emerald-500 shadow-md shadow-emerald-500/50"></span>
            <h3 class="text-xl font-bold text-gray-900">Alta Compatibilidade Histórica (${highMatch.length} opções)</h3>
          </div>
          <p class="text-xs text-gray-600 mb-4">Sua nota está acima ou muito favorável em relação à nota de corte histórica.</p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${highMatch.length > 0 ? highMatch.map(item => this.renderMatchCard(item, userScore)).join('') : `
              <div class="col-span-full p-8 text-center bg-gray-50 border border-dashed rounded-2xl text-gray-500 text-sm">
                Nenhuma opção de alta compatibilidade com os filtros selecionados.
              </div>
            `}
          </div>
        </div>
      ` : ''}

      <!-- Seção 2: Compatibilidade Intermediária 🟡 -->
      ${(this.activeTab === 'TODOS' || this.activeTab === 'MEDIUM') ? `
        <div class="mb-10">
          <div class="flex items-center gap-3 mb-4">
            <span class="w-4 h-4 rounded-full bg-amber-500 shadow-md shadow-amber-500/50"></span>
            <h3 class="text-xl font-bold text-gray-900">Compatibilidade Intermediária (${mediumMatch.length} opções)</h3>
          </div>
          <p class="text-xs text-gray-600 mb-4">Sua nota está a até 25 pontos da nota de corte. Cenário promissor para chamadas subsequentes e Lista de Espera!</p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${mediumMatch.length > 0 ? mediumMatch.map(item => this.renderMatchCard(item, userScore)).join('') : `
              <div class="col-span-full p-8 text-center bg-gray-50 border border-dashed rounded-2xl text-gray-500 text-sm">
                Nenhuma opção intermediária com os filtros selecionados.
              </div>
            `}
          </div>
        </div>
      ` : ''}

      <!-- Seção 3: Mais Competitivo 🔴 -->
      ${(this.activeTab === 'TODOS' || this.activeTab === 'COMPETITIVE') ? `
        <div class="mb-10">
          <div class="flex items-center gap-3 mb-4">
            <span class="w-4 h-4 rounded-full bg-red-500 shadow-md shadow-red-500/50"></span>
            <h3 class="text-xl font-bold text-gray-900">Cursos de Alta Concorrência (${competitiveMatch.length} opções)</h3>
          </div>
          <p class="text-xs text-gray-600 mb-4">Cursos com nota histórica significativamente superior à sua pontuação cadastrada.</p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${competitiveMatch.length > 0 ? competitiveMatch.map(item => this.renderMatchCard(item, userScore)).join('') : ''}
          </div>
        </div>
      ` : ''}
    `;

    container.innerHTML = html;
  },

  renderMatchCard(item, userScore, isDarkTheme = false) {
    const diff = item.score - userScore;
    let badgeClass = "bg-emerald-100 text-emerald-800 border-emerald-300";
    let badgeText = `🟢 +${Math.abs(diff).toFixed(1)} pts acima`;
    
    if (diff > 0 && diff <= 25) {
      badgeClass = "bg-amber-100 text-amber-800 border-amber-300";
      badgeText = `🟡 -${diff.toFixed(1)} pts (Lista de Espera)`;
    } else if (diff > 25) {
      badgeClass = "bg-red-100 text-red-800 border-red-300";
      badgeText = `🔴 -${diff.toFixed(1)} pts (Mais Concorrido)`;
    }

    if (isDarkTheme) {
      return `
        <div class="p-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex flex-col justify-between hover:bg-white/15 transition-all">
          <div>
            <div class="flex items-start justify-between gap-2 mb-2">
              <span class="text-xs font-black px-2.5 py-1 bg-teal-400 text-teal-950 rounded-lg">${item.universityShortName}</span>
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-800/80 text-emerald-200 border border-emerald-500/40">${item.score.toFixed(1)} pts</span>
            </div>

            <h4 class="font-bold text-white text-base mb-1">${item.courseName}</h4>
            <p class="text-xs text-teal-200 mb-3">${item.city}, ${item.state} • ${item.campus}</p>
            <p class="text-[11px] text-gray-300 line-clamp-2">${item.competitionQuota}</p>
          </div>

          <div class="pt-4 mt-3 border-t border-white/10 flex items-center gap-2">
            <button onclick="StudentDashboard.toggleFavoriteCourse('${item.courseId}')" class="btn bg-white/10 hover:bg-white/20 text-white text-xs py-2 px-3 rounded-xl flex-1">
              ⭐ Salvar
            </button>
            <a href="#cursos/${item.courseId}" class="btn bg-teal-400 hover:bg-teal-300 text-teal-950 text-xs font-bold py-2 px-3 rounded-xl flex-1 text-center">
              Ver Curso →
            </a>
          </div>
        </div>
      `;
    }

    return `
      <div class="card p-5 bg-white border border-gray-200 hover:border-emerald-500 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2">
            <span class="text-xs font-black px-3 py-1 bg-gray-100 text-gray-900 rounded-xl">${item.universityShortName}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full border ${badgeClass}">${badgeText}</span>
          </div>

          <h4 class="font-bold text-gray-900 text-base mb-1">${item.courseName}</h4>
          <p class="text-xs text-gray-500 mb-3">${item.city}, ${item.state} • ${item.campus}</p>

          <div class="space-y-1.5 py-3 border-y border-gray-100 text-xs">
            <div class="flex justify-between text-gray-600">
              <span>Modalidade:</span>
              <span class="font-semibold text-gray-800 truncate max-w-[150px] text-right" title="${item.competitionQuota}">${item.competitionQuota}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Nota Histórica SISU:</span>
              <span class="font-extrabold text-emerald-800 text-sm">${item.score.toFixed(2)} pts</span>
            </div>
          </div>
        </div>

        <div class="pt-4 flex items-center gap-2">
          <button onclick="StudentDashboard.toggleFavoriteCourse('${item.courseId}')" class="btn btn-outline border-gray-200 hover:border-emerald-600 text-gray-700 hover:text-emerald-700 text-xs py-2 px-3 rounded-xl flex-1">
            ⭐ Salvar
          </button>
          <a href="#cursos/${item.courseId}" class="btn btn-primary bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold py-2 px-3 rounded-xl text-center flex-1">
            Ver Curso →
          </a>
        </div>
      </div>
    `;
  },

  setTab(tab) {
    this.activeTab = tab;
    this.render();
  },

  filterByState(state) {
    this.selectedState = state;
    this.render();
  },

  filterByQuota(quota) {
    this.selectedQuota = quota;
    this.render();
  },

  _setScore(valor, rotulo) {
    this.currentScore = valor;
    this.scoreOriginLabel = rotulo;
    this.render();
    const input = document.getElementById('match-custom-score');
    if (input) input.value = valor.toFixed(1);
  },

  applyCustomScore() {
    const val = parseFloat(document.getElementById('match-custom-score')?.value);
    if (!(val >= 0 && val <= 1000)) {
      if (window.StudentDashboard) StudentDashboard.showToast('Digite uma nota entre 0 e 1000.');
      return;
    }
    this._setScore(val, '✏️ Nota inserida manualmente: ' + val.toFixed(1) + ' pts');
  },

  importSimuladoScore() {
    const nota = parseFloat(localStorage.getItem('ile_eko_simulado_nota'));
    if (!isNaN(nota) && nota > 0) {
      this._setScore(nota, '📝 Nota do Simulado ENEM: ' + nota.toFixed(1) + ' pts');
      if (window.StudentDashboard) StudentDashboard.showToast('Nota do Simulado importada: ' + nota.toFixed(1) + ' pts 📝');
    } else if (window.StudentDashboard) {
      StudentDashboard.showToast('Faça um Simulado primeiro para importar sua nota! 📝');
    }
  },

  importCalculadoraScore() {
    const saved = localStorage.getItem('ile_eko_enem_scores');
    if (!saved) {
      if (window.StudentDashboard) StudentDashboard.showToast('Use a Calculadora ENEM primeiro para salvar sua nota! 🧮');
      return;
    }
    try {
      const p = JSON.parse(saved);
      const avg = ((p.linguagens||0)+(p.humanas||0)+(p.natureza||0)+(p.matematica||0)+(p.redacao||0))/5;
      this._setScore(avg, '🧮 Nota da Calculadora ENEM: ' + avg.toFixed(1) + ' pts');
      if (window.StudentDashboard) StudentDashboard.showToast('Nota da Calculadora importada: ' + avg.toFixed(1) + ' pts 🧮');
    } catch (e) {}
  },

  combinarSimuladoRedacao() {
    const notaSimulado = parseFloat(localStorage.getItem('ile_eko_simulado_nota'));
    const notaRedacao  = parseFloat(localStorage.getItem('ile_eko_redacao_nota'));
    const temSimulado  = !isNaN(notaSimulado) && notaSimulado > 0;
    const temRedacao   = !isNaN(notaRedacao)  && notaRedacao  > 0;

    if (!temSimulado && !temRedacao) {
      if (window.StudentDashboard) StudentDashboard.showToast('Faça um Simulado e/ou analise uma Redação para usar essa função! 📝');
      return;
    }

    let nota, rotulo;
    if (temSimulado && temRedacao) {
      // 4 provas objetivas = 80% | redação = 20%
      nota = (notaSimulado * 0.8) + (notaRedacao * 0.2);
      rotulo = '✍️+📝 Simulado (' + notaSimulado.toFixed(0) + '×80%) + Redação (' + notaRedacao.toFixed(0) + '×20%) = ' + nota.toFixed(1) + ' pts';
    } else if (temSimulado) {
      nota = notaSimulado;
      rotulo = '📝 Nota do Simulado ENEM: ' + nota.toFixed(1) + ' pts (sem redação analisada)';
    } else {
      nota = notaRedacao;
      rotulo = '✍️ Nota da Redação C1-C5: ' + nota.toFixed(1) + ' pts (sem simulado feito)';
    }
    this._setScore(nota, rotulo);
    if (window.StudentDashboard) StudentDashboard.showToast('Nota combinada: ' + nota.toFixed(1) + ' pts 🎯');
  }
};

window.MatchEngine = MatchEngine;
