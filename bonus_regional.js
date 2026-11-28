// Simulador de Bonificação Regional do SISU - ILÊ ÈKÓ
// Cálculo do acréscimo de pontuação para instituições federais que concedem bônus regional

const BonusRegional = {
  institutionsWithBonus: [
    {
      uniShortName: "UFPE",
      uniFullName: "Universidade Federal de Pernambuco",
      state: "PE",
      bonusPercent: 10,
      description: "Concede 10% de acréscimo para o curso de Medicina (Campus Caruaru) e cursos do Agreste para quem cursou o Ensino Médio regular na região.",
      eligibleCourses: ["Medicina (Caruaru)", "Pedagogia (Caruaru)", "Administração (Caruaru)", "Engenharia Civil (Caruaru)"]
    },
    {
      uniShortName: "UFC",
      uniFullName: "Universidade Federal do Ceará",
      state: "CE",
      bonusPercent: 10,
      description: "Aplica bonificação de inclusão regional de 10% para os campi de Crateús, Quixadá, Russas e Sobral para estudantes residentes ou que estudaram no Ceará.",
      eligibleCourses: ["Medicina (Sobral)", "Engenharia de Software (Quixadá)", "Pedagogia (Crateús)", "Ciência da Computação (Crateús)"]
    },
    {
      uniShortName: "UFPA",
      uniFullName: "Universidade Federal do Pará",
      state: "PA",
      bonusPercent: 10,
      description: "Aplica 10% de bonificação regional para candidatos que tenham cursado integralmente o ensino médio em escolas dos estados da Região Norte.",
      eligibleCourses: ["Medicina (Belém e Altamira)", "Direito (Belém)", "Pedagogia (Abaetetuba e Castanhal)", "Engenharia de Computação (Belém)"]
    },
    {
      uniShortName: "UFRN",
      uniFullName: "Universidade Federal do Rio Grande do Norte",
      state: "RN",
      bonusPercent: 15,
      description: "Concede até 15% de bonificação para o curso de Medicina (Campus Caicó) e 10% para cursos de Currais Novos e Santa Cruz para estudantes que concluíram o Ensino Médio no RN.",
      eligibleCourses: ["Medicina (Caicó)", "Enfermagem (Santa Cruz)", "Fisioterapia (Santa Cruz)", "Sistemas de Informação (Caicó)"]
    },
    {
      uniShortName: "UFBA",
      uniFullName: "Universidade Federal da Bahia",
      state: "BA",
      bonusPercent: 10,
      description: "Bonificação regional de 10% para o campus de Vitória da Conquista (IMS) para quem realizou o Ensino Médio na Bahia.",
      eligibleCourses: ["Medicina (Vitória da Conquista)", "Enfermagem (Vitória da Conquista)", "Farmácia (Vitória da Conquista)"]
    }
  ],

  userBaseScore: 680,
  selectedBonusPercent: 10,

  init() {
    this.render();
  },

  setScore(score) {
    this.userBaseScore = parseFloat(score) || 0;
    this.render();
  },

  render() {
    const container = document.getElementById('bonus-regional-container');
    if (!container) return;

    // Recupera nota do aluno
    const savedScores = localStorage.getItem('ile_eko_enem_scores');
    if (savedScores) {
      try {
        const parsed = JSON.parse(savedScores);
        this.userBaseScore = (parsed.linguagens + parsed.humanas + parsed.natureza + parsed.matematica + parsed.redacao) / 5;
      } catch (e) {}
    }

    let html = `
      <div class="space-y-8">
        
        <!-- Hero do Simulador de Bonificação Regional -->
        <div class="bg-white p-6 md:p-8 rounded-3xl border border-emerald-100 shadow-sm space-y-6">
          <div class="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-gray-100">
            <div>
              <span class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider rounded-full">
                ✦ Inclusão e Ações Afirmativas Regionais
              </span>
              <h3 class="text-2xl sm:text-3xl font-black text-gray-900 mt-2">Simulador de Bonificação Regional do SISU (+10% a +20%)</h3>
              <p class="text-xs sm:text-sm text-gray-600 mt-1">
                Descubra como o bônus regional pode alavancar sua pontuação no ENEM para entrar em universidades públicas federais.
              </p>
            </div>

            <div class="flex items-center gap-3 bg-emerald-50 p-3 rounded-2xl border border-emerald-200">
              <label class="text-xs font-bold text-emerald-950">Sua Média ENEM:</label>
              <input type="number" step="0.1" value="${this.userBaseScore.toFixed(1)}" 
                onchange="BonusRegional.setScore(this.value)"
                class="w-24 p-2 bg-white border border-emerald-300 rounded-xl text-center text-sm font-black text-emerald-950 focus:ring-2 focus:ring-emerald-500" />
            </div>
          </div>

          <div class="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs text-gray-700 leading-relaxed space-y-2">
            <strong class="text-gray-900 block font-bold">O que é a Bonificação Regional do SISU?</strong>
            <p>
              É uma política legal e afirmativa adotada por universidades federais para valorizar e fixar profissionais em estados e regiões do interior. O sistema do SISU adiciona automaticamente uma porcentagem (geralmente entre <strong>+10% e +20%</strong>) sobre a média do ENEM de quem estudou na região.
            </p>
          </div>
        </div>

        <!-- Cards de Universidades com Bonificação Regional -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${this.institutionsWithBonus.map(inst => {
            const boostedScore = this.userBaseScore * (1 + inst.bonusPercent / 100);
            const scoreGain = boostedScore - this.userBaseScore;

            return `
              <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between pb-3 border-b border-gray-100">
                    <div class="flex items-center gap-2">
                      <span class="w-10 h-10 rounded-xl bg-emerald-800 text-white font-black flex items-center justify-center text-sm">
                        ${inst.uniShortName}
                      </span>
                      <div>
                        <h4 class="font-black text-gray-900 text-base">${inst.uniFullName}</h4>
                        <span class="text-xs text-gray-500">${inst.state} • Bônus de <strong>+${inst.bonusPercent}%</strong></span>
                      </div>
                    </div>
                    <span class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-black rounded-full">
                      +${inst.bonusPercent}% Bônus
                    </span>
                  </div>

                  <p class="text-xs text-gray-600 mt-3 mb-4 leading-relaxed">${inst.description}</p>

                  <!-- Comparativo de Nota Antes e Depois -->
                  <div class="grid grid-cols-2 gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center mb-4">
                    <div>
                      <span class="text-[11px] text-gray-500 block font-semibold">Sua Nota Original</span>
                      <span class="text-lg font-black text-gray-800">${this.userBaseScore.toFixed(1)} pts</span>
                    </div>
                    <div class="border-l border-gray-200">
                      <span class="text-[11px] text-emerald-800 block font-bold">Nota com Bônus (+${scoreGain.toFixed(1)})</span>
                      <span class="text-lg font-black text-emerald-900">${boostedScore.toFixed(1)} pts</span>
                    </div>
                  </div>

                  <div>
                    <span class="text-[11px] font-bold text-gray-700 block mb-2 uppercase tracking-wider">Cursos Desbloqueados com o Bônus:</span>
                    <div class="flex flex-wrap gap-1.5">
                      ${inst.eligibleCourses.map(c => `
                        <span class="px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-semibold">
                          ${c}
                        </span>
                      `).join('')}
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

      </div>
    `;

    container.innerHTML = html;
  }
};

window.BonusRegional = BonusRegional;
