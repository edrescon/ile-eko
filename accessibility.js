// Barra de Acessibilidade Universal & Modo Noturno - ILÊ ÈKÓ
// Ajuste de tamanho de fontes, modo alto contraste e modo escuro para inclusão total

const AccessibilityManager = {
  fontSizeLevel: 0, // -1, 0, 1, 2
  isHighContrast: false,
  isDarkMode: false,

  init() {
    this.loadPreferences();
    this.applyPreferences();
    this.renderBar();
  },

  loadPreferences() {
    this.fontSizeLevel = parseInt(localStorage.getItem('ile_eko_font_size') || '0', 10);
    this.isHighContrast = localStorage.getItem('ile_eko_high_contrast') === 'true';
    this.isDarkMode = localStorage.getItem('ile_eko_dark_mode') === 'true';
  },

  savePreferences() {
    localStorage.setItem('ile_eko_font_size', this.fontSizeLevel);
    localStorage.setItem('ile_eko_high_contrast', this.isHighContrast);
    localStorage.setItem('ile_eko_dark_mode', this.isDarkMode);
  },

  increaseFontSize() {
    if (this.fontSizeLevel < 2) {
      this.fontSizeLevel++;
      requestAnimationFrame(() => {
        this.applyPreferences();
        this.renderBar();
        setTimeout(() => this.savePreferences(), 0);
      });
    }
  },

  decreaseFontSize() {
    if (this.fontSizeLevel > -1) {
      this.fontSizeLevel--;
      requestAnimationFrame(() => {
        this.applyPreferences();
        this.renderBar();
        setTimeout(() => this.savePreferences(), 0);
      });
    }
  },

  toggleHighContrast() {
    this.isHighContrast = !this.isHighContrast;
    if (this.isHighContrast) this.isDarkMode = false;
    requestAnimationFrame(() => {
      this.applyPreferences();
      this.renderBar();
      setTimeout(() => this.savePreferences(), 0);
    });
  },

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) this.isHighContrast = false;
    requestAnimationFrame(() => {
      this.applyPreferences();
      this.renderBar();
      setTimeout(() => this.savePreferences(), 0);
    });
  },

  applyPreferences() {
    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    // Tamanho de Fonte
    htmlEl.classList.remove('text-size-sm', 'text-size-base', 'text-size-lg', 'text-size-xl');
    if (this.fontSizeLevel === -1) htmlEl.classList.add('text-size-sm');
    else if (this.fontSizeLevel === 0) htmlEl.classList.add('text-size-base');
    else if (this.fontSizeLevel === 1) htmlEl.classList.add('text-size-lg');
    else if (this.fontSizeLevel === 2) htmlEl.classList.add('text-size-xl');

    // Alto Contraste
    if (this.isHighContrast) {
      bodyEl.classList.add('high-contrast-mode');
    } else {
      bodyEl.classList.remove('high-contrast-mode');
    }

    // Modo Escuro
    if (this.isDarkMode) {
      bodyEl.classList.add('dark-mode-active');
    } else {
      bodyEl.classList.remove('dark-mode-active');
    }
  },

  renderBar() {
    const container = document.getElementById('accessibility-bar-container');
    if (!container) return;

    container.innerHTML = `
      <div class="bg-emerald-950 text-emerald-100 text-[11px] py-1.5 px-4 border-b border-emerald-900 flex items-center justify-between flex-wrap gap-2">
        <div class="flex items-center gap-2">
          <span>♿ Acessibilidade:</span>
          <button onclick="AccessibilityManager.decreaseFontSize()" class="px-2 py-0.5 rounded bg-emerald-900/80 hover:bg-emerald-800 font-bold" title="Diminuir tamanho da fonte">A-</button>
          <button onclick="AccessibilityManager.increaseFontSize()" class="px-2 py-0.5 rounded bg-emerald-900/80 hover:bg-emerald-800 font-bold" title="Aumentar tamanho da fonte">A+</button>
        </div>

        <div class="flex items-center gap-3">
          <button onclick="AccessibilityManager.toggleHighContrast()" class="hover:underline flex items-center gap-1 font-semibold ${this.isHighContrast ? 'text-yellow-300 font-bold' : ''}" title="Alternar Modo Alto Contraste">
            <span>👁️</span> Alto Contraste ${this.isHighContrast ? '(Ativo)' : ''}
          </button>
          <button onclick="AccessibilityManager.toggleDarkMode()" class="hover:underline flex items-center gap-1 font-semibold ${this.isDarkMode ? 'text-teal-300 font-bold' : ''}" title="Alternar Modo Noturno">
            <span>🌙</span> Modo Noturno ${this.isDarkMode ? '(Ativo)' : ''}
          </button>
        </div>
      </div>
    `;
  }
};

window.AccessibilityManager = AccessibilityManager;
