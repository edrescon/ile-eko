// Router SPA - ILÊ ÈKÓ
// Gerenciamento de rotas por Hash — abordagem simplificada e robusta

const AppRouter = {
  currentRoute: 'home',
  routes: {
    'home':                  'view-home',
    'teste-vocacional':      'view-teste-vocacional',
    'cursos':                'view-cursos',
    'universidades':         'view-universidades',
    'notas-de-corte':        'view-notas-de-corte',
    'calculadora-enem':      'view-calculadora-enem',
    'onde-tenho-chance':     'view-onde-tenho-chance',
    'comparador':            'view-comparador',
    'formas-de-ingresso':    'view-formas-de-ingresso',
    'guia-do-estudante':     'view-formas-de-ingresso',
    'laboratorio-redacao':   'view-laboratorio-redacao',
    'simulado':              'view-simulado',
    'cronograma-estudos':    'view-cronograma-estudos',
    'bonificacao-regional':  'view-bonificacao-regional',
    'permanencia-estudantil':'view-permanencia-estudantil',
    'duvidas-frequentes':    'view-duvidas-frequentes',
    'faq':                   'view-duvidas-frequentes',
    'guia-do-vestibulando':  'view-duvidas-frequentes',
    'ia-ile-eko':            'view-duvidas-frequentes',
    'video-aulas':           'view-video-aulas',
    'jornal':                'view-jornal',
    'jornal-ile-eko':        'view-jornal',
    'sobre':                 'view-sobre',
    'apoie':                 'view-apoie',
    'colabore':              'view-apoie',
    'doar':                  'view-apoie',
    'dashboard':             'view-dashboard',
    'fontes-e-metodologia':  'view-fontes',
    'admin':                 'view-admin'
  },

  titles: {
    'home':                  'ILÊ ÈKÓ — Plataforma de Orientação Universitária',
    'teste-vocacional':      'Teste Vocacional — ILÊ ÈKÓ',
    'cursos':                'Catálogo de Cursos — ILÊ ÈKÓ',
    'universidades':         'Guia de Universidades — ILÊ ÈKÓ',
    'notas-de-corte':        'Notas de Corte SISU — ILÊ ÈKÓ',
    'calculadora-enem':      'Calculadora ENEM — ILÊ ÈKÓ',
    'onde-tenho-chance':     'Descubra Onde Sua Nota Pode Chegar — ILÊ ÈKÓ',
    'comparador':            'Comparador de Universidades — ILÊ ÈKÓ',
    'formas-de-ingresso':    'SISU, PROUNI, FIES e Cotas — ILÊ ÈKÓ',
    'laboratorio-redacao':   'Laboratório de Redação C5 — ILÊ ÈKÓ',
    'cronograma-estudos':    'Cronograma de Estudos — ILÊ ÈKÓ',
    'bonificacao-regional':  'Bonificação Regional SISU — ILÊ ÈKÓ',
    'permanencia-estudantil':'Permanência & PNAES — ILÊ ÈKÓ',
    'duvidas-frequentes':    'Central de Dúvidas & Guia — ILÊ ÈKÓ',
    'faq':                   'Central de Dúvidas & Guia — ILÊ ÈKÓ',
    'guia-do-vestibulando':  'Central de Dúvidas & Guia — ILÊ ÈKÓ',
    'ia-ile-eko':            'Central de Dúvidas & Guia — ILÊ ÈKÓ',
    'video-aulas':           'Videoaulas — ILÊ ÈKÓ',
    'jornal':                'Jornal Irúgbìn — ILÊ ÈKÓ',
    'jornal-ile-eko':        'Jornal Irúgbìn — ILÊ ÈKÓ',
    'sobre':                 'Sobre o ILÊ ÈKÓ',
    'apoie':                 'Apoie o ILÊ ÈKÓ — Campanha Solidária Pix',
    'colabore':              'Apoie o ILÊ ÈKÓ — Campanha Solidária Pix',
    'doar':                  'Apoie o ILÊ ÈKÓ — Campanha Solidária Pix',
    'dashboard':             'Meu Painel — ILÊ ÈKÓ',
    'fontes-e-metodologia':  'Fontes Oficiais — ILÊ ÈKÓ',
    'admin':                 'Administração — ILÊ ÈKÓ'
  },

  init() {
    // Escuta mudanças no hash da URL
    window.addEventListener('hashchange', () => {
      this.handleRoute();
    });
    // Processa rota atual ao carregar
    this.handleRoute();
  },

  navigate(route) {
    window.location.hash = '#' + route;
  },

  getHash() {
    let hash = window.location.hash.replace('#', '').trim();
    // Remove sub-parâmetros (ex: cursos/pedagogia → cursos)
    if (hash.includes('/')) {
      const parts = hash.split('/');
      return { route: parts[0], param: parts[1] };
    }
    return { route: hash || 'home', param: null };
  },

  handleRoute() {
    const { route, param } = this.getHash();
    const viewId = this.routes[route] || this.routes['home'];
    const actualRoute = this.routes[route] ? route : 'home';
    this.currentRoute = actualRoute;

    // Atualiza título
    document.title = this.titles[actualRoute] || 'ILÊ ÈKÓ';

    // Esconde todas as views
    document.querySelectorAll('.app-view').forEach(v => {
      v.classList.add('hidden');
      v.classList.remove('active');
    });

    // Exibe a view da rota
    const activeView = document.getElementById(viewId);
    if (activeView) {
      activeView.classList.remove('hidden');
      activeView.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Atualiza nav links (Sidebar e Mobile Drawer)
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = (link.getAttribute('href') || '').replace('#', '');
      if (href === actualRoute) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Atualiza o Breadcrumb da Topbar
    const breadcrumbEl = document.getElementById('topbar-breadcrumb');
    if (breadcrumbEl) {
      const labels = {
        'home':                  '🏠 Visão Geral',
        'teste-vocacional':      '🧭 Teste Vocacional',
        'cursos':                '🎓 Catálogo de Cursos',
        'universidades':         '🏛️ Universidades & IFs',
        'notas-de-corte':        '📊 Notas de Corte MEC',
        'calculadora-enem':      '🧮 Calculadora ENEM/TRI',
        'onde-tenho-chance':     '🟢 Onde Tenho Chance',
        'comparador':            '⚖️ Comparador de Cursos',
        'formas-de-ingresso':    '📖 Cotas, SISU & PROUNI',
        'guia-do-estudante':     '📖 Guia do Estudante',
        'laboratorio-redacao':   '✍️ Redação Nota 1000',
        'simulado':              '📝 Simulado Oficial ENEM',
        'cronograma-estudos':    '📅 Planner Semanal',
        'bonificacao-regional':  '📈 Bônus Regional (+10%)',
        'permanencia-estudantil':'🏠 Auxílios & PNAES',
        'duvidas-frequentes':    '💡 Dúvidas & Guia',
        'faq':                   '💡 Dúvidas & Guia',
        'guia-do-vestibulando':  '💡 Dúvidas & Guia',
        'ia-ile-eko':            '💡 Dúvidas & Guia',
        'video-aulas':           '🎥 Videoaulas do Pré',
        'jornal':                '🌱 Jornal Irúgbìn',
        'jornal-ile-eko':        '🌱 Jornal Irúgbìn',
        'sobre':                 '📜 Sobre o ILÊ ÈKÓ',
        'apoie':                 '❤️ Apoie o ILÊ ÈKÓ',
        'colabore':              '❤️ Apoie o ILÊ ÈKÓ',
        'doar':                  '❤️ Apoie o ILÊ ÈKÓ',
        'dashboard':             '👤 Meu Painel do Estudante',
        'fontes-e-metodologia':  '🏛️ Fontes Oficiais MEC',
        'admin':                 '🛡️ Painel Administrativo'
      };
      breadcrumbEl.textContent = labels[actualRoute] || '🏠 Visão Geral';
    }

    // Notifica módulos da rota ativa
    this.notifyModule(actualRoute, param);
  },

  notifyModule(route, param) {
    try {
      if (route === 'cursos' && window.CourseCatalog) window.CourseCatalog.renderCatalog(param);
      else if (route === 'universidades' && window.UniversityCatalog) window.UniversityCatalog.renderCatalog(param);
      else if (route === 'notas-de-corte' && window.CutoffExplorer) window.CutoffExplorer.render();
      else if (route === 'dashboard' && window.StudentDashboard) window.StudentDashboard.render();
      else if (route === 'comparador' && window.ComparatorEngine) window.ComparatorEngine.render();
      else if (route === 'onde-tenho-chance' && window.MatchEngine) window.MatchEngine.render();
      else if ((route === 'formas-de-ingresso' || route === 'guia-do-estudante') && window.App) window.App.renderFormasIngresso();
      else if (route === 'laboratorio-redacao' && window.EssayLab) window.EssayLab.render();
      else if (route === 'simulado' && window.Simulado) window.Simulado.render();
      else if (route === 'cronograma-estudos' && window.StudyPlanner) window.StudyPlanner.render();
      else if (route === 'bonificacao-regional' && window.BonusRegional) window.BonusRegional.render();
      else if (route === 'permanencia-estudantil' && window.PermanenciaCalculator) window.PermanenciaCalculator.render();
      else if ((route === 'duvidas-frequentes' || route === 'faq' || route === 'guia-do-vestibulando' || route === 'ia-ile-eko') && window.DuvidasFrequentes) window.DuvidasFrequentes.render();
      else if (route === 'video-aulas' && window.VideoAulasModule) window.VideoAulasModule.render();
      else if ((route === 'jornal' || route === 'jornal-ile-eko') && window.JornalModule) window.JornalModule.render();
      else if ((route === 'apoie' || route === 'colabore' || route === 'doar') && window.ApoieModule) window.ApoieModule.renderView();
      else if (route === 'admin' && window.AdminPanel) window.AdminPanel.render();
    } catch(e) {
      console.warn('Erro ao notificar módulo da rota', route, e);
    }
  }
};

window.AppRouter = AppRouter;
