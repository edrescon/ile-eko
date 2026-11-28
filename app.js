// Orquestrador Central da Plataforma - ILÊ ÈKÓ
// Inicialização segura com try-catch em cada módulo para evitar falha total

const App = {
  currentIngressoTab: 'sisu',
  currentIngressoSubView: 'all',

  init() {
    console.log('🌱 ILÊ ÈKÓ — Inicializando plataforma...');

    // 1. Acessibilidade
    try { if (window.AccessibilityManager) window.AccessibilityManager.init(); } catch(e) { console.warn('AccessibilityManager:', e); }

    // 2. Auth / Login & Registro de Acesso
    try { if (window.AuthManager) window.AuthManager.init(); } catch(e) { console.warn('AuthManager:', e); }
    try { if (window.UserRegistry) window.UserRegistry.track(); } catch(e) { console.warn('UserRegistry.track:', e); }

    // 3. Módulos pedagógicos
    try { if (window.VocationalEngine) window.VocationalEngine.init(); } catch(e) { console.warn('VocationalEngine:', e); }
    try { if (window.EnemCalculator) window.EnemCalculator.init(); } catch(e) { console.warn('EnemCalculator:', e); }
    try { if (window.StudentDashboard) window.StudentDashboard.init(); } catch(e) { console.warn('StudentDashboard:', e); }
    try { if (window.DuvidasFrequentes) window.DuvidasFrequentes.init(); } catch(e) { console.warn('DuvidasFrequentes:', e); }
    try { if (window.IAAdvisor) window.IAAdvisor.init(); } catch(e) { console.warn('IAAdvisor:', e); }

    // 4. Diferenciais exclusivos
    try { if (window.EssayLab) window.EssayLab.init(); } catch(e) { console.warn('EssayLab:', e); }
    try { if (window.StudyPlanner) window.StudyPlanner.init(); } catch(e) { console.warn('StudyPlanner:', e); }
    try { if (window.BonusRegional) window.BonusRegional.init(); } catch(e) { console.warn('BonusRegional:', e); }
    try { if (window.PermanenciaCalculator) window.PermanenciaCalculator.init(); } catch(e) { console.warn('PermanenciaCalculator:', e); }
    try { if (window.Simulado) window.Simulado.init(); } catch(e) { console.warn('Simulado:', e); }

    // 5. Catálogos
    try { if (window.CourseCatalog) window.CourseCatalog.renderCatalog(); } catch(e) { console.warn('CourseCatalog:', e); }
    try { if (window.UniversityCatalog) window.UniversityCatalog.renderCatalog(); } catch(e) { console.warn('UniversityCatalog:', e); }
    try { if (window.CutoffExplorer) window.CutoffExplorer.render(); } catch(e) { console.warn('CutoffExplorer:', e); }
    try { if (window.MatchEngine) window.MatchEngine.render(); } catch(e) { console.warn('MatchEngine:', e); }
    try { if (window.ComparatorEngine) window.ComparatorEngine.render(); } catch(e) { console.warn('ComparatorEngine:', e); }
    try { if (window.StudentDashboard) window.StudentDashboard.render(); } catch(e) { console.warn('StudentDashboard.render:', e); }

    // 6. Formas de Ingresso & Mídia Comunitária
    try { this.renderFormasIngresso(); } catch(e) { console.warn('renderFormasIngresso:', e); }
    try { if (window.VideoAulasModule) window.VideoAulasModule.render(); } catch(e) { console.warn('VideoAulasModule:', e); }
    try { if (window.JornalModule) window.JornalModule.render(); } catch(e) { console.warn('JornalModule:', e); }
    try { if (window.ApoieModule) window.ApoieModule.renderView(); } catch(e) { console.warn('ApoieModule:', e); }

    // 7. *** ROTEADOR SPA *** (deve ser o último)
    try { if (window.AppRouter) window.AppRouter.init(); } catch(e) { console.warn('AppRouter:', e); }

    // 8. Eventos globais
    this.bindGlobalEvents();

    console.log('✅ ILÊ ÈKÓ inicializado com sucesso!');
  },

  bindGlobalEvents() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    if (mobileMenuBtn && mobileMenuDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenuDrawer.classList.toggle('hidden');
      });
    }

    if (mobileMenuClose && mobileMenuDrawer) {
      mobileMenuClose.addEventListener('click', () => {
        mobileMenuDrawer.classList.add('hidden');
      });
    }

    document.querySelectorAll('#mobile-menu-drawer a').forEach(link => {
      link.addEventListener('click', () => {
        if (mobileMenuDrawer) mobileMenuDrawer.classList.add('hidden');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (mobileMenuDrawer && !mobileMenuDrawer.classList.contains('hidden')) {
          mobileMenuDrawer.classList.add('hidden');
        }
        // Fecha modal de auth se aberto
        document.getElementById('auth-gate-modal')?.remove();
      }
    });
  },

  // Busca Global
  executeGlobalSearch(query) {
    if (!query || !query.trim()) return;
    const q = query.trim().toLowerCase();

    if (q.includes('jornal') || q.includes('irúgbìn') || q.includes('irugbin') || q.includes('revista') || q.includes('noticia') || q.includes('artigo')) {
      window.location.hash = '#jornal';
    } else if (q.includes('video') || q.includes('aula') || q.includes('videoaula') || q.includes('gravada') || q.includes('youtube')) {
      window.location.hash = '#video-aulas';
    } else if (q.includes('simulado') || q.includes('questao') || q.includes('prova')) {
      window.location.hash = '#simulado';
    } else if (q.includes('redacao') || q.includes('c5') || q.includes('tema')) {
      window.location.hash = '#laboratorio-redacao';
    } else if (q.includes('universidade') || q.includes('uff') || q.includes('ufrj') || q.includes('uerj') ||
        q.includes('usp') || q.includes('federal') || q.includes('campus') || q.includes('instituto')) {
      window.location.hash = '#universidades';
      setTimeout(() => {
        const input = document.getElementById('uni-search-input');
        if (input) {
          input.value = query;
          if (window.UniversityCatalog) window.UniversityCatalog.handleSearch(query);
        }
      }, 150);
    } else {
      window.location.hash = '#cursos';
      setTimeout(() => {
        const input = document.getElementById('courses-search-input');
        if (input) {
          input.value = query;
          if (window.CourseCatalog) window.CourseCatalog.search(query);
        }
      }, 150);
    }
  },

  // Formas de Ingresso
  setIngressoTab(tab) {
    this.currentIngressoTab = tab;
    this.currentIngressoSubView = 'all';
    this.renderFormasIngresso();
  },

  setIngressoSubView(subView) {
    this.currentIngressoSubView = subView;
    this.renderFormasIngresso();
  },

  renderFormasIngresso() {
    const container = document.getElementById('guides-content-container');
    if (!container) return;

    // Usa FORMAS_INGRESSO_DATA (nome correto da variável no arquivo educational_guides.js)
    if (typeof FORMAS_INGRESSO_DATA === 'undefined') {
      container.innerHTML = '<p class="p-8 text-gray-500 text-center">Carregando guias de ingresso...</p>';
      return;
    }

    const data = FORMAS_INGRESSO_DATA;

    const tabs = [
      { id: 'sisu',          label: '📊 SISU (Públicas)',            icon: '🏛️' },
      { id: 'prouni',        label: '🎓 PROUNI (Bolsas)',            icon: '📜' },
      { id: 'fies',          label: '💰 FIES & FIES Social',         icon: '🏦' },
      { id: 'cotas',         label: '📜 Nova Lei de Cotas (14.723)', icon: '⚖️' },
      { id: 'vestibulares',  label: '📝 Vestibulares Próprios',      icon: '✍️' },
      { id: 'transferencia', label: '🔄 Transferência & Reopção',    icon: '🔁' }
    ];

    const currentData = data[this.currentIngressoTab] || data['sisu'];

    let innerContent = '';

    if (this.currentIngressoSubView === 'oque') {
      innerContent = currentData.oque || '<p class="text-gray-500 p-4">Conteúdo não disponível.</p>';
    } else if (this.currentIngressoSubView === 'comofunciona') {
      innerContent = currentData.comofunciona || '<p class="text-gray-500 p-4">Conteúdo não disponível.</p>';
    } else {
      innerContent = `
        <div class="space-y-4 animate-fadeIn">
          <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <h3 class="text-2xl font-black text-gray-900 mb-3">${currentData.title}</h3>
            <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full mb-4">
              ${currentData.badge || ''}
            </span>
          </div>
          ${currentData.oque || ''}
          ${currentData.comofunciona || ''}
        </div>
      `;
    }

    const tabsHtml = tabs.map(t => `
      <button onclick="App.setIngressoTab('${t.id}')"
        class="px-4 py-3 rounded-2xl whitespace-nowrap transition-all flex items-center gap-2 text-xs font-bold ${
          this.currentIngressoTab === t.id
            ? 'bg-emerald-800 text-white shadow-md'
            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
        }">
        <span>${t.icon}</span> <span>${t.label}</span>
      </button>
    `).join('');

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Abas dos Programas -->
        <div class="flex items-center gap-2 overflow-x-auto pb-2">
          ${tabsHtml}
        </div>

        <!-- Sub-botões: O que é / Como funciona / Guia completo -->
        <div class="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl w-fit text-xs font-bold">
          <button onclick="App.setIngressoSubView('all')" class="px-3.5 py-1.5 rounded-xl transition-all ${this.currentIngressoSubView === 'all' ? 'bg-white text-emerald-950 shadow' : 'text-gray-600 hover:text-gray-900'}">
            ✦ Guia Completo
          </button>
          <button onclick="App.setIngressoSubView('oque')" class="px-3.5 py-1.5 rounded-xl transition-all ${this.currentIngressoSubView === 'oque' ? 'bg-white text-emerald-950 shadow' : 'text-gray-600 hover:text-gray-900'}">
            📖 O Que É?
          </button>
          <button onclick="App.setIngressoSubView('comofunciona')" class="px-3.5 py-1.5 rounded-xl transition-all ${this.currentIngressoSubView === 'comofunciona' ? 'bg-white text-emerald-950 shadow' : 'text-gray-600 hover:text-gray-900'}">
            ⚙️ Como Funciona?
          </button>
        </div>

        <!-- Conteúdo -->
        ${innerContent}
      </div>
    `;
  }
};

window.App = App;

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  try {
    App.init();
  } catch(e) {
    console.error('Erro crítico na inicialização:', e);
  }
});
