// Calculadora ENEM Completa - ILÊ ÈKÓ
// Média Simples, Média Ponderada com Pesos Customizáveis e Gráfico Radar

const EnemCalculator = {
  scores: {
    linguagens: 650,
    humanas: 680,
    natureza: 620,
    matematica: 710,
    redacao: 880
  },
  weights: {
    linguagens: 1,
    humanas: 1,
    natureza: 1,
    matematica: 1,
    redacao: 1
  },

  presets: {
    padrao: { name: "Pesos Iguais (Média Padrão SISU)", weights: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 } },
    medicina: { name: "Medicina & Saúde (Natureza e Redação com maior peso)", weights: { linguagens: 2, humanas: 1, natureza: 4, matematica: 2, redacao: 3 } },
    tecnologia: { name: "Computação & Engenharias (Matemática e Natureza)", weights: { linguagens: 1, humanas: 1, natureza: 3, matematica: 4, redacao: 2 } },
    direito: { name: "Direito & Humanas (Linguagens, Humanas e Redação)", weights: { linguagens: 3, humanas: 3, natureza: 1, matematica: 1, redacao: 3 } }
  },

  init() {
    this.loadSavedScores();
    this.bindEvents();
    this.calculate();
  },

  loadSavedScores() {
    const saved = localStorage.getItem('ile_eko_enem_scores');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.scores = { ...this.scores, ...parsed };
      } catch (e) {
        console.error('Erro ao carregar notas salvas', e);
      }
    }
  },

  saveScores() {
    localStorage.setItem('ile_eko_enem_scores', JSON.stringify(this.scores));
  },

  bindEvents() {
    const inputs = ['linguagens', 'humanas', 'natureza', 'matematica', 'redacao'];
    inputs.forEach(id => {
      const inputEl = document.getElementById(`calc-input-${id}`);
      if (inputEl) {
        inputEl.value = this.scores[id];
        inputEl.addEventListener('input', (e) => {
          let val = parseFloat(e.target.value) || 0;
          if (val > 1000) val = 1000;
          if (val < 0) val = 0;
          this.scores[id] = val;
          this.calculate();
          this.saveScores();
        });
      }

      const weightEl = document.getElementById(`calc-weight-${id}`);
      if (weightEl) {
        weightEl.value = this.weights[id];
        weightEl.addEventListener('input', (e) => {
          let w = parseFloat(e.target.value) || 1;
          if (w < 1) w = 1;
          if (w > 5) w = 5;
          this.weights[id] = w;
          this.calculate();
        });
      }
    });

    const presetSelect = document.getElementById('calc-preset-select');
    if (presetSelect) {
      presetSelect.addEventListener('change', (e) => {
        this.applyPreset(e.target.value);
      });
    }
  },

  applyPreset(presetKey) {
    const preset = this.presets[presetKey];
    if (preset) {
      this.weights = { ...preset.weights };
      Object.keys(this.weights).forEach(id => {
        const weightEl = document.getElementById(`calc-weight-${id}`);
        if (weightEl) weightEl.value = this.weights[id];
      });
      this.calculate();
    }
  },

  calculate() {
    const { linguagens, humanas, natureza, matematica, redacao } = this.scores;
    const { linguagens: wL, humanas: wH, natureza: wN, matematica: wM, redacao: wR } = this.weights;

    // Média Simples
    const simpleAvg = (linguagens + humanas + natureza + matematica + redacao) / 5;

    // Média Ponderada
    const totalWeights = wL + wH + wN + wM + wR;
    const weightedSum = (linguagens * wL) + (humanas * wH) + (natureza * wN) + (matematica * wM) + (redacao * wR);
    const weightedAvg = totalWeights > 0 ? (weightedSum / totalWeights) : simpleAvg;

    // Atualiza elementos na tela
    const simpleAvgEl = document.getElementById('calc-res-simple-avg');
    const weightedAvgEl = document.getElementById('calc-res-weighted-avg');
    const triBadgeEl = document.getElementById('calc-res-tri-badge');
    const triTextEl = document.getElementById('calc-res-tri-text');

    if (simpleAvgEl) simpleAvgEl.textContent = simpleAvg.toFixed(2);
    if (weightedAvgEl) weightedAvgEl.textContent = weightedAvg.toFixed(2);

    // Avaliação de Faixa de Competitividade
    let badgeText = "Básica / Inicial";
    let badgeClass = "bg-amber-100 text-amber-900 border-amber-300";
    let descText = "Sua nota permite concorrer a bolsas parciais do PROUNI e cursos com menor concorrência no SISU.";

    if (simpleAvg >= 750) {
      badgeText = "🟢 Faixa de Alta Excelência (750+)";
      badgeClass = "bg-emerald-100 text-emerald-900 border-emerald-300";
      descText = "Altamente competitiva para Medicina, Direito e Engenharias nas principais universidades federais do Brasil.";
    } else if (simpleAvg >= 680) {
      badgeText = "🟢 Faixa Competitiva Sólida (680 a 749)";
      badgeClass = "bg-emerald-50 text-emerald-800 border-emerald-200";
      descText = "Excelente pontuação para Direito, Psicologia, Enfermagem e Computação na maioria das federais.";
    } else if (simpleAvg >= 580) {
      badgeText = "🟡 Faixa Intermediária (580 a 679)";
      badgeClass = "bg-teal-50 text-teal-800 border-teal-200";
      descText = "Ótimo desempenho para Licenciaturas, Administração, Pedagogia, Serviço Social e bolsas integrais PROUNI.";
    }

    if (triBadgeEl) {
      triBadgeEl.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badgeClass}`;
      triBadgeEl.textContent = badgeText;
    }
    if (triTextEl) {
      triTextEl.textContent = descText;
    }

    // Renderiza Radar Chart no Canvas
    this.drawRadarChart();
  },

  drawRadarChart() {
    const canvas = document.getElementById('calc-radar-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 35;

    ctx.clearRect(0, 0, width, height);

    const labels = ["Linguagens", "Humanas", "Natureza", "Matemática", "Redação"];
    const values = [
      this.scores.linguagens,
      this.scores.humanas,
      this.scores.natureza,
      this.scores.matematica,
      this.scores.redacao
    ];

    const numAxes = labels.length;
    const angleStep = (Math.PI * 2) / numAxes;

    // Desenha anéis de grade (200, 400, 600, 800, 1000)
    ctx.strokeStyle = '#D1E3DA';
    ctx.lineWidth = 1;
    for (let level = 1; level <= 5; level++) {
      const r = (radius / 5) * level;
      ctx.beginPath();
      for (let i = 0; i < numAxes; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Desenha eixos radiais
    for (let i = 0; i < numAxes; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x, y);
      ctx.stroke();

      // Rótulos
      const labelX = centerX + (radius + 20) * Math.cos(angle);
      const labelY = centerY + (radius + 20) * Math.sin(angle);
      ctx.font = '11px Plus Jakarta Sans, Inter, sans-serif';
      ctx.fillStyle = '#164E3F';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${labels[i]} (${values[i]})`, labelX, labelY);
    }

    // Desenha polígono de desempenho do aluno
    ctx.fillStyle = 'rgba(22, 78, 63, 0.25)';
    ctx.strokeStyle = '#164E3F';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    for (let i = 0; i < numAxes; i++) {
      const val = Math.min(1000, Math.max(0, values[i]));
      const r = (val / 1000) * radius;
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Desenha pontinhos nos vértices
    for (let i = 0; i < numAxes; i++) {
      const val = Math.min(1000, Math.max(0, values[i]));
      const r = (val / 1000) * radius;
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);

      ctx.fillStyle = '#3C8D72';
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }
};

window.EnemCalculator = EnemCalculator;
