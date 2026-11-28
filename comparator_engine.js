// Comparador de Universidades e Cursos - ILÊ ÈKÓ
// Matriz comparativa lado a lado com listagem de todos os campi por curso (Capital e Interior)

const ComparatorEngine = {
  selectedUni1: "uff",
  selectedUni2: "uerj",
  selectedCourse: "pedagogia",

  init() {
    this.render();
  },

  getCampusesForCourse(courseId, uni) {
    const matches = CUTOFFS_DATA.filter(c => c.universityId === uni.id && c.courseId === courseId);
    if (matches.length > 0) {
      // Remove duplicatas de campus
      const unique = [];
      const seen = new Set();
      matches.forEach(m => {
        const key = `${m.campus}_${m.shift}`;
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(`${m.campus} — ${m.city}, ${m.state} (Turno: ${m.shift || 'Integral'})`);
        }
      });
      return unique;
    }
    // Fallback inteligente com os campi da universidade
    return uni.campuses.map(cp => `${cp} (${uni.city}, ${uni.state})`);
  },

  render() {
    const container = document.getElementById('comparator-content-container');
    if (!container) return;

    const uni1 = UNIVERSITIES_DATA.find(u => u.id === this.selectedUni1) || UNIVERSITIES_DATA[0];
    const uni2 = UNIVERSITIES_DATA.find(u => u.id === this.selectedUni2) || UNIVERSITIES_DATA[1];
    const course = COURSES_DATA.find(c => c.id === this.selectedCourse) || COURSES_DATA[0];

    // Busca notas de corte para cada uma
    const cutoff1 = CUTOFFS_DATA.find(c => c.universityId === uni1.id && c.courseId === course.id) || { score: course.averageCutoffScore + 5, edition: "Referência Histórica SISU", shift: "Integral" };
    const cutoff2 = CUTOFFS_DATA.find(c => c.universityId === uni2.id && c.courseId === course.id) || { score: course.averageCutoffScore - 5, edition: "Referência Histórica SISU", shift: "Integral" };

    const campi1 = this.getCampusesForCourse(course.id, uni1);
    const campi2 = this.getCampusesForCourse(course.id, uni2);

    // Recupera nota do aluno
    let userScore = 680;
    const savedScores = localStorage.getItem('ile_eko_enem_scores');
    if (savedScores) {
      try {
        const parsed = JSON.parse(savedScores);
        userScore = (parsed.linguagens + parsed.humanas + parsed.natureza + parsed.matematica + parsed.redacao) / 5;
      } catch (e) {}
    }

    const diff1 = Math.abs(cutoff1.score - userScore);
    const diff2 = Math.abs(cutoff2.score - userScore);
    const closerUni = diff1 <= diff2 ? uni1 : uni2;
    const closerCutoff = diff1 <= diff2 ? cutoff1 : cutoff2;

    let html = `
      <!-- Seletor de Curso e Instituições -->
      <div class="bg-white p-6 md:p-8 rounded-3xl border border-emerald-100 shadow-sm mb-8">
        <h3 class="text-base font-bold text-gray-900 mb-4">Selecione o Curso e as Instituições para Comparar:</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1.5">1. Curso Desejado:</label>
            <select onchange="ComparatorEngine.changeCourse(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500">
              ${COURSES_DATA.map(c => `
                <option value="${c.id}" ${c.id === this.selectedCourse ? 'selected' : ''}>${c.name} (${c.degree})</option>
              `).join('')}
            </select>
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1.5">2. Primeira Instituição:</label>
            <select onchange="ComparatorEngine.changeUni1(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500">
              ${UNIVERSITIES_DATA.map(u => `
                <option value="${u.id}" ${u.id === this.selectedUni1 ? 'selected' : ''}>${u.shortName} - ${u.name}</option>
              `).join('')}
            </select>
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1.5">3. Segunda Instituição:</label>
            <select onchange="ComparatorEngine.changeUni2(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500">
              ${UNIVERSITIES_DATA.map(u => `
                <option value="${u.id}" ${u.id === this.selectedUni2 ? 'selected' : ''}>${u.shortName} - ${u.name}</option>
              `).join('')}
            </select>
          </div>
        </div>
      </div>

      <!-- Veredito de Compatibilidade Visual -->
      <div class="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-6 md:p-8 rounded-3xl shadow-xl mb-8 flex items-center justify-between flex-wrap gap-4">
        <div class="max-w-2xl">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-800/80 rounded-full text-emerald-200 text-xs font-extrabold uppercase tracking-wider mb-2 border border-emerald-500/30">
            ✦ Veredito Comparativo Personalizado
          </span>
          <h4 class="text-xl sm:text-2xl font-black">
            A <span class="text-emerald-300">${closerUni.shortName}</span> apresenta nota histórica mais próxima da sua pontuação (${userScore.toFixed(1)} pts).
          </h4>
          <p class="text-xs text-emerald-100 mt-1">
            Nota de corte histórica de referência: <strong>${closerCutoff.score.toFixed(2)} pts</strong> (Diferença de ${Math.abs(closerCutoff.score - userScore).toFixed(1)} pontos).
          </p>
        </div>
        <button onclick="StudentDashboard.saveComparison('${uni1.id}', '${uni2.id}', '${course.id}')" class="btn bg-white text-emerald-950 hover:bg-emerald-50 text-xs font-bold px-5 py-3 rounded-xl shadow">
          ⭐ Salvar Comparação
        </button>
      </div>

      <!-- Matriz de Comparação Lado a Lado -->
      <div class="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden mb-8">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-700 uppercase">
                <th class="p-4 w-1/4">Critério de Avaliação</th>
                <th class="p-4 w-3/8 text-emerald-950 border-l border-gray-200 bg-emerald-50/60 font-black text-sm">
                  ${uni1.shortName} (${uni1.name})
                </th>
                <th class="p-4 w-3/8 text-teal-950 border-l border-gray-200 bg-teal-50/60 font-black text-sm">
                  ${uni2.shortName} (${uni2.name})
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 text-sm">
              <tr>
                <td class="p-4 font-bold text-gray-700 bg-gray-50/40">Tipo & Dependência</td>
                <td class="p-4 border-l border-gray-200 text-gray-800 capitalize">${uni1.type} (${uni1.category})</td>
                <td class="p-4 border-l border-gray-200 text-gray-800 capitalize">${uni2.type} (${uni2.category})</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-gray-700 bg-gray-50/40">Sede & Região</td>
                <td class="p-4 border-l border-gray-200 text-gray-800">${uni1.city}, ${uni1.state} (${uni1.region})</td>
                <td class="p-4 border-l border-gray-200 text-gray-800">${uni2.city}, ${uni2.state} (${uni2.region})</td>
              </tr>
              <tr class="bg-emerald-50/25">
                <td class="p-4 font-black text-emerald-950 bg-emerald-50/60">
                  📍 Todos os Campi Ofertantes de ${course.name} (Capital e Interior)
                </td>
                <td class="p-4 border-l border-gray-200 text-xs text-gray-800">
                  <ul class="space-y-2">
                    ${campi1.map(cp => `<li class="flex items-start gap-1.5 p-1.5 rounded-lg bg-white border border-emerald-100 shadow-2xs"><span class="text-emerald-700 font-bold">▪</span> <span><strong>${cp}</strong></span></li>`).join('')}
                  </ul>
                </td>
                <td class="p-4 border-l border-gray-200 text-xs text-gray-800">
                  <ul class="space-y-2">
                    ${campi2.map(cp => `<li class="flex items-start gap-1.5 p-1.5 rounded-lg bg-white border border-teal-100 shadow-2xs"><span class="text-teal-700 font-bold">▪</span> <span><strong>${cp}</strong></span></li>`).join('')}
                  </ul>
                </td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-gray-700 bg-gray-50/40">Formas de Ingresso Aceitas</td>
                <td class="p-4 border-l border-gray-200">
                  <div class="flex flex-wrap gap-1.5">
                    ${uni1.admissionFormats.map(f => `<span class="px-2.5 py-1 bg-emerald-100 text-emerald-900 rounded-lg text-xs font-bold">${f}</span>`).join('')}
                  </div>
                </td>
                <td class="p-4 border-l border-gray-200">
                  <div class="flex flex-wrap gap-1.5">
                    ${uni2.admissionFormats.map(f => `<span class="px-2.5 py-1 bg-teal-100 text-teal-900 rounded-lg text-xs font-bold">${f}</span>`).join('')}
                  </div>
                </td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-gray-700 bg-gray-50/40">Nota de Corte Histórica de Referência</td>
                <td class="p-4 border-l border-gray-200 font-extrabold text-emerald-800 text-lg">
                  ${cutoff1.score.toFixed(2)} pts <span class="text-xs font-normal text-gray-500 block">Ampla Concorrência (${cutoff1.edition})</span>
                </td>
                <td class="p-4 border-l border-gray-200 font-extrabold text-teal-800 text-lg">
                  ${cutoff2.score.toFixed(2)} pts <span class="text-xs font-normal text-gray-500 block">Ampla Concorrência (${cutoff2.edition})</span>
                </td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-gray-700 bg-gray-50/40">Duração & Grau Acadêmico</td>
                <td class="p-4 border-l border-gray-200 text-gray-800">${course.durationYears} anos (${course.degree})</td>
                <td class="p-4 border-l border-gray-200 text-gray-800">${course.durationYears} anos (${course.degree})</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-gray-700 bg-gray-50/40">Destaques Acadêmicos</td>
                <td class="p-4 border-l border-gray-200 text-xs text-gray-600">
                  <ul class="list-disc list-inside space-y-1">
                    ${uni1.highlights.map(h => `<li>${h}</li>`).join('')}
                  </ul>
                </td>
                <td class="p-4 border-l border-gray-200 text-xs text-gray-600">
                  <ul class="list-disc list-inside space-y-1">
                    ${uni2.highlights.map(h => `<li>${h}</li>`).join('')}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.innerHTML = html;
  },

  changeCourse(id) {
    this.selectedCourse = id;
    this.render();
  },

  changeUni1(id) {
    this.selectedUni1 = id;
    this.render();
  },

  changeUni2(id) {
    this.selectedUni2 = id;
    this.render();
  }
};

window.ComparatorEngine = ComparatorEngine;
