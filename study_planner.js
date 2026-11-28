// Gerador de Cronograma de Estudos Semanal Inteligente - ILÊ ÈKÓ
// O estudante escolhe o curso pretendido e o cronograma é montado de acordo com as disciplinas exigidas

const StudyPlanner = {
  hoursPerDay: 4,
  selectedCourse: 'geral',
  completedTasks: JSON.parse(localStorage.getItem('ile_eko_completed_study_tasks') || '[]'),

  // Mapa de disciplinas prioritárias por curso pretendido
  courseFocus: {
    'geral': {
      label: 'Geral (ENEM Base)',
      weights: { linguagens: 20, humanas: 20, natureza: 20, matematica: 20, redacao: 20 },
      tip: 'Distribuição equilibrada para o ENEM padrão.'
    },
    'medicina': {
      label: 'Medicina / Odontologia / Enfermagem',
      weights: { linguagens: 10, humanas: 10, natureza: 40, matematica: 20, redacao: 20 },
      tip: 'Ciências da Natureza é o pilar de Medicina. Foco em Biologia, Química e Física com resolução intensiva de questões.'
    },
    'direito': {
      label: 'Direito / Relações Internacionais / Filosofia',
      weights: { linguagens: 25, humanas: 35, natureza: 10, matematica: 10, redacao: 20 },
      tip: 'Humanas e Linguagens dominam. Domine Filosofia, Sociologia, História e textos argumentativos.'
    },
    'engenharia': {
      label: 'Engenharia / Arquitetura / Física',
      weights: { linguagens: 10, humanas: 10, natureza: 30, matematica: 40, redacao: 10 },
      tip: 'Matemática e Física são decisivos. Priorize Álgebra, Geometria, Funções e Física Clássica.'
    },
    'pedagogia': {
      label: 'Pedagogia / Licenciaturas / Serviço Social',
      weights: { linguagens: 25, humanas: 30, natureza: 10, matematica: 10, redacao: 25 },
      tip: 'Leitura, escrita e Humanidades são o coração da prova. Invista na Redação e em Ciências Humanas.'
    },
    'ti': {
      label: 'Computação / Sistemas / TI',
      weights: { linguagens: 10, humanas: 10, natureza: 20, matematica: 45, redacao: 15 },
      tip: 'Matemática é o diferencial em TI. Foco em Lógica, Álgebra, Geometria Analítica e Estatística.'
    },
    'comunicacao': {
      label: 'Jornalismo / Publicidade / Artes',
      weights: { linguagens: 35, humanas: 20, natureza: 10, matematica: 10, redacao: 25 },
      tip: 'Linguagens e Redação são sua maior vantagem. Leia muito, pratique redação e análise de textos.'
    },
    'biologicas': {
      label: 'Biologia / Farmácia / Biomedicina',
      weights: { linguagens: 10, humanas: 15, natureza: 45, matematica: 15, redacao: 15 },
      tip: 'Ciências da Natureza com ênfase em Biologia Celular, Genética e Ecologia.'
    }
  },

  init() {
    this.render();
  },

  setHours(h) {
    this.hoursPerDay = parseInt(h, 10);
    this.render();
  },

  setCourse(c) {
    this.selectedCourse = c;
    this.render();
  },

  toggleTask(taskId) {
    if (this.completedTasks.includes(taskId)) {
      this.completedTasks = this.completedTasks.filter(id => id !== taskId);
    } else {
      this.completedTasks.push(taskId);
      if (window.StudentDashboard) StudentDashboard.showToast('Etapa de estudo concluída! Foco total! 🌱🎯');
    }
    localStorage.setItem('ile_eko_completed_study_tasks', JSON.stringify(this.completedTasks));
    this.render();
  },

  getSchedule() {
    const focus = this.courseFocus[this.selectedCourse] || this.courseFocus['geral'];
    const w = focus.weights;
    const total = this.hoursPerDay * 60; // minutos totais por dia

    // Gera blocos de estudo por dia de acordo com os pesos do curso
    const subjects = [
      { key: 'redacao', name: 'Redação ENEM', emoji: '✍️', color: 'bg-emerald-50 border-emerald-200 text-emerald-950' },
      { key: 'linguagens', name: 'Linguagens & Inglês', emoji: '📖', color: 'bg-blue-50 border-blue-200 text-blue-950' },
      { key: 'humanas', name: 'Ciências Humanas', emoji: '🏛️', color: 'bg-amber-50 border-amber-200 text-amber-950' },
      { key: 'natureza', name: 'Ciências da Natureza', emoji: '🔬', color: 'bg-purple-50 border-purple-200 text-purple-950' },
      { key: 'matematica', name: 'Matemática', emoji: '🧮', color: 'bg-orange-50 border-orange-200 text-orange-950' },
    ];

    const days = [
      { day: 'Segunda-feira', emoji: '🌱' },
      { day: 'Terça-feira', emoji: '📐' },
      { day: 'Quarta-feira', emoji: '📖' },
      { day: 'Quinta-feira', emoji: '🔬' },
      { day: 'Sexta-feira', emoji: '✍️' },
      { day: 'Sábado', emoji: '🎯' },
      { day: 'Domingo', emoji: '🛌' }
    ];

    // Distribuição rotativa por dia baseada no curso
    const rotation = [
      ['redacao', 'linguagens'],
      ['matematica', 'natureza'],
      ['humanas', 'linguagens'],
      ['matematica', 'redacao'],
      ['natureza', 'humanas'],
      ['redacao', 'matematica', 'linguagens'], // sábado: revisão intensiva
      [] // domingo: descanso
    ];

    return days.map((d, idx) => {
      if (idx === 6) {
        return { ...d, blocks: [], isRest: true };
      }

      const daySubjectKeys = rotation[idx];
      const blocks = [];
      let remainingMin = total;

      daySubjectKeys.forEach((key, i) => {
        const sub = subjects.find(s => s.key === key);
        if (!sub) return;

        const pct = w[key] / 100;
        let blockMin = Math.round(total * pct);

        // No sábado distribuir mais
        if (idx === 5) blockMin = Math.min(remainingMin, Math.round(total / daySubjectKeys.length));

        remainingMin -= blockMin;
        const pomodoroCount = Math.ceil(blockMin / 50);
        blocks.push({ ...sub, minutes: blockMin, pomodoros: pomodoroCount });
      });

      // Adiciona revisão se sobrar tempo
      if (remainingMin > 30) {
        blocks.push({
          key: 'revisao', name: 'Revisão & Questões', emoji: '🔁',
          color: 'bg-gray-50 border-gray-200 text-gray-700',
          minutes: remainingMin, pomodoros: Math.ceil(remainingMin / 50)
        });
      }

      return { ...d, blocks, isRest: false };
    });
  },

  render() {
    const container = document.getElementById('study-planner-container');
    if (!container) return;

    const focus = this.courseFocus[this.selectedCourse] || this.courseFocus['geral'];
    const schedule = this.getSchedule();
    const totalCompleted = this.completedTasks.length;

    const courseOptions = Object.entries(this.courseFocus).map(([key, val]) => `
      <option value="${key}" ${this.selectedCourse === key ? 'selected' : ''}>${val.label}</option>
    `).join('');

    const scheduleHtml = schedule.map((day, dayIdx) => `
      <div class="bg-white rounded-2xl border ${day.isRest ? 'border-gray-100' : 'border-emerald-100'} shadow-sm overflow-hidden">
        <div class="${day.isRest ? 'bg-gray-50' : 'bg-emerald-50'} p-3 flex items-center gap-2 border-b ${day.isRest ? 'border-gray-100' : 'border-emerald-100'}">
          <span class="text-lg">${day.emoji}</span>
          <h4 class="font-black text-sm text-gray-900">${day.day}</h4>
          ${day.isRest ? '<span class="ml-auto text-xs text-gray-400 font-semibold">Descanso & Revisão Leve</span>' : ''}
        </div>
        <div class="p-3 space-y-2">
          ${day.isRest ? `
            <p class="text-xs text-gray-500 py-2 text-center">🛌 Descanse, durma bem e faça leituras prazerosas. O cérebro consolida o aprendizado durante o descanso!</p>
          ` : day.blocks.map(block => {
            const taskId = `task-day${dayIdx}-${block.key}`;
            const done = this.completedTasks.includes(taskId);
            return `
              <div class="flex items-center gap-3 p-2.5 rounded-xl border ${block.color} cursor-pointer select-none transition-all ${done ? 'opacity-50' : ''}" onclick="StudyPlanner.toggleTask('${taskId}')">
                <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${done ? 'bg-emerald-600 border-emerald-600' : 'border-gray-400'}">
                  ${done ? '<span class="text-white text-[10px]">✓</span>' : ''}
                </div>
                <span class="text-lg">${block.emoji}</span>
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-bold truncate ${done ? 'line-through' : ''}">${block.name}</p>
                  <p class="text-[10px] opacity-70">${block.minutes} min • ${block.pomodoros} Pomodoro(s) de 50min</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="space-y-8">

        <!-- Cabeçalho -->
        <div class="bg-gradient-to-r from-emerald-950 to-teal-950 text-white p-6 md:p-8 rounded-3xl shadow-xl">
          <span class="px-3 py-1 bg-emerald-800/60 text-emerald-200 text-xs font-bold uppercase tracking-wider rounded-full border border-emerald-500/30">✦ Cronograma Pedagógico Personalizado por Curso</span>
          <h3 class="text-2xl sm:text-3xl font-black mt-2">Cronograma de Estudos Semanal</h3>
          <p class="text-emerald-200 text-xs sm:text-sm mt-1">Selecione o curso pretendido e o cronograma é montado com os pesos específicos de cada área para aquele vestibular.</p>
        </div>

        <!-- Configurações -->
        <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

            <!-- Seletor de Curso -->
            <div class="space-y-2">
              <label class="block text-xs font-black text-gray-900">🎓 Qual curso você quer fazer?</label>
              <select onchange="StudyPlanner.setCourse(this.value)" class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:ring-2 focus:ring-emerald-500">
                ${courseOptions}
              </select>
              <p class="text-[11px] text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                💡 <strong>Dica:</strong> ${focus.tip}
              </p>
            </div>

            <!-- Horas por Dia -->
            <div class="space-y-2">
              <label class="block text-xs font-black text-gray-900">⏱️ Quanto tempo por dia você tem para estudar?</label>
              <div class="grid grid-cols-3 gap-3">
                ${[2, 4, 6].map(h => `
                  <button onclick="StudyPlanner.setHours(${h})" class="p-3 rounded-xl border text-xs font-bold transition-all text-center ${this.hoursPerDay === h ? 'bg-emerald-800 text-white border-emerald-800 shadow' : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-500'}">
                    ${h}h/dia<br><span class="font-normal text-[10px]">${h === 2 ? 'Quem trabalha' : h === 4 ? 'Equilibrado' : 'Intensivo'}</span>
                  </button>
                `).join('')}
              </div>

              <!-- Progresso -->
              <div class="mt-2 pt-4 border-t border-gray-100">
                <div class="flex justify-between text-xs font-bold text-gray-700 mb-1">
                  <span>Tarefas Concluídas Esta Semana</span>
                  <span class="text-emerald-800">${totalCompleted} ✓</span>
                </div>
                <button onclick="StudyPlanner.completedTasks=[]; localStorage.removeItem('ile_eko_completed_study_tasks'); StudyPlanner.render();" class="text-[11px] text-red-500 hover:underline">
                  Reiniciar progresso da semana
                </button>
              </div>
            </div>

          </div>
        </div>

        <!-- Grade Semanal -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          ${scheduleHtml}
        </div>

      </div>
    `;
  }
};

window.StudyPlanner = StudyPlanner;
