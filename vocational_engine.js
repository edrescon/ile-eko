// Motor do Teste Vocacional - ILÊ ÈKÓ
// Gestão de estado, cálculo de afinidade e recomendações personalizadas

const VocationalEngine = {
  currentQuestionIndex: 0,
  answers: {}, // { questionId: { area, weight } }

  init() {
    this.renderQuestion();
  },

  restart() {
    this.currentQuestionIndex = 0;
    this.answers = {};
    document.getElementById('vocational-result-container')?.classList.add('hidden');
    document.getElementById('vocational-quiz-container')?.classList.remove('hidden');
    this.renderQuestion();
  },

  renderQuestion() {
    const quizContainer = document.getElementById('vocational-quiz-container');
    if (!quizContainer) return;

    const totalQuestions = VOCATIONAL_QUESTIONS.length;
    const currentQ = VOCATIONAL_QUESTIONS[this.currentQuestionIndex];
    // Progresso: 0% na 1ª questão, 100% ao completar todas
    const progressPercent = Math.round((this.currentQuestionIndex / totalQuestions) * 100);

    const isLast = this.currentQuestionIndex === totalQuestions - 1;
    const isFirst = this.currentQuestionIndex === 0;

    let html = `
      <div class="card p-6 md:p-8 bg-white border border-emerald-100 rounded-2xl shadow-sm">
        <!-- Barra de Progresso -->
        <div class="flex items-center justify-between mb-4 text-xs font-semibold text-emerald-800">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 rounded-full text-emerald-800 border border-emerald-200">
            Etapa ${this.currentQuestionIndex + 1} de ${totalQuestions} • ${currentQ.category}
          </span>
          <span>${progressPercent}% Concluído</span>
        </div>
        <div class="w-full h-2.5 bg-emerald-100/50 rounded-full overflow-hidden mb-6">
          <div class="h-full bg-emerald-600 rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
        </div>

        <!-- Enunciado -->
        <h3 class="text-xl md:text-2xl font-bold text-gray-900 mb-6 leading-snug">
          ${currentQ.question}
        </h3>

        <!-- Alternativas -->
        <div class="space-y-3.5 mb-8" role="radiogroup" aria-label="Alternativas da questão">
    `;

    currentQ.options.forEach((opt, idx) => {
      const selected = this.answers[currentQ.id]?.area === opt.area;
      html += `
        <label class="vocational-option flex items-start gap-4 p-4 md:p-5 rounded-xl border transition-all cursor-pointer ${
          selected ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/20 shadow-sm' : 'border-gray-200 hover:border-emerald-400 hover:bg-emerald-50/30'
        }">
          <input type="radio" name="q_${currentQ.id}" value="${opt.area}" data-weight="${opt.weight}" ${selected ? 'checked' : ''} 
            class="mt-1 text-emerald-600 focus:ring-emerald-500 w-5 h-5 cursor-pointer"
            onchange="VocationalEngine.selectOption(${currentQ.id}, '${opt.area}', ${opt.weight})" />
          <div class="flex-1">
            <span class="text-sm md:text-base font-medium text-gray-800">${opt.text}</span>
          </div>
        </label>
      `;
    });

    html += `
        </div>

        <!-- Navegação -->
        <div class="flex items-center justify-between pt-4 border-t border-gray-100">
          <button type="button" onclick="VocationalEngine.prevQuestion()" class="btn btn-outline px-5 py-2.5 rounded-xl text-sm font-semibold ${isFirst ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''}">
            ← Voltar
          </button>
          <button type="button" onclick="${isLast ? 'VocationalEngine.calculateResults()' : 'VocationalEngine.nextQuestion()'}" class="btn btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white shadow-md">
            ${isLast ? 'Ver Meu Perfil Vocacional ✨' : 'Próxima Questão →'}
          </button>
        </div>
      </div>
    `;

    quizContainer.innerHTML = html;
  },

  selectOption(qId, area, weight) {
    this.answers[qId] = { area, weight };
    // Auto-avanço suave opcional ou destaque
    setTimeout(() => {
      if (this.currentQuestionIndex < VOCATIONAL_QUESTIONS.length - 1) {
        this.currentQuestionIndex++;
        this.renderQuestion();
      } else {
        this.calculateResults();
      }
    }, 280);
  },

  nextQuestion() {
    const currentQ = VOCATIONAL_QUESTIONS[this.currentQuestionIndex];
    if (!this.answers[currentQ.id]) {
      alert('Por favor, selecione uma opção para prosseguir.');
      return;
    }
    if (this.currentQuestionIndex < VOCATIONAL_QUESTIONS.length - 1) {
      this.currentQuestionIndex++;
      this.renderQuestion();
    }
  },

  prevQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.renderQuestion();
    }
  },

  calculateResults() {
    const scores = {};
    Object.keys(VOCATIONAL_AREAS).forEach(k => scores[k] = 0);

    let maxPossible = 0;
    Object.values(this.answers).forEach(ans => {
      if (scores[ans.area] !== undefined) {
        scores[ans.area] += ans.weight;
      }
      maxPossible += ans.weight;
    });

    // Converte para array ordenado por pontuação
    const sortedAreas = Object.keys(scores).map(areaKey => {
      const areaInfo = VOCATIONAL_AREAS[areaKey];
      const points = scores[areaKey];
      const percentage = Math.min(100, Math.round((points / 9) * 100)); // normalização de escala
      return {
        key: areaKey,
        name: areaInfo.name,
        color: areaInfo.color,
        description: areaInfo.description,
        courses: areaInfo.courses,
        points,
        percentage
      };
    }).sort((a, b) => b.points - a.points);

    const topArea = sortedAreas[0];
    const secondaryArea = sortedAreas[1];
    const tertiaryArea = sortedAreas[2];

    // Salva no perfil do estudante (localStorage)
    const profile = {
      timestamp: new Date().toISOString(),
      topAreas: [topArea, secondaryArea, tertiaryArea],
      allScores: sortedAreas
    };
    localStorage.setItem('ile_eko_vocational_profile', JSON.stringify(profile));

    this.renderResultsView(topArea, secondaryArea, tertiaryArea, sortedAreas);
  },

  renderResultsView(topArea, secondaryArea, tertiaryArea, allAreas) {
    const quizContainer = document.getElementById('vocational-quiz-container');
    const resultContainer = document.getElementById('vocational-result-container');
    if (!resultContainer) return;

    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    let html = `
      <div class="space-y-8 animate-fadeIn">
        <!-- Hero de Resultado -->
        <div class="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden">
          <div class="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
            <svg class="w-80 h-80 text-white fill-current" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/></svg>
          </div>
          <div class="relative z-10 max-w-3xl">
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-700/80 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/30">
              ✦ Seu Perfil Vocacional
            </span>
            <h2 class="text-3xl md:text-4xl font-extrabold mb-3 tracking-tight">
              Afinidade Predominante: <span class="text-emerald-300">${topArea.name}</span>
            </h2>
            <p class="text-emerald-100 text-base md:text-lg leading-relaxed mb-6">
              ${topArea.description}
            </p>
            <div class="p-4 bg-emerald-950/40 rounded-2xl border border-emerald-500/20 text-xs text-emerald-200">
              <strong>Nota metodológica:</strong> Este teste é um instrumento de orientação e autoconhecimento. Ele reflete seus interesses e inclinações no momento presente e não um diagnóstico imutável.
            </div>
          </div>
        </div>

        <!-- Barras Comparativas de Afinidade -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="card p-6 bg-white border border-emerald-100 rounded-2xl shadow-sm">
            <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>📊</span> Mapa de Afinidade por Macro-Área
            </h3>
            <div class="space-y-4">
    `;

    allAreas.forEach(area => {
      html += `
        <div>
          <div class="flex justify-between text-xs font-semibold text-gray-700 mb-1">
            <span>${area.name}</span>
            <span class="text-emerald-700">${area.percentage}%</span>
          </div>
          <div class="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-emerald-600 rounded-full transition-all duration-700" style="width: ${Math.max(8, area.percentage)}%"></div>
          </div>
        </div>
      `;
    });

    html += `
            </div>
          </div>

          <!-- Cursos Fortemente Recomendados -->
          <div class="card p-6 bg-white border border-emerald-100 rounded-2xl shadow-sm flex flex-col justify-between">
            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span>🎓</span> Cursos em Alta Sintonia com Seu Perfil
              </h3>
              <p class="text-xs text-gray-500 mb-4">Baseado na combinação de ${topArea.name} e ${secondaryArea.name}:</p>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
    `;

    const suggestedCourses = [...topArea.courses.slice(0, 4), ...secondaryArea.courses.slice(0, 2)];
    suggestedCourses.forEach(cName => {
      const courseObj = COURSES_DATA.find(c => c.name.toLowerCase() === cName.toLowerCase() || c.name.includes(cName));
      const slug = courseObj ? courseObj.slug : 'direito';
      html += `
        <a href="#cursos/${slug}" class="p-3.5 bg-emerald-50/50 hover:bg-emerald-100/70 border border-emerald-200 rounded-xl transition-all flex items-center justify-between group">
          <div>
            <div class="font-bold text-gray-800 group-hover:text-emerald-900 text-sm">${cName}</div>
            <div class="text-[11px] text-emerald-700">Explorar grade & notas →</div>
          </div>
          <span class="text-emerald-600 font-bold">›</span>
        </a>
      `;
    });

    html += `
              </div>
            </div>

            <!-- Próximos Passos -->
            <div class="pt-4 border-t border-gray-100 flex flex-wrap gap-3">
              <button onclick="AppRouter.navigate('calculadora-enem')" class="btn btn-primary bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex-1">
                Calcular Minha Nota ENEM →
              </button>
              <button onclick="AppRouter.navigate('onde-tenho-chance')" class="btn btn-outline border-emerald-600 text-emerald-800 hover:bg-emerald-50 text-xs font-bold py-2.5 px-4 rounded-xl flex-1">
                Ver Onde Minha Nota Chega 🟢
              </button>
              <button onclick="VocationalEngine.restart()" class="btn text-gray-500 hover:text-gray-800 text-xs py-2.5 px-3">
                Refazer Teste
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    resultContainer.innerHTML = html;
    window.scrollTo({ top: resultContainer.offsetTop - 80, behavior: 'smooth' });
  }
};

window.VocationalEngine = VocationalEngine;
