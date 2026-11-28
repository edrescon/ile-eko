// =====================================================================
// MÍDIA COMUNITÁRIA ILÊ ÈKÓ — Videoaulas & Jornal Irúgbìn
// O Administrador cadastra e gerencia as videoaulas e as edições do Jornal.
// Suporta envio de vídeo por LINK OU por ARQUIVO (MP4/WebM), materiais e Leitor Jornal-Revista.
// =====================================================================

// -------------------------------------------------------------
// 0. ARMAZENAMENTO DE ARQUIVOS DE VÍDEO (IndexedDB com Fallback em Memória)
// Permite salvar vídeos de qualquer tamanho (MP4/WebM) sem estourar o localStorage.
// -------------------------------------------------------------
const VideoStorage = {
  DB_NAME: 'ile_eko_midia_db',
  STORE_NAME: 'videos',
  _memoryCache: {},

  async getDB() {
    if (typeof window === 'undefined' || !window.indexedDB) return null;
    return new Promise((resolve) => {
      try {
        const req = window.indexedDB.open(this.DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.STORE_NAME)) {
            db.createObjectStore(this.STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  },

  async salvarVideo(id, blobOrData, nome, tipo) {
    this._memoryCache[id] = { data: blobOrData, nome, tipo };
    try {
      const db = await this.getDB();
      if (!db) return true;
      return new Promise((resolve) => {
        const tx = db.transaction(this.STORE_NAME, 'readwrite');
        const store = tx.objectStore(this.STORE_NAME);
        store.put({ id, data: blobOrData, nome, tipo, dataCriacao: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(true);
      });
    } catch (e) {
      return true;
    }
  },

  async obterVideo(id) {
    if (this._memoryCache[id]) return this._memoryCache[id];
    try {
      const db = await this.getDB();
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction(this.STORE_NAME, 'readonly');
        const store = tx.objectStore(this.STORE_NAME);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      return null;
    }
  },

  async removerVideo(id) {
    delete this._memoryCache[id];
    try {
      const db = await this.getDB();
      if (!db) return;
      const tx = db.transaction(this.STORE_NAME, 'readwrite');
      tx.objectStore(this.STORE_NAME).delete(id);
    } catch (e) {}
  }
};
window.VideoStorage = VideoStorage;

// Armazenamento de Arquivos PDF do Jornal Irúgbìn (IndexedDB com Fallback)
const JornalStorage = {
  DB_NAME: 'ile_eko_midia_db',
  STORE_NAME: 'jornal_pdfs',
  _memoryCache: {},

  async getDB() {
    if (typeof window === 'undefined' || !window.indexedDB) return null;
    return new Promise((resolve) => {
      try {
        const req = window.indexedDB.open(this.DB_NAME, 2);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('videos')) {
            db.createObjectStore('videos', { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains(this.STORE_NAME)) {
            db.createObjectStore(this.STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  },

  async salvarPdf(id, blobOrData, nome) {
    this._memoryCache[id] = { data: blobOrData, nome };
    try {
      const db = await this.getDB();
      if (!db) return true;
      return new Promise((resolve) => {
        const tx = db.transaction(this.STORE_NAME, 'readwrite');
        const store = tx.objectStore(this.STORE_NAME);
        store.put({ id, data: blobOrData, nome, dataCriacao: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(true);
      });
    } catch (e) {
      return true;
    }
  },

  async obterPdf(id) {
    if (this._memoryCache[id]) return this._memoryCache[id];
    try {
      const db = await this.getDB();
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction(this.STORE_NAME, 'readonly');
        const store = tx.objectStore(this.STORE_NAME);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      return null;
    }
  },

  async removerPdf(id) {
    delete this._memoryCache[id];
    try {
      const db = await this.getDB();
      if (!db) return;
      const tx = db.transaction(this.STORE_NAME, 'readwrite');
      tx.objectStore(this.STORE_NAME).delete(id);
    } catch (e) {}
  }
};
window.JornalStorage = JornalStorage;



// -------------------------------------------------------------
// 1. MÓDULO DE VIDEOAULAS
// -------------------------------------------------------------
const VideoAulasModule = {
  STORAGE_KEY: 'ile_eko_video_aulas',
  WATCHED_KEY: 'ile_eko_videos_assistidos',
  DISCIPLINAS_KEY: 'ile_eko_disciplinas_personalizadas',

  filtroArea: 'Todas',
  filtroDisciplina: 'Todas',
  busca: '',

  // Lista canônica de todas as disciplinas do currículo
  DISCIPLINAS_PADRAO: [
    'Língua Portuguesa',
    'Redação',
    'Literatura Brasileira & Africana',
    'Matemática',
    'Física',
    'Química',
    'Biologia',
    'História do Brasil',
    'História Geral & Africana',
    'Geografia',
    'Filosofia',
    'Sociologia',
    'Relações Étnico-Raciais & Cultura Afro-Brasileira',
    'Atualidades & Cidadania',
    'Língua Inglesa',
    'Língua Espanhola',
    'Artes & Cultura Visual',
    'Orientação Pedagógica & Projeto de Vida'
  ],

  // Inicia vazio; apenas aulas reais cadastradas pela coordenação/professores serão exibidas
  defaultAulas: [],

  getAulas() {
    try {
      const salvas = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || 'null');
      if (Array.isArray(salvas)) {
        // Remove quaisquer mocks ou aulas de teste legadas
        const limpas = salvas.filter(a => a && a.id && !String(a.id).startsWith('aula-inaugural-'));
        if (limpas.length !== salvas.length) {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(limpas));
        }
        return limpas;
      }
    } catch (e) {}
    return [];
  },

  atualizarHomeDestaque() {
    const container = document.getElementById('home-videoaulas-destaque');
    if (!container) return;
    const aulas = this.getAulas();
    if (!aulas || aulas.length === 0) {
      container.innerHTML = `
        <div class="p-3.5 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-between">
          <div class="flex items-center gap-2.5 truncate">
            <span class="w-8 h-8 rounded-xl bg-red-600/40 text-red-200 flex items-center justify-center text-sm font-bold flex-shrink-0">🎬</span>
            <div class="truncate">
              <div class="text-xs font-bold text-white truncate">Gravações em Andamento</div>
              <div class="text-[11px] text-red-200/80 truncate">Professores preparando aulas e materiais de apoio</div>
            </div>
          </div>
          <span class="text-[10px] font-bold bg-amber-500/20 text-amber-200 px-2 py-0.5 rounded-lg border border-amber-400/30 whitespace-nowrap ml-2">Em produção</span>
        </div>
      `;
      return;
    }
    const destaques = aulas.slice(0, 2);
    container.innerHTML = destaques.map(aula => `
      <div onclick="if(window.VideoAulasModule) VideoAulasModule.abrirPlayerModal('${aula.id}')" class="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer flex items-center justify-between transition-all">
        <div class="flex items-center gap-2 truncate">
          <span class="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-xs flex-shrink-0">▶</span>
          <span class="text-xs font-bold truncate">${aula.titulo}</span>
        </div>
        <span class="text-[10px] font-bold text-red-200 whitespace-nowrap pl-2">${aula.duracao || 'Aula'}</span>
      </div>
    `).join('');
  },

  salvarAulas(lista) {
    try {
      // Remove campos binários gigantes do localStorage antes de salvar o JSON leve
      const listaLeve = lista.map(a => {
        const copia = { ...a };
        if (copia.videoArquivoUrl && copia.videoArquivoUrl.length > 500000) {
          copia.videoArquivoUrl = ''; // O dado bruto já está persistido no IndexedDB via VideoStorage
        }
        return copia;
      });
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(listaLeve));
    } catch (e) {
      console.warn('Aviso ao salvar aulas no localStorage:', e);
    }
    this.atualizarHomeDestaque();
    this.syncSupabase(lista);
  },

  // Retorna todas as disciplinas (padrão + criadas pelo administrador + presentes nas aulas)
  getTodasDisciplinas() {
    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(this.DISCIPLINAS_KEY) || '[]');
    } catch (e) {
      custom = [];
    }

    const unicas = new Set([...this.DISCIPLINAS_PADRAO, ...custom]);
    
    // Adiciona também disciplinas que estejam cadastradas em aulas existentes
    const aulas = this.getAulas();
    aulas.forEach(a => {
      if (a.disciplina && a.disciplina.trim()) {
        unicas.add(a.disciplina.trim());
      }
    });

    return Array.from(unicas);
  },

  // Permite criar e persistir uma nova disciplina customizada
  adicionarDisciplinaPersonalizada(nome) {
    if (!nome) return '';
    const clean = nome.trim();
    if (!clean) return '';

    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(this.DISCIPLINAS_KEY) || '[]');
    } catch (e) {
      custom = [];
    }

    const jaExiste = this.DISCIPLINAS_PADRAO.some(d => d.toLowerCase() === clean.toLowerCase()) ||
                     custom.some(d => d.toLowerCase() === clean.toLowerCase());

    if (!jaExiste) {
      custom.push(clean);
      try {
        localStorage.setItem(this.DISCIPLINAS_KEY, JSON.stringify(custom));
      } catch (e) {}
    }
    return clean;
  },

  _jaCarregouSupabase: false,

  async carregarRemotoSupabase() {
    const cfg = window.ILE_EKO_CONFIG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseKey) return;
    if (this._jaCarregouSupabase) return;
    this._jaCarregouSupabase = true;
    try {
      const resp = await fetch(cfg.supabaseUrl + '/rest/v1/video_aulas?select=*&order=criado_em.desc', {
        headers: {
          apikey: cfg.supabaseKey,
          Authorization: 'Bearer ' + cfg.supabaseKey
        }
      });
      if (!resp.ok) return;
      const dados = await resp.json();
      if (Array.isArray(dados) && dados.length > 0) {
        const remotas = dados.map(d => ({
          id: d.id,
          titulo: d.titulo,
          area: d.area,
          disciplina: d.disciplina || d.area,
          professor: d.professor || '',
          duracao: d.duracao || '30 min',
          tipoEnvio: d.arquivo_url ? 'arquivo' : 'link',
          youtubeUrl: d.youtube_url || '',
          videoLink: d.youtube_url || '',
          videoArquivoUrl: d.arquivo_url || '',
          videoNome: d.arquivo_nome || '',
          materialUrl: d.arquivo_url || '',
          materialNome: d.arquivo_nome || '',
          arquivoUrl: d.arquivo_url || '',
          arquivoNome: d.arquivo_nome || '',
          descricao: d.descricao || '',
          data: d.data,
          destaque: !!d.destaque
        }));
        const locais = this.getAulas();
        const ids = new Set(remotas.map(r => r.id));
        const combinadas = [...remotas];
        locais.forEach(l => {
          if (!ids.has(l.id)) combinadas.push(l);
        });
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(combinadas));
        const container = document.getElementById('video-aulas-container');
        if (container) this.render();
      }
    } catch (e) {
      console.warn('Sincronização remota de Videoaulas com Supabase:', e);
    }
  },

  async syncSupabase(lista) {
    const cfg = window.ILE_EKO_CONFIG || {};
    if (cfg.supabaseUrl && cfg.supabaseKey) {
      try {
        const token = (window.UserRegistry && UserRegistry._adminToken) || cfg.supabaseKey;
        for (const aula of lista) {
          fetch(cfg.supabaseUrl + '/rest/v1/video_aulas?on_conflict=id', {
            method: 'POST',
            headers: {
              apikey: cfg.supabaseKey,
              Authorization: 'Bearer ' + token,
              'Content-Type': 'application/json',
              Prefer: 'resolution=merge-duplicates,return=minimal'
            },
            body: JSON.stringify({
              id: aula.id,
              titulo: aula.titulo,
              area: aula.area,
              disciplina: aula.disciplina,
              professor: aula.professor,
              duracao: aula.duracao,
              youtube_url: aula.youtubeUrl || aula.videoLink || '',
              descricao: aula.descricao || '',
              arquivo_url: (aula.materialUrl || aula.arquivoUrl || ''),
              arquivo_nome: (aula.materialNome || aula.arquivoNome || ''),
              arquivo_tipo: aula.arquivoTipo || '',
              destaque: !!aula.destaque
            })
          }).catch(() => {});
        }
      } catch (e) {}
    }
  },

  // 1. YouTube ID Parser
  getYoutubeId(url) {
    if (!url) return '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = String(url).match(regExp);
    return (match && match[2].length === 11) ? match[2] : '';
  },

  // 2. Google Drive Video Parser
  getDriveEmbedUrl(url) {
    if (!url) return '';
    const match = String(url).match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
    const matchId = String(url).match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (matchId && matchId[1]) {
      return `https://drive.google.com/file/d/${matchId[1]}/preview`;
    }
    return '';
  },

  // 3. Vimeo Video Parser
  getVimeoEmbedUrl(url) {
    if (!url) return '';
    const match = String(url).match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|)(\d+)/);
    if (match && match[3]) {
      return `https://player.vimeo.com/video/${match[3]}`;
    }
    return '';
  },

  getAssistidos() {
    try {
      return JSON.parse(localStorage.getItem(this.WATCHED_KEY) || '[]');
    } catch (e) { return []; }
  },

  toggleAssistido(id) {
    let list = this.getAssistidos();
    if (list.includes(id)) {
      list = list.filter(item => item !== id);
    } else {
      list.push(id);
    }
    localStorage.setItem(this.WATCHED_KEY, JSON.stringify(list));
    this.render();
  },

  setArea(area) {
    this.filtroArea = area;
    this.render();
  },

  setDisciplina(disc) {
    this.filtroDisciplina = disc;
    this.render();
  },

  setBusca(txt) {
    this.busca = (txt || '').toLowerCase().trim();
    this.render();
  },

  // RECEBIMENTO E REPRODUÇÃO DO VÍDEO (LINK OU ARQUIVO)
  async abrirPlayerModal(aulaId) {
    const aula = this.getAulas().find(a => a.id === aulaId);
    if (!aula) return;

    // Detecta fonte do vídeo
    const videoUrlRaw = aula.youtubeUrl || aula.videoLink || '';
    const yId = this.getYoutubeId(videoUrlRaw);
    const driveEmbed = !yId ? this.getDriveEmbedUrl(videoUrlRaw) : '';
    const vimeoEmbed = !yId && !driveEmbed ? this.getVimeoEmbedUrl(videoUrlRaw) : '';

    // Verifica se foi enviado por arquivo de vídeo (Upload local)
    let videoFileSrc = '';
    let isVideoArquivo = (aula.tipoEnvio === 'arquivo') || (!yId && !driveEmbed && !vimeoEmbed && (aula.videoArquivoUrl || aula.arquivoUrl));

    if (isVideoArquivo) {
      const stored = await VideoStorage.obterVideo(aula.id);
      if (stored && stored.data) {
        if (typeof Blob !== 'undefined' && stored.data instanceof Blob) {
          videoFileSrc = URL.createObjectURL(stored.data);
        } else {
          videoFileSrc = stored.data;
        }
      } else if (aula.videoArquivoUrl || aula.arquivoUrl) {
        videoFileSrc = aula.videoArquivoUrl || aula.arquivoUrl;
      }
    }

    let modal = document.getElementById('video-player-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'video-player-modal';
      document.body.appendChild(modal);
    }

    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn';
    modal.innerHTML = `
      <div class="bg-gray-900 text-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-gray-700 flex flex-col max-h-[94vh]">
        
        <!-- Topo do Player -->
        <div class="p-4 sm:p-5 flex items-center justify-between border-b border-gray-800 bg-gray-950">
          <div class="flex items-center gap-2 sm:gap-3 truncate">
            <span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs whitespace-nowrap">
              ${aula.disciplina || aula.area}
            </span>
            <h3 class="font-bold text-sm sm:text-base truncate">${aula.titulo}</h3>
          </div>
          <button onclick="document.getElementById('video-player-modal').remove()" class="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 text-lg font-bold" aria-label="Fechar">✕</button>
        </div>
        
        <!-- ÁREA DO VÍDEO (RECEBIMENTO AUTOMÁTICO DE LINK OU ARQUIVO) -->
        <div class="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
          ${yId ? `
            <!-- Player 1: YouTube Embed -->
            <iframe src="https://www.youtube.com/embed/${yId}?autoplay=1&rel=0" class="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          ` : driveEmbed ? `
            <!-- Player 2: Google Drive Preview Embed -->
            <iframe src="${driveEmbed}" class="w-full h-full border-0" allow="autoplay" allowfullscreen></iframe>
          ` : vimeoEmbed ? `
            <!-- Player 3: Vimeo Embed -->
            <iframe src="${vimeoEmbed}?autoplay=1" class="w-full h-full border-0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
          ` : isVideoArquivo && videoFileSrc ? `
            <!-- Player 4: Arquivo de Vídeo Direto (MP4, WebM) -->
            <video src="${videoFileSrc}" controls autoplay playsinline class="w-full h-full bg-black">
              Seu navegador não suporta a tag de vídeo HTML5.
            </video>
          ` : videoUrlRaw ? `
            <!-- Player 5: Link Direto / Link Externo -->
            <div class="w-full h-full flex flex-col items-center justify-center text-gray-300 p-6 text-center space-y-3">
              <span class="text-5xl">🎥</span>
              <p class="text-sm font-semibold text-white">Videoaula vinculada via link externo</p>
              <a href="${videoUrlRaw}" target="_blank" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow flex items-center gap-2">
                <span>Assistir no Provedor Externo ↗</span>
              </a>
            </div>
          ` : `
            <!-- Player Vazio -->
            <div class="w-full h-full flex flex-col items-center justify-center text-gray-400 p-6 text-center space-y-2">
              <span class="text-4xl">📹</span>
              <p class="text-sm font-semibold">Vídeo em processamento pelo professor.</p>
            </div>
          `}
        </div>

        <!-- Informações e Material de Apoio -->
        <div class="p-5 sm:p-6 overflow-y-auto space-y-4 bg-gray-900">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 border-b border-gray-800 pb-3">
            <div class="flex flex-wrap items-center gap-2 sm:gap-3">
              <span>👨‍🏫 <strong>${aula.professor}</strong></span>
              <span>•</span>
              <span>📚 <strong>${aula.disciplina || aula.area}</strong></span>
              <span>•</span>
              <span>⏱️ ${aula.duracao || 'Aula'}</span>
              <span>•</span>
              <span class="text-emerald-400 font-bold">
                ${isVideoArquivo ? '📁 Transmitido via Arquivo de Vídeo' : '🔗 Transmitido via Link'}
              </span>
            </div>
            <button onclick="VideoAulasModule.toggleAssistido('${aula.id}'); document.getElementById('video-player-modal').remove();" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-600 transition-colors">
              ${this.getAssistidos().includes(aula.id) ? '✅ Concluída' : 'Marcar como Assistida'}
            </button>
          </div>

          <!-- Botão de Download se for Arquivo de Vídeo -->
          ${isVideoArquivo && videoFileSrc ? `
            <div class="p-3 bg-gray-800/80 rounded-2xl border border-gray-700 flex items-center justify-between gap-3 text-xs">
              <div class="flex items-center gap-2 truncate">
                <span class="text-xl">🎬</span>
                <div class="truncate">
                  <span class="font-bold text-white">${aula.videoNome || 'Arquivo de Vídeo'}</span>
                  <span class="text-[11px] text-gray-400 block">${aula.videoTamanho || 'MP4'} · Salvo na plataforma</span>
                </div>
              </div>
              <a href="${videoFileSrc}" download="${aula.videoNome || 'video-aula.mp4'}" class="px-3.5 py-1.5 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-bold whitespace-nowrap">
                Baixar Vídeo 📥
              </a>
            </div>
          ` : ''}

          <!-- Material Didático de Apoio em PDF (se houver) -->
          ${(aula.materialUrl || (aula.arquivoUrl && !isVideoArquivo)) ? `
            <div class="p-3.5 bg-emerald-950/70 border border-emerald-500/30 rounded-2xl flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 truncate">
                <span class="text-2xl">📄</span>
                <div class="truncate">
                  <div class="font-bold text-xs text-white truncate">${aula.materialNome || aula.arquivoNome || 'Material Didático da Aula (PDF)'}</div>
                  <div class="text-[11px] text-emerald-300">Material didático e exercícios fornecidos pelo professor</div>
                </div>
              </div>
              <a href="${aula.materialUrl || aula.arquivoUrl}" download="${aula.materialNome || aula.arquivoNome || 'material'}" target="_blank" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs whitespace-nowrap shadow flex items-center gap-1.5 transition-transform hover:scale-105">
                <span>Baixar Material 📎</span>
              </a>
            </div>
          ` : ''}

          <p class="text-xs sm:text-sm text-gray-300 leading-relaxed whitespace-pre-line">${aula.descricao || 'Sem descrição pedagógica informada.'}</p>
        </div>
      </div>
    `;
  },

  render() {
    this.carregarRemotoSupabase();
    this.atualizarHomeDestaque();
    const container = document.getElementById('video-aulas-container');
    if (!container) return;

    const aulas = this.getAulas();
    const assistidos = this.getAssistidos();
    const areas = ['Todas', 'Redação', 'Matemática', 'Humanas', 'Natureza', 'Atualidades'];
    const todasDisciplinas = ['Todas', ...this.getTodasDisciplinas()];
    const isAdmin = !!(window.AdminPanel && AdminPanel.isAdmin());

    const filtradas = aulas.filter(a => {
      const matchArea = this.filtroArea === 'Todas' || a.area === this.filtroArea;
      const matchDisc = this.filtroDisciplina === 'Todas' || a.disciplina === this.filtroDisciplina;
      const matchBusca = !this.busca || 
        (a.titulo && a.titulo.toLowerCase().includes(this.busca)) || 
        (a.disciplina && a.disciplina.toLowerCase().includes(this.busca)) || 
        (a.professor && a.professor.toLowerCase().includes(this.busca)) ||
        (a.descricao && a.descricao.toLowerCase().includes(this.busca));
      return matchArea && matchDisc && matchBusca;
    });

    const totalAssistidas = aulas.filter(a => assistidos.includes(a.id)).length;
    const pctAssistidas = aulas.length ? Math.round((totalAssistidas / aulas.length) * 100) : 0;

    let html = `
      <div class="space-y-8 animate-fadeIn">
        <!-- Banner Principal -->
        <div class="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden">
          <div class="relative z-10 max-w-3xl space-y-3">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-200 text-xs font-bold border border-emerald-500/30">
              <span>🎥 Sala de Aulas Virtual</span>
              <span>•</span>
              <span>Pré-Vestibular Social ILÊ ÈKÓ</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-black tracking-tight text-white">Videoaulas Gravadas & Materiais</h1>
            <p class="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              Assista às videoaulas gravadas por professores do ILÊ ÈKÓ — disponíveis por link ou upload direto de arquivos de vídeo — com resolução de questões e apoio aos vestibulandos.
            </p>

            ${aulas.length > 0 ? `
              <!-- Barra de Progresso do Aluno -->
              <div class="pt-3 max-w-md">
                <div class="flex justify-between text-xs text-emerald-300 font-bold mb-1.5">
                  <span>Seu Progresso: ${totalAssistidas} de ${aulas.length} aulas assistidas</span>
                  <span>${pctAssistidas}%</span>
                </div>
                <div class="w-full bg-emerald-950/60 rounded-full h-2.5 overflow-hidden border border-emerald-700/50">
                  <div class="bg-gradient-to-r from-emerald-400 to-teal-300 h-full rounded-full transition-all duration-500" style="width: ${pctAssistidas}%"></div>
                </div>
              </div>
            ` : ''}

            ${isAdmin ? `
              <div class="pt-3 flex flex-wrap gap-2">
                <a href="#admin" class="btn bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 shadow">
                  <span>➕</span> Publicar Aula (Link ou Arquivo) no Admin
                </a>
              </div>
            ` : ''}
          </div>
        </div>

        ${aulas.length > 0 ? `
          <!-- Filtros de Área, Disciplina e Campo de Busca -->
          <div class="bg-white p-4 sm:p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <!-- Filtro por Área -->
              <div class="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-1 md:pb-0">
                <span class="text-xs font-bold text-gray-400 mr-1 hidden sm:inline">Área:</span>
                ${areas.map(ar => `
                  <button onclick="VideoAulasModule.setArea('${ar}')" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${this.filtroArea === ar ? 'bg-emerald-800 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                    ${ar}
                  </button>
                `).join('')}
              </div>

              <!-- Busca de Aula -->
              <div class="relative w-full md:w-72">
                <input type="text" placeholder="Buscar aula, matéria ou professor..."
                  value="${this.busca}"
                  oninput="VideoAulasModule.setBusca(this.value)"
                  class="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-600 outline-none" />
                <svg class="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </div>
            </div>

            <!-- Filtro Específico por Disciplina -->
            <div class="pt-2 border-t border-gray-100 flex flex-wrap items-center gap-2 text-xs">
              <span class="font-bold text-gray-600">Filtrar por Disciplina:</span>
              <select onchange="VideoAulasModule.setDisciplina(this.value)" class="p-1.5 px-3 bg-gray-50 border border-gray-300 rounded-xl font-medium text-xs text-gray-800 focus:ring-2 focus:ring-emerald-600 outline-none">
                ${todasDisciplinas.map(d => `
                  <option value="${d}" ${this.filtroDisciplina === d ? 'selected' : ''}>${d}</option>
                `).join('')}
              </select>

              ${this.filtroDisciplina !== 'Todas' ? `
                <button onclick="VideoAulasModule.setDisciplina('Todas')" class="text-xs text-red-600 font-bold hover:underline ml-2">
                  Limpar disciplina (✕)
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Grade de Videoaulas -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filtradas.map(aula => {
              const yId = this.getYoutubeId(aula.youtubeUrl || aula.videoLink);
              const isArquivo = aula.tipoEnvio === 'arquivo' || (!yId && (aula.videoArquivoUrl || aula.arquivoUrl));
              const assistida = assistidos.includes(aula.id);
              const temMaterial = !!(aula.materialUrl || (aula.arquivoUrl && !isArquivo));

              return `
                <div class="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow group">
                  
                  <!-- Thumbnail do Vídeo (YouTube ou Poster de Arquivo) -->
                  <div class="relative aspect-video bg-gray-900 cursor-pointer overflow-hidden" onclick="VideoAulasModule.abrirPlayerModal('${aula.id}')">
                    ${yId ? `
                      <img src="https://img.youtube.com/vi/${yId}/hqdefault.jpg" alt="${aula.titulo}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90" />
                    ` : `
                      <div class="w-full h-full bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-950 flex flex-col items-center justify-center p-4">
                        <div class="w-12 h-12 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <svg class="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        </div>
                        <span class="mt-2 text-[10px] font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                          ${isArquivo ? '🎬 Arquivo de Vídeo MP4' : '🎥 Videoaula'}
                        </span>
                      </div>
                    `}

                    <div class="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                      <div class="w-12 h-12 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <svg class="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      </div>
                    </div>

                    <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-[10px] font-bold">
                      ${aula.duracao || 'Aula'}
                    </span>

                    ${assistida ? `
                      <span class="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold shadow flex items-center gap-1">
                        ✓ Assistida
                      </span>
                    ` : ''}

                    ${temMaterial ? `
                      <span class="absolute top-2 right-2 px-2 py-0.5 rounded-lg bg-amber-500 text-amber-950 text-[10px] font-bold shadow flex items-center gap-1">
                        📎 Material PDF
                      </span>
                    ` : ''}
                  </div>

                  <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between text-[11px] text-gray-500">
                        <span class="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">${aula.disciplina || aula.area}</span>
                        <span class="text-gray-400">${isArquivo ? 'Arquivo MP4' : 'Link Web'}</span>
                      </div>
                      <h3 class="font-bold text-sm text-gray-900 line-clamp-2 hover:text-emerald-800 cursor-pointer" onclick="VideoAulasModule.abrirPlayerModal('${aula.id}')">
                        ${aula.titulo}
                      </h3>
                      <p class="text-xs text-gray-600 line-clamp-2">${aula.descricao || ''}</p>
                    </div>

                    <div class="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                      <span class="text-gray-500 font-medium truncate max-w-[140px]">👨‍🏫 ${aula.professor}</span>
                      <button onclick="VideoAulasModule.abrirPlayerModal('${aula.id}')" class="text-emerald-800 font-bold hover:underline flex items-center gap-1">
                        Assistir Aula →
                      </button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <!-- Estado Inicial Vazio -->
          <div class="p-10 sm:p-14 text-center bg-white rounded-3xl border border-gray-200 shadow-sm space-y-4 max-w-2xl mx-auto animate-fadeIn">
            <div class="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-800 flex items-center justify-center text-4xl mx-auto shadow-inner border border-emerald-100">
              🎬
            </div>
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
              <span>⏳ Em Fase de Gravação Pedagógica</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-black text-gray-900">Salas de Videoaulas em Produção</h3>
            <p class="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-lg mx-auto">
              As videoaulas estão sendo gravadas e preparadas pelos professores voluntários do Pré-Vestibular Social ILÊ ÈKÓ. Conforme forem finalizadas e revisadas, as aulas reais e seus materiais didáticos em PDF serão disponibilizados diretamente nesta sala.
            </p>
            ${isAdmin ? `
              <div class="pt-3">
                <a href="#admin" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-6 py-3 rounded-xl shadow inline-flex items-center gap-2 transition-transform hover:scale-105">
                  <span>➕</span> Cadastrar Primeira Videoaula Real no Painel Admin
                </a>
              </div>
            ` : `
              <div class="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200/60 max-w-md mx-auto text-xs text-emerald-900 leading-relaxed">
                📢 <strong>Aviso aos estudantes:</strong> Enquanto as aulas são preparadas, aproveite para praticar no <strong>Simulado com Questões Inéditas</strong> e ler os artigos do <strong>Jornal Irúgbìn</strong>!
              </div>
            `}
          </div>
        `}
      </div>
    `;

    container.innerHTML = html;
  }
};


// -------------------------------------------------------------
// 2. MÓDULO DO JORNAL IRÚGBÌN (LEITOR JORNAL-REVISTA & VISUALIZADOR PDF)
// -------------------------------------------------------------
const JornalModule = {
  STORAGE_KEY: 'ile_eko_jornal_edicoes',
  CONTRIBUICOES_KEY: 'ile_eko_jornal_contribuicoes',
  EMAIL_EDITORIAL: 'preeko.iear@id.uff.br',
  formContribuicaoAberto: false,
  contribuicaoEnviada: false,
  ultimaContribuicao: null,
  _anexoContribuicao: null,
  edicaoAtivaId: null,

  // Estados do Leitor Jornal-Revista
  modoLeitura: 'revista', // 'revista' (páginas folheáveis), 'jornal' (panorâmico contínuo), 'pdf' (leitor PDF Canvas integrado)
  paginaAtual: 1,
  temaPapel: 'jornal', // 'jornal' (sépia tradicional), 'branco', 'escuro'
  zoomFonte: 0, // -1, 0, 1, 2
  isFullscreen: false,

  // Estados do Visualizador PDF.js Canvas
  pdfDoc: null,
  pdfDocId: null,
  pdfZoom: 1.0,
  pdfViewMode: 'continuous', // 'continuous' (rolo contínuo) ou 'single' (página por página)
  pdfCurrentPage: 1,
  pdfTotalPages: 1,
  _pdfRenderId: 0,
  _pdfRenderQueue: null,

  // PDF Inaugural Oficial em base64 válido
  SAMPLE_PDF_BASE64: 'JVBERi0xLjQKMSAwIG9iaiA8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4gZW5kb2JqCjIgMCBvYmogPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4gZW5kb2JqCjMgMCBvYmogPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCA2MTIgNzkyXSAvUmVzb3VyY2VzIDw8IC9Gb250IDw8IC9GMSA0IDAgUiA+PiA+PiAvQ29udGVudHMgNSAwIFIgPj4gZW5kb2JqCjQgMCBvYmogPDwgL1R5cGUgL0ZvbnQgL1N1YnR5cGUgL1R5cGUxIC9CYXNlRm9udCAvSGVsdmV0aWNhID4+IGVuZG9iago1IDAgb2JqIDw8IC9MZW5ndGggNTUgPj4gc3RyZWFtCkJUCi9GMSAyNCBUZgo1MCA3MDAgVGQKKEpvcm5hbCBJcnVnYmluIC0gUHJlLVZlc3RpYnVsYXIgSUxFIEVLTykgVGoKRVQKZW5kc3RyZWFtIGVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTAgMDAwMDAgbiAKMDAwMDAwMDA2MCAwMDAwMCBuIAowMDAwMDAwMTE3IDAwMDAwIG4gCjAwMDAwMDAyNDIgMDAwMDAgbiAKMDAwMDAwMDMxOSAwMDAwMCBuIAp0cmFpbGVyIDw8IC9Sb290IDEgMCBSIC9TaXplIDYgPj4Kc3RhcnR4cmVmCjQyNAolJUVPRg==',

  // Edições Oficiais do Jornal Irúgbìn (Exposição Comunitária Aberta)
  defaultEdicoes: [
    {
      id: 'edicao-outubro-2026',
      numero: 'Edição Especial — Outubro de 2026',
      data: 'Outubro de 2026',
      titulo: 'Jornal Ilê Èkó: Educar para Ouvir Todas as Vozes',
      manchete: 'Edição impressa e digital oficial do Pré-Vestibular Social ILÊ ÈKÓ — Produção discente, territorialidade e emancipação popular.',
      editorial: 'O Jornal Ilê Èkó nasce da convicção de que a educação popular não é um processo de transmissão passiva, mas um território vivo de diálogo, escuta atenta e emancipação social.',
      pdfUrl: 'assets/jornal_ile_eko_outubro_2026.pdf',
      pdfNome: 'Jornal Ilê Èkó (Edição Outubro)_20261029_212225_0000.pdf',
      capaUrl: '',
      artigos: [
        {
          id: 'art-out-1',
          titulo: 'Educar para Ouvir Todas as Vozes: Práticas Pedagógicas e Decoloniais',
          autor: 'Ronyuri da Silva Barbosa & Coletivo Ilê Èkó',
          categoria: 'Educação Popular & Direitos',
          tempoLeitura: '5 min',
          citacao: 'A educação popular emancipatória se constrói na escuta ativa das vozes historicamente silenciadas da periferia e dos movimentos sociais.',
          conteudo: 'A proposta pedagógica do Pré-Vestibular Social ILÊ ÈKÓ se consolida como um espaço contra-hegemônico de formação cidadã e acadêmica. Não nos limitamos a preparar o estudante para responder a 180 questões do ENEM ou escrever uma redação nos moldes da banca examinadora; formamos sujeitos conscientes de sua história e de seu papel na sociedade.\n\nNesta edição especial de outubro, celebramos os projetos de letramento racial, oficinas de escrita, resolução colaborativa de problemas e encontros de orientação vocacional. Educar para ouvir todas as vozes significa transformar a sala de aula em uma ágora popular onde cada estudante tem vez, voz e futuro.'
        },
        {
          id: 'art-out-2',
          titulo: 'O Jornal: Quem Somos e o Projeto de Futuro',
          autor: 'Coletivo Editorial ILÊ ÈKÓ (IEAR / UFF)',
          categoria: 'Comunidade & Memória',
          tempoLeitura: '4 min',
          citacao: 'Registrar nossa caminhada é um ato de resistência e preservação da nossa história coletiva.',
          conteudo: 'O informativo impresso e digital do ILÊ ÈKÓ é fruto do trabalho coletivo de educadores populares, voluntários e discentes. Ele nasce para circular nos territórios, nas escolas públicas, nos encontros comunitários e nos meios digitais.\n\nAlém de fornecer informações práticas sobre o calendário do SISU, PROUNI, FIES e isenções de taxa, este jornal dá visibilidade às produções poéticas, científicas e políticas dos nossos vestibulandos. Agradecemos calorosamente a todos os apoiadores e parceiros que tornam este sonho possível e fortalecem nossa chave Pix (preeko.iear@id.uff.br).'
        },
        {
          id: 'art-out-3',
          titulo: 'Metodologia e Resultados: O Impacto Social das Aprovadas e Aprovados',
          autor: 'Coordenação de Pesquisa e Avaliação Pedagógica',
          categoria: 'Resultados & Impacto',
          tempoLeitura: '4 min',
          citacao: 'Mais do que estatísticas de aprovação, cada jovem na universidade pública representa uma família inteira que ascende e transforma sua realidade.',
          conteudo: 'Os dados do último ciclo de vestibulares confirmam a potência da metodologia do ILÊ ÈKÓ. O acompanhamento individualizado de redações, a realização periódica de simulados no modelo TRI e as mentorias vocacionais resultaram em dezenas de aprovações em cursos como Medicina, Direito, Enfermagem, Engenharia e Pedagogia em instituições como UFF, UFRJ, UERJ e UNIRIO.\n\nSeguimos firmes no compromisso de que a universidade pública brasileira deve ter a cor e a cara do povo trabalhador.'
        }
      ]
    },
    {
      id: 'edicao-inaugural-01',
      numero: 'Edição #01 — Inaugural',
      data: 'Novembro de 2026',
      titulo: 'Juventude Negra e Periférica Conquista as Universidades Públicas',
      manchete: 'Mais de 120 estudantes do Pré-Vestibular Social ILÊ ÈKÓ conquistam vagas em universidades federais e estaduais pelo ENEM e SISU.',
      editorial: 'O Jornal Irúgbìn nasce sob o signo da semente. Em iorubá, Irúgbìn nos ensina que a educação popular é o plantio coletivo da liberdade e da emancipação. Quando um filho de trabalhador ingressa na universidade pública, toda a comunidade avança.',
      pdfUrl: 'data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iaiA8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4gZW5kb2JqCjIgMCBvYmogPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4gZW5kb2JqCjMgMCBvYmogPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCA2MTIgNzkyXSAvUmVzb3VyY2VzIDw8IC9Gb250IDw8IC9GMSA0IDAgUiA+PiA+PiAvQ29udGVudHMgNSAwIFIgPj4gZW5kb2JqCjQgMCBvYmogPDwgL1R5cGUgL0ZvbnQgL1N1YnR5cGUgL1R5cGUxIC9CYXNlRm9udCAvSGVsdmV0aWNhID4+IGVuZG9iago1IDAgb2JqIDw8IC9MZW5ndGggNTUgPj4gc3RyZWFtCkJUCi9GMSAyNCBUZgo1MCA3MDAgVGQKKEpvcm5hbCBJcnVnYmluIC0gUHJlLVZlc3RpYnVsYXIgSUxFIEVLTykgVGoKRVQKZW5kc3RyZWFtIGVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTAgMDAwMDAgbiAKMDAwMDAwMDA2MCAwMDAwMCBuIAowMDAwMDAwMTE3IDAwMDAwIG4gCjAwMDAwMDAyNDIgMDAwMDAgbiAKMDAwMDAwMDMxOSAwMDAwMCBuIAp0cmFpbGVyIDw8IC9Sb290IDEgMCBSIC9TaXplIDYgPj4Kc3RhcnR4cmVmCjQyNAolJUVPRg==',
      pdfNome: 'Jornal_Irugbin_Edicao_01.pdf',
      capaUrl: '',
      artigos: [
        {
          id: 'art-1',
          titulo: 'Permanência Universitária: O Desafio de Estar e Ficar na Academia',
          autor: 'Coordenação Pedagógica ILÊ ÈKÓ',
          categoria: 'Políticas de Acesso & Direitos',
          tempoLeitura: '4 min',
          citacao: 'Entrar na universidade pública é o primeiro passo da luta popular; garantir a permanência digna com moradia, alimentação e bolsas é o direito de não recuar.',
          conteudo: 'A história do acesso ao ensino superior no Brasil foi marcada por séculos de exclusão. A criação da Lei de Cotas (Lei nº 12.711/2012) e sua recente atualização (Lei nº 14.723/2023) democratizaram a entrada de jovens negros, indígenas, quilombolas e de baixa renda nas federais. Contudo, a batalha não se encerra na lista de chamada regular do SISU.\n\nO Programa Nacional de Assistência Estudantil (PNAES) e os auxílios de moradia, transporte e alimentação são o oxigênio que permite ao estudante periférico concluir a sua graduação. Estudar na universidade pública exige dedicação integral, mas a fome e a falta de passagem não podem ser barreiras para o futuro. No ILÊ ÈKÓ, além de preparar para as provas de Linguagens, Matemática, Humanas e Natureza, preparamos o estudante para exercer a cidadania e reivindicar todos os seus direitos de permanência.'
        },
        {
          id: 'art-2',
          titulo: 'A Escrita da Liberdade: Desvendando a Redação Nota 1000',
          autor: 'Prof. Marcos Vinicius (Linguagens & Redação)',
          categoria: 'Redação ENEM',
          tempoLeitura: '3 min',
          citacao: 'O repertório sociocultural legítimo e produtivo nasce da nossa história, da literatura afro-brasileira e do nosso território.',
          conteudo: 'A redação dissertativo-argumentativa do ENEM não é um bicho de sete cabeças; é um exercício de pensamento crítico e proposição cidadã. A Competência 2 exige que o estudante mobilize conhecimentos das diversas áreas do saber para desenvolver o tema. Mas de onde vêm esses conhecimentos?\n\nMuitos manuais ensinam a citar filósofos europeus distantes da nossa realidade. No ILÊ ÈKÓ, demonstramos que citar Carolina Maria de Jesus, Milton Santos, Lélia Gonzalez, Conceição Evaristo e Abdias do Nascimento confere um repertório sociocultural legítimo, produtivo e profundamente consistente. Dominar a estrutura do texto dissertativo é também dominar a palavra como instrumento de emancipação coletiva.'
        },
        {
          id: 'art-3',
          titulo: 'Território e Memória: A Educação Popular como Patrimônio Vivo',
          autor: 'Coletivo de Educadores Populares ILÊ ÈKÓ',
          categoria: 'Ancestralidade & Comunidade',
          tempoLeitura: '4 min',
          citacao: 'Nossas salas de aula são quilombos contemporâneos onde o saber acadêmico dialoga com a sabedoria ancestral de nossas mães e avós.',
          conteudo: 'A educação popular não é apenas uma metodologia de ensino para vestibulares; ela é um projeto societário. Quando ocupamos os espaços comunitários com aulas de Física, Biologia, Química, História e Sociologia, estamos reescrevendo o destino dos nossos bairros e favelas.\n\nCada aprovado em Medicina, Engenharia, Direito, Pedagogia ou Enfermagem torna-se um farol para as próximas gerações. O Jornal Irúgbìn é o registro impresso e digital dessa caminhada. Convidamos toda a comunidade discente a enviar seus textos, poemas e reflexões para as próximas edições.'
        }
      ]
    }
  ],

  getEdicoes() {
    try {
      const salvas = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || 'null');
      if (Array.isArray(salvas) && salvas.length > 0) {
        let lista = [...salvas];
        this.defaultEdicoes.forEach(def => {
          const idx = lista.findIndex(e => e.id === def.id || (def.id === 'edicao-outubro-2026' && e.pdfNome && (e.pdfNome.includes('20261029') || e.pdfNome.includes('Outubro'))));
          if (idx === -1) {
            lista.push(def);
          } else {
            // Se a edição salva estiver com artigos incompletos ou vazios, atualiza com o default canônico
            if (!lista[idx].artigos || lista[idx].artigos.length < def.artigos.length) {
              lista[idx].artigos = def.artigos;
            }
            if (def.titulo) lista[idx].titulo = def.titulo;
            if (def.manchete) lista[idx].manchete = def.manchete;
            if (def.editorial) lista[idx].editorial = def.editorial;
            if (!lista[idx].pdfNome) lista[idx].pdfNome = def.pdfNome;
            if (!lista[idx].pdfUrl && def.pdfUrl) lista[idx].pdfUrl = def.pdfUrl;
          }
        });
        return lista;
      }
    } catch (e) {}
    return this.defaultEdicoes;
  },

  salvarEdicoes(lista) {
    try {
      const listaLeve = lista.map(ed => {
        const copia = Object.assign({}, ed);
        delete copia._pdfBlob;
        delete copia._pdfBlobUrl;
        delete copia._pdfCarregado;
        if (copia.pdfUrl && (copia.pdfUrl.startsWith('data:') || copia.pdfUrl.startsWith('blob:')) && copia.pdfUrl.length > 500000) {
          copia.pdfUrl = '';
          copia.temPdfArmazenado = true;
        }
        if (copia.capaUrl && copia.capaUrl.length > 500000) {
          copia.capaUrl = '';
        }
        return copia;
      });
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(listaLeve));
    } catch (e) {
      console.warn('Aviso ao salvar edições no localStorage:', e);
    }
    this.syncSupabase(lista);
  },

  dataUriToBlob(dataURI) {
    if (!dataURI || typeof dataURI !== 'string') return null;
    try {
      const parts = dataURI.split(',');
      if (parts.length < 2) return null;
      const mimeMatch = parts[0].match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
      const binary = atob(parts[1]);
      const len = binary.length;
      const buffer = new ArrayBuffer(len);
      const view = new Uint8Array(buffer);
      for (let i = 0; i < len; i++) {
        view[i] = binary.charCodeAt(i);
      }
      return new Blob([buffer], { type: mime });
    } catch (e) {
      console.warn('Erro ao converter dataURI para Blob:', e);
      return null;
    }
  },

  async getPdfDataArray(edicao) {
    if (!edicao) return null;

    // 0. Caso seja a edição de Outubro ou o arquivo oficial do Ilê Èkó e temos o base64 em memória
    const isOutubroEd = (edicao.id === 'edicao-outubro-2026') || 
      (edicao.pdfNome && (edicao.pdfNome.includes('20261029') || edicao.pdfNome.includes('Outubro')));
    if (isOutubroEd && window.ILE_EKO_OUTUBRO_PDF_BASE64) {
      try {
        const binary = atob(window.ILE_EKO_OUTUBRO_PDF_BASE64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return bytes;
      } catch (e) {
        console.warn('Erro ao decodificar ILE_EKO_OUTUBRO_PDF_BASE64:', e);
      }
    }

    // 1. Blob em cache de memória
    if (edicao._pdfBlob instanceof Blob) {
      try {
        const buffer = await edicao._pdfBlob.arrayBuffer();
        return new Uint8Array(buffer);
      } catch (e) {}
    }

    // 2. data: URI no próprio objeto
    if (edicao.pdfUrl && edicao.pdfUrl.startsWith('data:')) {
      try {
        const parts = edicao.pdfUrl.split(',');
        const binary = atob(parts[1] || parts[0]);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return bytes;
      } catch (e) {}
    }

    // 3. Busca no IndexedDB (JornalStorage)
    if (window.JornalStorage) {
      try {
        const stored = await JornalStorage.obterPdf(edicao.id);
        if (stored && stored.data) {
          if (stored.data instanceof Blob) {
            edicao._pdfBlob = stored.data;
            const buffer = await stored.data.arrayBuffer();
            return new Uint8Array(buffer);
          } else if (typeof stored.data === 'string' && stored.data.startsWith('data:')) {
            const parts = stored.data.split(',');
            const binary = atob(parts[1] || parts[0]);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            return bytes;
          }
        }
      } catch (e) {}
    }

    // 4. Fetch para URLs relativas ou externas
    if (edicao.pdfUrl && !edicao.pdfUrl.startsWith('data:') && !edicao.pdfUrl.startsWith('blob:')) {
      try {
        const resp = await fetch(edicao.pdfUrl);
        const buffer = await resp.arrayBuffer();
        return new Uint8Array(buffer);
      } catch (e) {}
    }

    // 5. Fallback para sample base64 caso seja a inaugural
    if (edicao.id === 'edicao-inaugural-01' && this.SAMPLE_PDF_BASE64) {
      try {
        const binary = atob(this.SAMPLE_PDF_BASE64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return bytes;
      } catch (e) {}
    }

    return null;
  },

  async carregarPdfJsLib() {
    if (window.pdfjsLib) {
      if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      }
      return true;
    }
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.onload = () => {
        if (window.pdfjsLib) {
          pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve(true);
        } else {
          resolve(false);
        }
      };
      script.onerror = () => {
        const alt = document.createElement('script');
        alt.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
        alt.onload = () => {
          if (window.pdfjsLib) {
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
            resolve(true);
          } else {
            resolve(false);
          }
        };
        alt.onerror = () => resolve(false);
        document.head.appendChild(alt);
      };
      document.head.appendChild(script);
    });
  },

  async carregarPdfArmazenado(edicao) {
    if (!edicao) return;

    // Suporte prioritário para a edição oficial de Outubro
    const isOutubro = (edicao.id === 'edicao-outubro-2026') || 
      (edicao.pdfNome && (edicao.pdfNome.includes('20261029') || edicao.pdfNome.includes('Outubro')));
    if (isOutubro && window.ILE_EKO_OUTUBRO_PDF_BASE64 && (!edicao._pdfBlob || edicao._pdfBlob.size < 10000)) {
      try {
        const binary = atob(window.ILE_EKO_OUTUBRO_PDF_BASE64);
        const len = binary.length;
        const buffer = new ArrayBuffer(len);
        const view = new Uint8Array(buffer);
        for (let i = 0; i < len; i++) view[i] = binary.charCodeAt(i);
        const blob = new Blob([buffer], { type: 'application/pdf' });
        edicao._pdfBlob = blob;
        edicao._pdfBlobUrl = URL.createObjectURL(blob);
        edicao.pdfUrl = edicao._pdfBlobUrl;
        edicao._pdfCarregado = true;
        if (window.JornalStorage) {
          JornalStorage.salvarPdf(edicao.id, blob, edicao.pdfNome || 'Jornal_Ile_Eko_Outubro_2026.pdf');
        }
      } catch (e) {}
    }

    if (edicao._pdfCarregado && (edicao._pdfBlob || edicao._pdfBlobUrl)) return;

    if (edicao.pdfUrl && edicao.pdfUrl.startsWith('data:')) {
      try {
        const blob = this.dataUriToBlob(edicao.pdfUrl);
        if (blob) {
          edicao._pdfBlob = blob;
          edicao._pdfBlobUrl = URL.createObjectURL(blob);
          edicao._pdfCarregado = true;
        }
      } catch (e) {}
    }

    if (window.JornalStorage && (!edicao.pdfUrl || edicao.temPdfArmazenado)) {
      try {
        const stored = await JornalStorage.obterPdf(edicao.id);
        if (stored && stored.data) {
          edicao._pdfCarregado = true;
          if (typeof Blob !== 'undefined' && stored.data instanceof Blob) {
            edicao._pdfBlob = stored.data;
            edicao._pdfBlobUrl = URL.createObjectURL(stored.data);
            edicao.pdfUrl = edicao._pdfBlobUrl;
          } else if (typeof stored.data === 'string') {
            if (stored.data.startsWith('data:')) {
              const blob = this.dataUriToBlob(stored.data);
              if (blob) {
                edicao._pdfBlob = blob;
                edicao._pdfBlobUrl = URL.createObjectURL(blob);
                edicao.pdfUrl = edicao._pdfBlobUrl;
              }
            } else {
              edicao.pdfUrl = stored.data;
            }
          }
          if (stored.nome && !edicao.pdfNome) {
            edicao.pdfNome = stored.nome;
          }
          if (this.modoLeitura === 'pdf') {
            this.renderPdfComPdfJs(edicao);
          }
        }
      } catch (e) {}
    }
  },

  async renderPdfComPdfJs(edicao) {
    const container = document.getElementById('jornal-pdf-canvas-container');
    if (!container) return;

    const currentRenderId = ++this._pdfRenderId;

    if (!window.pdfjsLib) {
      await this.carregarPdfJsLib();
    }
    if (this._pdfRenderId !== currentRenderId) return;
    if (!window.pdfjsLib) {
      this.renderPdfFallbackNativo(edicao, container);
      return;
    }

    try {
      const dataArray = await this.getPdfDataArray(edicao);
      if (this._pdfRenderId !== currentRenderId) return;

      if (!dataArray || dataArray.length === 0) {
        container.innerHTML = `
          <div class="p-10 text-center text-white space-y-4 max-w-md mx-auto">
            <span class="text-4xl block">📄</span>
            <h4 class="font-bold text-base">Arquivo PDF da Edição em Processamento</h4>
            <p class="text-xs text-gray-300 leading-relaxed">
              O arquivo original desta edição ainda não foi submetido ou está sendo sincronizado. Você pode folhear os artigos diagramados em estilo revista digital.
            </p>
            <div class="pt-2">
              <button onclick="JornalModule.setModoLeitura('revista')" class="btn bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow">
                Abrir no Modo Revista 📖
              </button>
            </div>
          </div>
        `;
        return;
      }

      // Se for primeira carga ou nova edição, carrega documento
      if (!this.pdfDoc || this.pdfDocId !== edicao.id) {
        container.innerHTML = `
          <div class="p-12 text-center text-white space-y-3">
            <div class="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p class="text-sm font-bold">Processando páginas do Jornal (${(dataArray.length / 1024).toFixed(0)} KB)...</p>
            <p class="text-xs text-gray-400">Renderizando em Canvas de alta definição.</p>
          </div>
        `;
        const loadingTask = pdfjsLib.getDocument({ data: dataArray });
        this.pdfDoc = await loadingTask.promise;
        if (this._pdfRenderId !== currentRenderId) return;
        this.pdfDocId = edicao.id;
        this.pdfTotalPages = this.pdfDoc.numPages;
        this.pdfCurrentPage = 1;
      }

      const badge = document.getElementById('pdf-page-count-badge');
      if (badge) badge.textContent = `${this.pdfTotalPages} página(s)`;

      container.innerHTML = '';

      const scale = this.pdfZoom || 1.0;
      const deviceRatio = window.devicePixelRatio || 1;

      if (this.pdfViewMode === 'single') {
        const pageNum = Math.min(this.pdfTotalPages, Math.max(1, this.pdfCurrentPage));
        await this.renderizarPaginaCanvas(this.pdfDoc, pageNum, container, scale, deviceRatio, currentRenderId);
      } else {
        for (let p = 1; p <= this.pdfTotalPages; p++) {
          if (this._pdfRenderId !== currentRenderId) return;
          await this.renderizarPaginaCanvas(this.pdfDoc, p, container, scale, deviceRatio, currentRenderId);
        }
      }
    } catch (err) {
      console.error('Erro na renderização PDF.js:', err);
      if (this._pdfRenderId === currentRenderId) {
        this.renderPdfFallbackNativo(edicao, container);
      }
    }
  },

  async renderizarPaginaCanvas(pdfDoc, pageNum, container, scale, deviceRatio, renderId) {
    try {
      if (renderId && this._pdfRenderId !== renderId) return;
      const page = await pdfDoc.getPage(pageNum);
      if (renderId && this._pdfRenderId !== renderId) return;
      const viewport = page.getViewport({ scale: scale * 1.35 });

      const pageWrapper = document.createElement('div');
      pageWrapper.className = 'pdf-page-wrapper flex flex-col items-center space-y-2 max-w-full';

      const canvas = document.createElement('canvas');
      canvas.id = 'pdf-page-canvas-' + pageNum;
      canvas.className = 'shadow-2xl rounded-xl bg-white max-w-full';
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);

      const ctx = canvas.getContext('2d');
      await page.render({ canvasContext: ctx, viewport: viewport }).promise;
      if (renderId && this._pdfRenderId !== renderId) return;

      const pageBadge = document.createElement('div');
      pageBadge.className = 'text-[11px] font-mono text-gray-400 bg-neutral-900/90 px-3 py-1 rounded-full border border-gray-700';
      pageBadge.textContent = `Página ${pageNum} de ${pdfDoc.numPages}`;

      pageWrapper.appendChild(canvas);
      pageWrapper.appendChild(pageBadge);
      container.appendChild(pageWrapper);
    } catch (e) {
      console.warn('Erro ao renderizar página ' + pageNum, e);
    }
  },

  renderPdfFallbackNativo(edicao, container) {
    let src = edicao._pdfBlobUrl || edicao.pdfUrl || '';
    container.innerHTML = `
      <div class="w-full space-y-3">
        <object data="${src}" type="application/pdf" class="w-full h-[75vh] rounded-xl border border-gray-700 bg-gray-900">
          <embed src="${src}" type="application/pdf" class="w-full h-[75vh] rounded-xl" />
          <div class="p-8 text-center text-white space-y-4">
            <span class="text-4xl block">📄</span>
            <p class="font-bold">O visualizador nativo de PDF do seu navegador não pôde incorporar o arquivo.</p>
            <div class="flex items-center justify-center gap-3">
              <button onclick="JornalModule.abrirPdfEmNovaAba('${edicao.id}')" class="btn bg-white text-gray-900 px-4 py-2 rounded-xl text-xs font-bold">
                Abrir em Nova Aba ↗
              </button>
              <button onclick="JornalModule.baixarPdf('${edicao.id}')" class="btn bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
                Baixar Arquivo PDF 📥
              </button>
            </div>
          </div>
        </object>
      </div>
    `;
  },

  async obterBlobParaDownloadOuAbertura(edicao) {
    if (!edicao) return null;
    if (edicao._pdfBlob instanceof Blob) return edicao._pdfBlob;

    if (edicao.pdfUrl && edicao.pdfUrl.startsWith('data:')) {
      const b = this.dataUriToBlob(edicao.pdfUrl);
      if (b) {
        edicao._pdfBlob = b;
        return b;
      }
    }

    const dataArray = await this.getPdfDataArray(edicao);
    if (dataArray && dataArray.length > 0) {
      const b = new Blob([dataArray], { type: 'application/pdf' });
      edicao._pdfBlob = b;
      return b;
    }
    return null;
  },

  async abrirPdfEmNovaAba(id) {
    const edicoes = this.getEdicoes();
    const edicao = edicoes.find(e => e.id === id) || edicoes[0];
    if (!edicao) return;

    const blob = await this.obterBlobParaDownloadOuAbertura(edicao);
    if (blob) {
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
    } else if (edicao.pdfUrl && !edicao.pdfUrl.startsWith('data:')) {
      window.open(edicao.pdfUrl, '_blank');
    } else {
      alert('Arquivo PDF indisponível para abertura em nova guia.');
    }
  },

  async baixarPdf(id) {
    const edicoes = this.getEdicoes();
    const edicao = edicoes.find(e => e.id === id) || edicoes[0];
    if (!edicao) return;

    const blob = await this.obterBlobParaDownloadOuAbertura(edicao);
    const nome = edicao.pdfNome || (edicao.numero ? edicao.numero.replace(/[^a-zA-Z0-9]/g, '_') + '.pdf' : 'Jornal_Irugbin.pdf');
    const nomeFinal = nome.endsWith('.pdf') ? nome : nome + '.pdf';

    if (blob) {
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = nomeFinal;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(blobUrl);
      }, 3000);
    } else if (edicao.pdfUrl && !edicao.pdfUrl.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = edicao.pdfUrl;
      a.download = nomeFinal;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => document.body.removeChild(a), 3000);
    } else {
      alert('Arquivo PDF indisponível para download.');
    }
  },

  ajustarZoomPdf(delta) {
    this.pdfZoom = Math.max(0.5, Math.min(2.5, +(this.pdfZoom + delta).toFixed(2)));
    const edicao = this.getEdicoes().find(e => e.id === this.edicaoAtivaId) || this.getEdicoes()[0];
    const container = document.getElementById('jornal-pdf-canvas-container');
    if (container && this.pdfDoc) {
      this.renderPdfComPdfJs(edicao);
    }
  },

  resetZoomPdf() {
    this.pdfZoom = 1.0;
    const edicao = this.getEdicoes().find(e => e.id === this.edicaoAtivaId) || this.getEdicoes()[0];
    const container = document.getElementById('jornal-pdf-canvas-container');
    if (container && this.pdfDoc) {
      this.renderPdfComPdfJs(edicao);
    }
  },

  setPdfViewMode(modo) {
    this.pdfViewMode = modo;
    const edicao = this.getEdicoes().find(e => e.id === this.edicaoAtivaId) || this.getEdicoes()[0];
    this.render();
  },

  mudarPaginaPdf(delta) {
    if (!this.pdfTotalPages) return;
    this.pdfCurrentPage = Math.max(1, Math.min(this.pdfTotalPages, this.pdfCurrentPage + delta));
    const edicao = this.getEdicoes().find(e => e.id === this.edicaoAtivaId) || this.getEdicoes()[0];
    this.render();
  },

  selecionarEdicao(id) {
    this.edicaoAtivaId = id;
    this.paginaAtual = 1;
    this.pdfDoc = null;
    this.pdfDocId = null;
    this.pdfCurrentPage = 1;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  setModoLeitura(modo) {
    this.modoLeitura = modo;
    this.render();
  },

  setTemaPapel(tema) {
    this.temaPapel = tema;
    this.render();
  },

  ajustarZoomFonte(delta) {
    this.zoomFonte = Math.max(-1, Math.min(2, this.zoomFonte + delta));
    this.render();
  },

  toggleFullscreen() {
    this.isFullscreen = !this.isFullscreen;
    this.render();
  },

  irParaPagina(num, total) {
    if (num >= 1 && num <= total) {
      this.paginaAtual = num;
      this.render();
    }
  },

  // -------------------------------------------------------------
  // CONTRIBUIÇÃO DE TEXTOS DA COMUNIDADE PARA O JORNAL IRÚGBÌN
  // Envio direcionado para preeko.iear@id.uff.br
  // -------------------------------------------------------------
  abrirFormContribuicao() {
    this.formContribuicaoAberto = true;
    this.contribuicaoEnviada = false;
    this.render();
    setTimeout(() => {
      const el = document.getElementById('secao-contribuicao-jornal');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  },

  fecharFormContribuicao() {
    this.formContribuicaoAberto = false;
    this._anexoContribuicao = null;
    this.render();
  },

  novaContribuicaoAposEnvio() {
    this.formContribuicaoAberto = true;
    this.contribuicaoEnviada = false;
    this._anexoContribuicao = null;
    this.render();
    setTimeout(() => {
      const el = document.getElementById('secao-contribuicao-jornal');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  },

  handleAnexoContribuicao(file) {
    if (!file) {
      this._anexoContribuicao = null;
      this.atualizarPreviewAnexoContribuicao();
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this._anexoContribuicao = {
        nome: file.name,
        tipo: file.type || 'application/octet-stream',
        tamanho: (file.size / 1024).toFixed(1) + ' KB',
        dataUrl: e.target.result
      };
      this.atualizarPreviewAnexoContribuicao();
    };
    reader.readAsDataURL(file);
  },

  removerAnexoContribuicao() {
    this._anexoContribuicao = null;
    this.atualizarPreviewAnexoContribuicao();
  },

  atualizarPreviewAnexoContribuicao() {
    const box = document.getElementById('anexo-contribuicao-preview');
    if (!box) return;
    if (this._anexoContribuicao) {
      box.innerHTML = `
        <div class="inline-flex items-center gap-2 p-2 px-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 font-medium">
          <span>📎</span>
          <span class="font-bold truncate max-w-[200px]">${this._anexoContribuicao.nome}</span>
          <span class="text-gray-500 font-mono text-[11px]">(${this._anexoContribuicao.tamanho})</span>
          <button type="button" onclick="JornalModule.removerAnexoContribuicao()" class="text-red-500 hover:text-red-700 font-bold ml-1" title="Remover anexo">✕</button>
        </div>
      `;
    } else {
      box.innerHTML = '';
    }
  },

  atualizarContadorTextoContribuicao(textarea) {
    const contador = document.getElementById('contador-texto-contribuicao');
    if (!contador || !textarea) return;
    const txt = textarea.value || '';
    const palavras = txt.trim() ? txt.trim().split(/\\s+/).length : 0;
    const chars = txt.length;
    contador.textContent = `${palavras} palavra(s) · ${chars} caractere(s)`;
  },

  getContribuicoes() {
    try {
      return JSON.parse(localStorage.getItem(this.CONTRIBUICOES_KEY) || '[]');
    } catch (e) {
      return [];
    }
  },

  salvarContribuicaoLocal(item) {
    try {
      const lista = this.getContribuicoes();
      lista.unshift(item);
      localStorage.setItem(this.CONTRIBUICOES_KEY, JSON.stringify(lista));
    } catch (e) {}
  },

  async submeterContribuicao(e) {
    if (e && e.preventDefault) e.preventDefault();

    const nome = (document.getElementById('contrib-nome')?.value || '').trim();
    const email = (document.getElementById('contrib-email')?.value || '').trim();
    const telefone = (document.getElementById('contrib-telefone')?.value || '').trim();
    const categoria = (document.getElementById('contrib-categoria')?.value || '').trim();
    const titulo = (document.getElementById('contrib-titulo')?.value || '').trim();
    const conteudo = (document.getElementById('contrib-conteudo')?.value || '').trim();

    if (!nome || !email || !titulo || (!conteudo && !this._anexoContribuicao)) {
      alert('Por favor, preencha seu nome, e-mail, título e o texto da sua contribuição.');
      return;
    }

    const btnSubmit = document.getElementById('btn-submit-contribuicao');
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = `
        <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        <span>Enviando para a equipe editorial...</span>
      `;
    }

    const novaContrib = {
      id: 'contrib-' + Date.now(),
      dataEnvio: new Date().toISOString(),
      dataFormatada: new Date().toLocaleString('pt-BR'),
      nome: nome,
      email: email,
      telefone: telefone,
      categoria: categoria || 'Artigo de Opinião & Pensamento Crítico',
      titulo: titulo,
      conteudo: conteudo,
      destinatario: this.EMAIL_EDITORIAL,
      anexoNome: this._anexoContribuicao ? this._anexoContribuicao.nome : '',
      anexoTamanho: this._anexoContribuicao ? this._anexoContribuicao.tamanho : '',
      status: 'Pendente de Análise Editorial'
    };

    // 1. Salva no localStorage para persistência e visualização no painel admin
    this.salvarContribuicaoLocal(novaContrib);

    // 2. Dispara envio assíncrono para o email preeko.iear@id.uff.br via serviço Web (FormSubmit AJAX)
    try {
      fetch('https://formsubmit.co/ajax/' + this.EMAIL_EDITORIAL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[Jornal Irúgbìn] Nova Contribuição: "${titulo}" (${categoria})`,
          _replyto: email,
          autor_nome: nome,
          autor_email: email,
          autor_telefone: telefone || 'Não informado',
          categoria: categoria,
          titulo_materia: titulo,
          texto_artigo: conteudo,
          anexo_nome: this._anexoContribuicao ? this._anexoContribuicao.nome : 'Sem anexo',
          enviado_em: novaContrib.dataFormatada,
          plataforma: 'ILÊ ÈKÓ — Pré-Vestibular Social'
        })
      }).catch(err => {
        console.warn('Envio em segundo plano FormSubmit:', err);
      });
    } catch (err) {}

    // 3. Atualiza estado para sucesso
    this.contribuicaoEnviada = true;
    this.ultimaContribuicao = novaContrib;
    this.formContribuicaoAberto = false;
    this._anexoContribuicao = null;

    if (window.StudentDashboard && StudentDashboard.showToast) {
      StudentDashboard.showToast('Contribuição enviada com sucesso para a equipe editorial! 🗞️✨');
    }

    this.render();

    setTimeout(() => {
      const el = document.getElementById('secao-contribuicao-jornal');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  },

  copiarTextoUltimaContribuicao() {
    if (!this.ultimaContribuicao) return;
    const c = this.ultimaContribuicao;
    const txt = `Título: ${c.titulo}\nAutor: ${c.nome} (${c.email})\nCategoria: ${c.categoria}\n\n${c.conteudo}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        if (window.StudentDashboard) StudentDashboard.showToast('Texto copiado para a área de transferência! 📋');
      });
    } else {
      alert('Texto copiado com sucesso!');
    }
  },

  baixarTextoUltimaContribuicao() {
    if (!this.ultimaContribuicao) return;
    const c = this.ultimaContribuicao;
    const txt = `JORNAL IRÚGBÌN — CONTRIBUIÇÃO DE TEXTO\nPré-Vestibular Social ILÊ ÈKÓ\nDestinatário: preeko.iear@id.uff.br\nData: ${c.dataFormatada}\n\nTÍTULO: ${c.titulo}\nAUTOR(A): ${c.nome}\nE-MAIL: ${c.email}\nCATEGORIA: ${c.categoria}\n\n========================================\nCONTEÚDO:\n========================================\n\n${c.conteudo}\n`;
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Contribuicao_Jornal_Irugbin_${c.titulo.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => document.body.removeChild(a), 1500);
  },

  getMailtoUltimaContribuicao() {
    if (!this.ultimaContribuicao) return `mailto:${this.EMAIL_EDITORIAL}`;
    const c = this.ultimaContribuicao;
    const assunto = encodeURIComponent(`[Jornal Irúgbìn] Contribuição: ${c.titulo}`);
    const corpo = encodeURIComponent(`Olá, equipe editorial do Jornal Irúgbìn (ILÊ ÈKÓ)!\n\nSegue a minha contribuição para publicação no jornal:\n\nTítulo: ${c.titulo}\nAutor(a): ${c.nome}\nCategoria: ${c.categoria}\nE-mail para retorno: ${c.email}\n\nTexto:\n${c.conteudo}\n\nObrigado!`);
    return `mailto:${this.EMAIL_EDITORIAL}?subject=${assunto}&body=${corpo}`;
  },

  _jaCarregouSupabase: false,

  async carregarRemotoSupabase() {
    const cfg = window.ILE_EKO_CONFIG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseKey) return;
    if (this._jaCarregouSupabase) return;
    this._jaCarregouSupabase = true;
    try {
      const resp = await fetch(cfg.supabaseUrl + '/rest/v1/jornal_edicoes?select=*&order=criado_em.desc', {
        headers: {
          apikey: cfg.supabaseKey,
          Authorization: 'Bearer ' + cfg.supabaseKey
        }
      });
      if (!resp.ok) return;
      const dados = await resp.json();
      if (Array.isArray(dados) && dados.length > 0) {
        const remotas = dados.map(d => ({
          id: d.id,
          numero: d.numero,
          data: d.data,
          titulo: d.titulo,
          manchete: d.manchete || '',
          editorial: d.editorial || '',
          artigos: d.artigos || [],
          pdfUrl: d.pdf_url || '',
          pdfNome: d.pdf_nome || '',
          capaUrl: d.capa_url || '',
          temPdfArmazenado: !!d.pdf_url
        }));
        const locais = this.getEdicoes();
        const ids = new Set(remotas.map(r => r.id));
        const combinadas = [...remotas];
        locais.forEach(l => {
          if (!ids.has(l.id)) combinadas.push(l);
        });
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(combinadas));
        const container = document.getElementById('jornal-container');
        if (container) this.render();
      }
    } catch (e) {
      console.warn('Sincronização remota do Jornal com Supabase:', e);
    }
  },

  async syncSupabase(lista) {
    const cfg = window.ILE_EKO_CONFIG || {};
    if (cfg.supabaseUrl && cfg.supabaseKey) {
      try {
        const token = (window.UserRegistry && UserRegistry._adminToken) || cfg.supabaseKey;
        for (const ed of lista) {
          fetch(cfg.supabaseUrl + '/rest/v1/jornal_edicoes?on_conflict=id', {
            method: 'POST',
            headers: {
              apikey: cfg.supabaseKey,
              Authorization: 'Bearer ' + token,
              'Content-Type': 'application/json',
              Prefer: 'resolution=merge-duplicates,return=minimal'
            },
            body: JSON.stringify({
              id: ed.id,
              numero: ed.numero,
              data: ed.data,
              titulo: ed.titulo,
              manchete: ed.manchete || '',
              editorial: ed.editorial || '',
              artigos: ed.artigos || [],
              pdf_url: (ed.pdfUrl && ed.pdfUrl.length < 500000) ? ed.pdfUrl : '',
              pdf_nome: ed.pdfNome || '',
              capa_url: (ed.capaUrl && ed.capaUrl.length < 500000) ? ed.capaUrl : ''
            })
          }).catch(() => {});
        }
      } catch (e) {}
    }
  },

  getPaginasRevista(edicao) {
    if (!edicao) return [];
    const pags = [];

    // Página 1: Capa Editorial do Jornal-Revista
    pags.push({
      numero: 1,
      tipo: 'capa',
      titulo: edicao.titulo || 'Jornal Irúgbìn',
      manchete: edicao.manchete || '',
      editorial: edicao.editorial || '',
      capaUrl: edicao.capaUrl || '',
      pdfUrl: edicao.pdfUrl || '',
      pdfNome: edicao.pdfNome || '',
      sumario: (edicao.artigos || []).map((art, idx) => ({
        titulo: art.titulo || `Matéria #${idx + 1}`,
        autor: art.autor || 'Coletivo ILÊ ÈKÓ',
        pagina: idx + 2
      }))
    });

    // Páginas subsequentes: cada artigo diagramado
    (edicao.artigos || []).forEach((art, idx) => {
      pags.push({
        numero: idx + 2,
        tipo: 'artigo',
        artigo: art
      });
    });

    // Adiciona página com o documento oficial em PDF integrado (se houver)
    if (edicao.pdfUrl || edicao.temPdfArmazenado || edicao._pdfBlob || (edicao.id === 'edicao-outubro-2026')) {
      const pagPdfNum = pags.length + 1;
      pags.push({
        numero: pagPdfNum,
        tipo: 'pdf-direto',
        pdfUrl: edicao.pdfUrl || '',
        pdfNome: edicao.pdfNome || 'Edicao_Completa_Jornal.pdf'
      });
      // Adiciona ao sumário da capa
      if (pags[0] && pags[0].sumario) {
        pags[0].sumario.push({
          titulo: '📄 ' + (edicao.pdfNome || 'Exemplar Impresso Original (PDF HD)'),
          autor: 'Edição Gráfica Oficial ILÊ ÈKÓ',
          pagina: pagPdfNum
        });
      }
    }

    return pags;
  },

  initKeyboardListeners() {
    if (this._kbInit) return;
    this._kbInit = true;
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('keydown', (e) => {
        const leitor = document.getElementById('leitor-jornal-revista');
        if (!leitor) return;
        if (e.key === 'ArrowRight') {
          const btnProx = document.getElementById('leitor-btn-proxima');
          if (btnProx && !btnProx.disabled) btnProx.click();
        } else if (e.key === 'ArrowLeft') {
          const btnAnt = document.getElementById('leitor-btn-anterior');
          if (btnAnt && !btnAnt.disabled) btnAnt.click();
        }
      });
    }
  },

  render() {
    this.carregarRemotoSupabase();
    this.initKeyboardListeners();
    const container = document.getElementById('jornal-container');
    if (!container) return;

    const edicoes = this.getEdicoes();
    const isAdmin = !!(window.AdminPanel && AdminPanel.isAdmin());

    if (!this.edicaoAtivaId && edicoes.length > 0) {
      this.edicaoAtivaId = edicoes[0].id;
    }

    const edicao = edicoes.find(e => e.id === this.edicaoAtivaId) || edicoes[0];
    if (edicao && (!edicao.pdfUrl || edicao.temPdfArmazenado)) {
      this.carregarPdfArmazenado(edicao);
    }

    const paginas = this.getPaginasRevista(edicao);
    const totalPaginas = paginas.length || 1;
    if (this.paginaAtual > totalPaginas) this.paginaAtual = 1;

    let paginaAtualObj = paginas[this.paginaAtual - 1] || paginas[0] || {
      numero: 1,
      tipo: 'capa',
      titulo: edicao ? edicao.titulo : 'Jornal Irúgbìn',
      manchete: edicao ? edicao.manchete : '',
      editorial: edicao ? edicao.editorial : '',
      sumario: []
    };

    const zoomClasses = {
      '-1': 'text-xs',
      '0': 'text-sm sm:text-base',
      '1': 'text-base sm:text-lg',
      '2': 'text-lg sm:text-xl'
    }[this.zoomFonte] || 'text-sm sm:text-base';

    const temaClass = {
      'jornal': 'tema-papel-jornal',
      'branco': 'tema-papel-branco',
      'escuro': 'tema-papel-escuro'
    }[this.temaPapel] || 'tema-papel-jornal';

    let html = `
      <div id="leitor-jornal-revista" class="space-y-8 animate-fadeIn max-w-5xl mx-auto ${this.isFullscreen ? 'leitor-fullscreen bg-gray-950 text-white' : ''}">
        
        <!-- Cabeçalho Oficial do Jornal Irúgbìn -->
        <div class="text-center border-b-2 border-emerald-950/20 pb-5 pt-1 space-y-3">
          <div class="flex items-center justify-between text-[11px] sm:text-xs font-bold text-emerald-800 uppercase tracking-widest border-y border-emerald-800/20 py-1.5 px-3">
            <span>Informativo Popular e Comunitário</span>
            <span>${edicao ? `${edicao.numero} · ${edicao.data}` : 'ILÊ ÈKÓ'}</span>
            <span>Distribuição Gratuita</span>
          </div>

          <div class="py-2">
            <h1 class="text-3xl sm:text-6xl font-black text-emerald-950 tracking-tight font-serif uppercase">Jornal Irúgbìn</h1>
            <p class="text-xs sm:text-base text-emerald-800 font-semibold italic mt-1">
              "Irúgbìn — A Semente da Educação Popular, Ancestralidade e Emancipação"
            </p>
          </div>

          ${edicoes.length > 1 ? `
            <!-- Seletor de Edições Publicadas -->
            <div class="flex items-center justify-center gap-2 pt-1 flex-wrap">
              <span class="text-xs text-gray-500 font-bold">Outras edições:</span>
              ${edicoes.map(e => `
                <button onclick="JornalModule.selecionarEdicao('${e.id}')" class="px-3 py-1 rounded-full text-xs font-bold transition-all ${e.id === edicao.id ? 'bg-emerald-900 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-emerald-100'}">
                  ${e.numero}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <!-- BANNER DE DESTAQUE: ESCOLHA COMO LER O JORNAL IRÚGBÌN -->
        <div class="bg-gradient-to-r from-emerald-950 via-stone-900 to-amber-950 text-white p-5 sm:p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-5 border border-amber-600/30">
          <div class="space-y-1.5 text-center md:text-left">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 text-[11px] font-black uppercase tracking-wider rounded-full border border-amber-400/30">
              <span>🌱</span> Leitura Aberta para Toda a Comunidade
            </div>
            <h3 class="text-lg sm:text-xl font-bold font-serif">Escolha o Formato de Leitura do Jornal Irúgbìn</h3>
            <p class="text-xs sm:text-sm text-amber-100/80 max-w-xl">
              Leia como <strong>Revista Digital</strong> folheando páginas, veja a edição ampla como <strong>Jornal Panorâmico</strong> ou visualize o <strong>Arquivo PDF Original</strong> em alta definição.
            </p>
          </div>
          <div class="flex items-center gap-2.5 flex-wrap justify-center">
            <button onclick="JornalModule.setModoLeitura('revista')" class="px-4 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md ${this.modoLeitura === 'revista' ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-400/30 font-black scale-105' : 'bg-white/10 hover:bg-white/20 text-white'}">
              <span>📖</span> Ler como Revista
            </button>
            <button onclick="JornalModule.setModoLeitura('jornal')" class="px-4 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md ${this.modoLeitura === 'jornal' ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-400/30 font-black scale-105' : 'bg-white/10 hover:bg-white/20 text-white'}">
              <span>📰</span> Ler como Jornal
            </button>
            ${(edicao && (edicao.pdfUrl || edicao.temPdfArmazenado || edicao._pdfBlob)) ? `
              <button onclick="JornalModule.setModoLeitura('pdf')" class="px-4 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md ${this.modoLeitura === 'pdf' ? 'bg-red-600 text-white ring-4 ring-red-400/30 font-black scale-105' : 'bg-red-900/60 hover:bg-red-800 text-red-100 border border-red-700/60'}">
                <span>📄</span> Arquivo PDF
              </button>
            ` : ''}
          </div>
        </div>

        ${edicao ? `
          <!-- BARRA DE FERRAMENTAS DO LEITOR JORNAL-REVISTA -->
          <div class="bg-white p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
            <!-- Modos de Visualização -->
            <div class="flex items-center gap-1.5 flex-wrap">
              <button onclick="JornalModule.setModoLeitura('revista')" class="px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all ${this.modoLeitura === 'revista' ? 'bg-emerald-900 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                <span>📖</span> Modo Revista (Páginas Folheáveis)
              </button>
              <button onclick="JornalModule.setModoLeitura('jornal')" class="px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all ${this.modoLeitura === 'jornal' ? 'bg-emerald-900 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                <span>📰</span> Modo Jornal (Panorâmico)
              </button>
              ${(edicao.pdfUrl || edicao.temPdfArmazenado || edicao._pdfBlob) ? `
                <button onclick="JornalModule.setModoLeitura('pdf')" class="px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all ${this.modoLeitura === 'pdf' ? 'bg-red-700 text-white shadow-md' : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'}">
                  <span>📄</span> Ler Arquivo PDF Original
                </button>
              ` : ''}
            </div>

            <!-- Controles de Acessibilidade, Zoom, Papel e Tela Cheia -->
            <div class="flex items-center gap-2 flex-wrap">
              <!-- Tamanho da Fonte -->
              <div class="flex items-center bg-gray-100 rounded-xl p-0.5">
                <button onclick="JornalModule.ajustarZoomFonte(-1)" title="Diminuir texto" class="px-2 py-1 font-bold text-gray-700 hover:bg-white rounded-lg">A-</button>
                <span class="px-1.5 text-[11px] font-bold text-gray-500">Zoom</span>
                <button onclick="JornalModule.ajustarZoomFonte(1)" title="Aumentar texto" class="px-2 py-1 font-bold text-gray-700 hover:bg-white rounded-lg">A+</button>
              </div>

              <!-- Tema do Papel -->
              <div class="flex items-center bg-gray-100 rounded-xl p-0.5">
                <button onclick="JornalModule.setTemaPapel('jornal')" title="Papel Jornal Tradicional (Sépia)" class="px-2 py-1 font-bold rounded-lg text-xs ${this.temaPapel === 'jornal' ? 'bg-amber-100 text-amber-900 shadow-sm' : 'text-gray-600'}">📜</button>
                <button onclick="JornalModule.setTemaPapel('branco')" title="Papel Branco" class="px-2 py-1 font-bold rounded-lg text-xs ${this.temaPapel === 'branco' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'}">☀️</button>
                <button onclick="JornalModule.setTemaPapel('escuro')" title="Modo Noturno" class="px-2 py-1 font-bold rounded-lg text-xs ${this.temaPapel === 'escuro' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-600'}">🌙</button>
              </div>

              <!-- Botão Tela Cheia -->
              <button onclick="JornalModule.toggleFullscreen()" class="px-2.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold" title="Alternar Tela Cheia">
                ${this.isFullscreen ? '✕ Sair' : '⛶ Tela Cheia'}
              </button>

              <!-- Botão de Download do PDF -->
              ${(edicao.pdfUrl || edicao.temPdfArmazenado || edicao._pdfBlob) ? `
                <button onclick="JornalModule.baixarPdf('${edicao.id}')" class="px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold flex items-center gap-1 shadow">
                  <span>📥</span> Baixar PDF
                </button>
              ` : ''}
            </div>
          </div>

          <!-- ========================================== -->
          <!-- 1. MODO REVISTA (FOLHEAR PÁGINAS) -->
          <!-- ========================================== -->
          ${this.modoLeitura === 'revista' ? `
            <div class="space-y-4">
              <!-- Barra de Navegação de Páginas -->
              <div class="flex items-center justify-between bg-white px-4 py-2.5 rounded-2xl border border-gray-200 shadow-sm text-xs">
                <div class="flex items-center gap-2">
                  <button id="leitor-btn-anterior" onclick="JornalModule.irParaPagina(${this.paginaAtual - 1}, ${totalPaginas})" class="px-3 py-1.5 rounded-xl font-bold transition-all ${this.paginaAtual > 1 ? 'bg-emerald-900 text-white hover:bg-emerald-800 shadow' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}" ${this.paginaAtual <= 1 ? 'disabled' : ''}>
                    ← Anterior
                  </button>
                  <span class="font-mono font-bold text-gray-700">
                    Página ${this.paginaAtual} de ${totalPaginas}
                  </span>
                  <button id="leitor-btn-proxima" onclick="JornalModule.irParaPagina(${this.paginaAtual + 1}, ${totalPaginas})" class="px-3 py-1.5 rounded-xl font-bold transition-all ${this.paginaAtual < totalPaginas ? 'bg-emerald-900 text-white hover:bg-emerald-800 shadow' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}" ${this.paginaAtual >= totalPaginas ? 'disabled' : ''}>
                    Próxima →
                  </button>
                </div>

                <div class="hidden sm:flex items-center gap-1.5 text-gray-500 text-[11px]">
                  <span>Dica: Use as setas <strong>←</strong> e <strong>→</strong> do teclado para folhear</span>
                </div>
              </div>

              <!-- PÁGINA DA REVISTA DIGITAL COM ESTILO EDITORIAL -->
              <div class="revista-pagina ${temaClass} rounded-3xl p-6 sm:p-12 shadow-2xl border border-black/10 min-h-[70vh] transition-all flex flex-col justify-between">
                
                ${paginaAtualObj.tipo === 'capa' ? `
                  <!-- CAPA EDITORIAL DA REVISTA -->
                  <div class="space-y-6">
                    <div class="flex items-center justify-between border-b-2 border-emerald-900/30 pb-3 text-xs font-bold uppercase tracking-widest text-emerald-900">
                      <span>Edição Oficial</span>
                      <span>${edicao.numero}</span>
                      <span>${edicao.data}</span>
                    </div>

                    ${paginaAtualObj.capaUrl ? `
                      <div class="w-full h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg border border-black/10">
                        <img src="${paginaAtualObj.capaUrl}" alt="Capa da Edição" class="w-full h-full object-cover" />
                      </div>
                    ` : ''}

                    <div class="space-y-3">
                      <span class="px-3 py-1 bg-amber-400 text-amber-950 font-black text-xs uppercase tracking-wider rounded-lg inline-block">Grande Manchete</span>
                      <h2 class="text-2xl sm:text-4xl font-black font-serif leading-tight">${paginaAtualObj.titulo}</h2>
                      ${paginaAtualObj.manchete ? `<p class="font-serif italic text-base sm:text-lg text-gray-700 leading-relaxed border-l-4 border-emerald-800 pl-4 my-3">${paginaAtualObj.manchete}</p>` : ''}
                    </div>

                    ${paginaAtualObj.editorial ? `
                      <div class="p-5 bg-emerald-900/10 rounded-2xl space-y-2 border border-emerald-900/20">
                        <h4 class="font-bold text-xs uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                          <span>✍️</span> Editorial da Coordenação Pedagógica
                        </h4>
                        <p class="font-serif text-xs sm:text-sm leading-relaxed">${paginaAtualObj.editorial}</p>
                      </div>
                    ` : ''}

                    <!-- Sumário da Edição com atalhos de salto de página -->
                    ${paginaAtualObj.sumario && paginaAtualObj.sumario.length > 0 ? `
                      <div class="pt-4 border-t border-gray-300/60 space-y-3">
                        <h4 class="font-bold text-xs uppercase tracking-wider text-gray-600">Nesta Edição (Índice de Matérias):</h4>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          ${paginaAtualObj.sumario.map(item => `
                            <div onclick="JornalModule.irParaPagina(${item.pagina}, ${totalPaginas})" class="p-3 bg-black/5 hover:bg-emerald-900/15 rounded-xl cursor-pointer transition-colors flex items-center justify-between">
                              <span class="font-serif font-bold text-xs sm:text-sm truncate pr-2">${item.titulo}</span>
                              <span class="font-mono text-xs font-bold text-emerald-800 whitespace-nowrap">Pág. ${item.pagina} →</span>
                            </div>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}

                    ${(paginaAtualObj.pdfUrl || edicao.pdfUrl || edicao.temPdfArmazenado || edicao._pdfBlob) ? `
                      <div class="p-4 bg-emerald-900/10 border border-emerald-900/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                        <div class="flex items-center gap-2.5">
                          <span class="text-2xl">📄</span>
                          <div>
                            <strong>Edição Completa em PDF Disponível</strong>
                            <div class="text-gray-600 text-[11px]">${paginaAtualObj.pdfNome || edicao.pdfNome || 'Arquivo original para impressão ou leitura completa'}</div>
                          </div>
                        </div>
                        <div class="flex items-center gap-2">
                          <button onclick="JornalModule.setModoLeitura('pdf')" class="px-3.5 py-1.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold shadow">
                            Visualizar PDF
                          </button>
                          <button onclick="JornalModule.baixarPdf('${edicao.id}')" class="px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold shadow flex items-center gap-1">
                            <span>📥</span> Baixar
                          </button>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                ` : paginaAtualObj.tipo === 'pdf-direto' ? `
                  <!-- PÁGINA DO PDF INTEGRADO COM VISUALIZADOR CANVAS -->
                  <div class="space-y-4">
                    <div class="flex items-center justify-between border-b border-gray-300/60 pb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                      <span>Jornal Irúgbìn · ${edicao.numero}</span>
                      <span>Exemplar Completo em PDF</span>
                    </div>
                    <div class="flex items-center justify-between flex-wrap gap-2">
                      <div class="text-xs font-bold text-gray-800 flex items-center gap-2">
                        <span>📄</span> ${paginaAtualObj.pdfNome || edicao.pdfNome || 'Edição Completa (PDF)'}
                      </div>
                      <div class="flex items-center gap-2">
                        <button onclick="JornalModule.abrirPdfEmNovaAba('${edicao.id}')" class="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs flex items-center gap-1">
                          Abrir em Nova Guia ↗
                        </button>
                        <button onclick="JornalModule.baixarPdf('${edicao.id}')" class="px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow flex items-center gap-1">
                          <span>📥</span> Baixar Arquivo
                        </button>
                      </div>
                    </div>
                    <div id="jornal-pdf-canvas-container" class="w-full min-h-[70vh] max-h-[85vh] overflow-y-auto rounded-2xl bg-neutral-900 p-4 sm:p-6 flex flex-col items-center gap-6 shadow-inner border border-gray-700">
                      <div id="pdf-loading-state" class="p-10 text-center text-white space-y-3">
                        <div class="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <p class="text-sm font-bold">Renderizando documento PDF em alta resolução...</p>
                      </div>
                    </div>
                  </div>
                ` : `
                  <!-- PÁGINA DE ARTIGO DA REVISTA -->
                  <div class="space-y-6">
                    <div class="flex items-center justify-between border-b border-gray-300/60 pb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                      <span>Jornal Irúgbìn · ${edicao.numero}</span>
                      <span>Página ${this.paginaAtual}</span>
                    </div>

                    <div class="space-y-2">
                      <span class="text-xs font-black uppercase tracking-wider text-emerald-800">
                        ${(paginaAtualObj.artigo && paginaAtualObj.artigo.categoria) || 'Artigo & Pensamento Crítico'}
                      </span>
                      <h2 class="text-2xl sm:text-3xl font-black font-serif leading-tight">
                        ${paginaAtualObj.artigo ? paginaAtualObj.artigo.titulo : 'Artigo'}
                      </h2>
                      <div class="flex items-center gap-3 text-xs text-gray-500 font-serif pt-1">
                        <span>Por: <strong>${(paginaAtualObj.artigo && paginaAtualObj.artigo.autor) || 'ILÊ ÈKÓ'}</strong></span>
                        <span>•</span>
                        <span>⏱️ ${(paginaAtualObj.artigo && paginaAtualObj.artigo.tempoLeitura) || '4 min'} de leitura</span>
                      </div>
                    </div>

                    ${paginaAtualObj.artigo && paginaAtualObj.artigo.citacao ? `
                      <blockquote class="my-4 border-l-4 border-amber-500 pl-4 py-2 font-serif italic text-base text-gray-700 bg-amber-50/50 rounded-r-xl">
                        "${paginaAtualObj.artigo.citacao}"
                      </blockquote>
                    ` : ''}

                    <div class="font-serif ${zoomClasses} leading-relaxed text-gray-800 space-y-4 pt-2">
                      <p class="drop-cap whitespace-pre-line">${paginaAtualObj.artigo ? paginaAtualObj.artigo.conteudo : ''}</p>
                    </div>
                  </div>
                `}

                <!-- Rodapé da Página da Revista -->
                <div class="pt-6 mt-8 border-t border-gray-300/60 flex items-center justify-between text-[11px] text-gray-500 font-serif">
                  <span>Pré-Vestibular Social ILÊ ÈKÓ · Educação Popular</span>
                  <span>Página ${this.paginaAtual} de ${totalPaginas}</span>
                </div>
              </div>
            </div>
          ` : ''}

          <!-- ========================================== -->
          <!-- 2. MODO JORNAL PANORÂMICO -->
          <!-- ========================================== -->
          ${this.modoLeitura === 'jornal' ? `
            <div class="space-y-8">
              <!-- Manchete Principal -->
              <div class="bg-gradient-to-br from-emerald-950 to-teal-950 text-white p-6 sm:p-10 rounded-3xl shadow-xl space-y-4">
                <span class="px-3 py-1 bg-amber-400 text-amber-950 font-black text-xs uppercase tracking-wider rounded-lg inline-block">Manchete da Edição</span>
                <h2 class="text-xl sm:text-3xl font-black leading-snug font-serif">${edicao.titulo}</h2>
                ${edicao.manchete ? `<p class="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-serif">${edicao.manchete}</p>` : ''}
              </div>

              <!-- Editorial da Coordenação -->
              ${edicao.editorial ? `
                <div class="p-6 bg-emerald-50/70 border-l-4 border-emerald-800 rounded-r-2xl space-y-2">
                  <h3 class="text-xs font-black uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                    <span>✍️</span> Editorial da Coordenação Pedagógica
                  </h3>
                  <p class="text-xs sm:text-sm text-emerald-950 leading-relaxed font-serif italic">${edicao.editorial}</p>
                </div>
              ` : ''}

              <!-- Banner de PDF da Edição no Modo Jornal -->
              ${(edicao.pdfUrl || edicao.temPdfArmazenado || edicao._pdfBlob) ? `
                <div class="p-5 bg-white rounded-3xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div class="flex items-center gap-3">
                    <span class="text-3xl">📄</span>
                    <div>
                      <h4 class="font-bold text-sm text-gray-900">${edicao.pdfNome || 'Edição Completa em PDF'}</h4>
                      <p class="text-xs text-gray-500">Leia a versão original impressa com diagramação gráfica oficial.</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button onclick="JornalModule.setModoLeitura('pdf')" class="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-xs shadow flex items-center gap-1.5">
                      <span>📄</span> Ver no Leitor PDF
                    </button>
                    <button onclick="JornalModule.baixarPdf('${edicao.id}')" class="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow flex items-center gap-1.5">
                      <span>📥</span> Baixar PDF
                    </button>
                  </div>
                </div>
              ` : ''}

              <!-- Artigos da Edição Diagramados -->
              ${(edicao.artigos && edicao.artigos.length > 0) ? `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  ${edicao.artigos.map((art, idx) => `
                    <article class="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4 flex flex-col justify-between hover:border-emerald-300 transition-colors">
                      <div class="space-y-3">
                        <div class="flex items-center justify-between text-xs text-gray-500 border-b border-gray-100 pb-2">
                          <span class="font-bold text-emerald-800">Matéria #${idx + 1}</span>
                          <span>⏱️ ${art.tempoLeitura || '4 min'} de leitura</span>
                        </div>
                        <h3 class="text-lg sm:text-xl font-bold text-gray-900 leading-snug font-serif">${art.titulo}</h3>
                        <div class="text-xs text-gray-500 font-medium">Por: <strong>${art.autor}</strong></div>
                        <div class="font-serif ${zoomClasses} text-gray-700 leading-relaxed pt-2">
                          <p class="drop-cap">${art.conteudo}</p>
                        </div>
                      </div>
                    </article>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- ========================================== -->
          <!-- 3. MODO PDF / ARQUIVO ORIGINAL INTEGRADO -->
          <!-- ========================================== -->
          ${this.modoLeitura === 'pdf' ? `
            <div class="space-y-4 bg-white p-4 sm:p-6 rounded-3xl border border-gray-200 shadow-sm animate-fadeIn">
              <div class="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-gray-100">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-red-100 text-red-800 flex items-center justify-center text-xl shadow-inner font-bold">
                    📄
                  </div>
                  <div>
                    <h3 class="font-bold text-sm sm:text-base text-gray-900 leading-tight">
                      ${edicao.pdfNome || 'Edição Completa do Jornal Irúgbìn (PDF)'}
                    </h3>
                    <p class="text-[11px] text-gray-500 flex items-center gap-2 mt-0.5">
                      <span id="pdf-page-count-badge" class="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md font-mono font-bold">
                        ${this.pdfTotalPages ? `${this.pdfTotalPages} página(s)` : 'Carregando...'}
                      </span>
                      <span>• Visualizador Canvas com Suporte a Zoom e Download</span>
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <button onclick="JornalModule.setModoLeitura('revista')" class="px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs flex items-center gap-1.5 transition-all">
                    <span>📖</span> Modo Revista
                  </button>
                  <button onclick="JornalModule.abrirPdfEmNovaAba('${edicao.id}')" class="px-3.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs flex items-center gap-1.5 transition-all">
                    <span>↗️</span> Abrir em Nova Guia
                  </button>
                  <button onclick="JornalModule.baixarPdf('${edicao.id}')" class="px-4 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow flex items-center gap-1.5 transition-all">
                    <span>📥</span> Baixar Arquivo
                  </button>
                </div>
              </div>

              <!-- Barra de Ferramentas de Zoom e Modo de Leitura do PDF -->
              <div class="bg-gray-50 p-2.5 rounded-2xl border border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <!-- Modo do PDF: Rolo Contínuo vs Página única -->
                <div class="flex items-center gap-1.5">
                  <button onclick="JornalModule.setPdfViewMode('continuous')" class="px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all ${this.pdfViewMode === 'continuous' ? 'bg-emerald-900 text-white shadow-sm' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'}">
                    <span>📜</span> Rolo Contínuo
                  </button>
                  <button onclick="JornalModule.setPdfViewMode('single')" class="px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all ${this.pdfViewMode === 'single' ? 'bg-emerald-900 text-white shadow-sm' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'}">
                    <span>📖</span> Página por Página
                  </button>
                </div>

                ${this.pdfViewMode === 'single' ? `
                  <div class="flex items-center gap-2">
                    <button onclick="JornalModule.mudarPaginaPdf(-1)" class="px-3 py-1 rounded-xl bg-white border border-gray-200 hover:bg-gray-100 font-bold text-gray-800 shadow-sm disabled:opacity-40" ${this.pdfCurrentPage <= 1 ? 'disabled' : ''}>
                      ← Anterior
                    </button>
                    <span class="font-mono font-bold text-gray-700 px-1">
                      ${this.pdfCurrentPage} / ${this.pdfTotalPages || 1}
                    </span>
                    <button onclick="JornalModule.mudarPaginaPdf(1)" class="px-3 py-1 rounded-xl bg-white border border-gray-200 hover:bg-gray-100 font-bold text-gray-800 shadow-sm disabled:opacity-40" ${this.pdfCurrentPage >= (this.pdfTotalPages || 1) ? 'disabled' : ''}>
                      Próxima →
                    </button>
                  </div>
                ` : ''}

                <!-- Controles de Zoom -->
                <div class="flex items-center gap-1 bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
                  <button onclick="JornalModule.ajustarZoomPdf(-0.2)" title="Diminuir Zoom" class="px-2 py-0.5 font-bold text-gray-700 hover:bg-gray-100 rounded-lg">
                    🔍−
                  </button>
                  <span class="px-1.5 font-mono font-bold text-gray-600 text-[11px]">
                    ${Math.round(this.pdfZoom * 100)}%
                  </span>
                  <button onclick="JornalModule.ajustarZoomPdf(0.2)" title="Aumentar Zoom" class="px-2 py-0.5 font-bold text-gray-700 hover:bg-gray-100 rounded-lg">
                    🔍+
                  </button>
                  <button onclick="JornalModule.resetZoomPdf()" title="Redefinir Zoom" class="px-2 py-0.5 font-bold text-emerald-800 hover:bg-emerald-50 rounded-lg ml-1 border-l border-gray-200">
                    Ajustar
                  </button>
                </div>
              </div>

              <!-- Contêiner Canvas de Alta Resolução -->
              <div id="jornal-pdf-canvas-container" class="w-full min-h-[70vh] max-h-[85vh] overflow-y-auto rounded-2xl bg-neutral-900 p-4 sm:p-6 flex flex-col items-center gap-6 shadow-inner border border-gray-700">
                <div id="pdf-loading-state" class="p-10 text-center text-white space-y-3">
                  <div class="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p class="text-sm font-bold">Renderizando documento PDF em alta resolução...</p>
                  <p class="text-xs text-gray-400">Preparando páginas do jornal para leitura interativa.</p>
                </div>
              </div>
            </div>
          ` : ''}

        ` : `
          <!-- Estado Inicial Vazio -->
          <div class="p-10 sm:p-14 text-center bg-white rounded-3xl border border-gray-200 shadow-sm space-y-4 max-w-2xl mx-auto">
            <div class="w-16 h-16 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-3xl mx-auto shadow-inner">
              🌱
            </div>
            <h3 class="text-xl font-bold text-gray-900">Bem-vindo ao Jornal Irúgbìn</h3>
            <p class="text-xs sm:text-sm text-gray-600 leading-relaxed font-serif">
              O <strong>Jornal Irúgbìn</strong> (em iorubá, <em>A Semente</em>) é o espaço de comunicação, escrita, jornal-revista e pensamento crítico produzido pelo Pré-Vestibular Social ILÊ ÈKÓ.
            </p>
            <p class="text-xs text-gray-500">
              O administrador e os educadores publicarão as edições, arquivos em PDF e artigos através do painel administrativo.
            </p>
            ${isAdmin ? `
              <div class="pt-3">
                <a href="#admin" class="btn bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow inline-flex items-center gap-2">
                  <span>✍️</span> Publicar 1ª Edição / Submeter Arquivo no Painel Admin
                </a>
              </div>
            ` : ''}
          </div>
        `}

        <!-- ============================================================== -->
        <!-- SEÇÃO DE CONTRIBUIÇÃO DE TEXTOS PARA O JORNAL IRÚGBÌN           -->
        <!-- Envio de artigos, redações e poemas para preeko.iear@id.uff.br -->
        <!-- ============================================================== -->
        <div id="secao-contribuicao-jornal" class="scroll-mt-6 transition-all duration-300">
          ${this.contribuicaoEnviada ? `
            <!-- Mensagem de Confirmação & Agradecimento após Envio -->
            <div class="bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-900 text-white rounded-3xl p-6 sm:p-10 border border-emerald-500/40 shadow-xl space-y-5 animate-fadeIn">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-2xl bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 flex items-center justify-center text-2xl shadow-inner">
                  🎉
                </div>
                <div>
                  <div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-black uppercase tracking-wider border border-emerald-400/30">
                    Contribuição Recebida com Sucesso
                  </div>
                  <h3 class="text-xl sm:text-2xl font-bold font-serif text-white">Obrigado pela contribuição!</h3>
                </div>
              </div>

              <div class="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-3">
                <p class="text-sm sm:text-base text-emerald-100 font-serif leading-relaxed">
                  Nossa equipe editorial vai analisar o texto para sua publicação no Jornal Irúgbìn. Caso deseje contribuir com um novo texto ou enviar uma versão mais apropriada, você pode fazer a qualquer momento.
                </p>
                <div class="text-xs text-emerald-200/90 flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono">
                  <span>✉️ Destino: <strong>preeko.iear@id.uff.br</strong></span>
                  <span>•</span>
                  <span>📅 Envio: <strong>${this.ultimaContribuicao?.dataFormatada || 'Hoje'}</strong></span>
                  <span>•</span>
                  <span>🏷️ Categoria: <strong>${this.ultimaContribuicao?.categoria || 'Artigo'}</strong></span>
                  ${this.ultimaContribuicao?.anexoNome ? `<span>• 📎 Anexo: <strong>${this.ultimaContribuicao.anexoNome}</strong></span>` : ''}
                </div>
              </div>

              ${this.ultimaContribuicao ? `
                <div class="p-4 rounded-xl bg-black/20 border border-white/10 space-y-1.5 text-xs text-gray-200 font-serif">
                  <div class="font-bold text-white text-sm font-sans flex items-center justify-between">
                    <span>"${this.ultimaContribuicao.titulo}"</span>
                    <span class="text-[11px] font-normal text-emerald-300 font-mono">Por: ${this.ultimaContribuicao.nome}</span>
                  </div>
                  <p class="italic text-gray-300 line-clamp-3 leading-relaxed whitespace-pre-line">${this.ultimaContribuicao.conteudo}</p>
                </div>
              ` : ''}

              <div class="flex flex-wrap items-center gap-3 pt-2">
                <button onclick="JornalModule.novaContribuicaoAposEnvio()" class="btn bg-amber-500 hover:bg-amber-400 text-amber-950 font-black text-xs px-5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition-transform hover:scale-105">
                  <span>✍️</span> Enviar Outro Texto / Versão Mais Apropriada
                </button>
                <button onclick="JornalModule.copiarTextoUltimaContribuicao()" class="btn bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-white/20 flex items-center gap-1.5">
                  <span>📋</span> Copiar Texto
                </button>
                <button onclick="JornalModule.baixarTextoUltimaContribuicao()" class="btn bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-white/20 flex items-center gap-1.5">
                  <span>📥</span> Baixar Cópia (.txt)
                </button>
                <a href="${this.getMailtoUltimaContribuicao()}" target="_blank" class="btn bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow flex items-center gap-1.5">
                  <span>✉️</span> Abrir no Seu E-mail
                </a>
              </div>
            </div>
          ` : this.formContribuicaoAberto ? `
            <!-- Formulário de Contribuição Aberto na Própria Página -->
            <div class="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/20 shadow-xl space-y-6 animate-fadeIn">
              <div class="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
                <div class="space-y-1.5">
                  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                    <span>🗞️ Redação Comunitária</span>
                    <span>•</span>
                    <span>Jornal Irúgbìn</span>
                  </div>
                  <h3 class="text-xl sm:text-2xl font-bold font-serif text-gray-900">
                    Enviar Contribuição de Texto para o Jornal Irúgbìn
                  </h3>
                  <p class="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Envie seu artigo, crônica, poema, redação nota 1000 ou relato para a equipe editorial do Pré-Vestibular Social ILÊ ÈKÓ. O texto será enviado para <strong>preeko.iear@id.uff.br</strong> e analisado pelo corpo docente.
                  </p>
                </div>
                <button onclick="JornalModule.fecharFormContribuicao()" class="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors" title="Fechar formulário">
                  ✕
                </button>
              </div>

              <form onsubmit="JornalModule.submeterContribuicao(event)" class="space-y-5">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1.5">Seu Nome Completo ou Coletivo *</label>
                    <input type="text" id="contrib-nome" required
                      value="${(window.AuthManager && AuthManager.currentUser && AuthManager.currentUser.name) || ''}"
                      placeholder="Ex: Maria Santos ou Coletivo Baixada"
                      class="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-700 outline-none" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1.5">Seu E-mail de Contato *</label>
                    <input type="email" id="contrib-email" required
                      value="${(window.AuthManager && AuthManager.currentUser && AuthManager.currentUser.email) || ''}"
                      placeholder="seuemail@exemplo.com"
                      class="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-700 outline-none" />
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1.5">Telefone / WhatsApp (opcional)</label>
                    <input type="tel" id="contrib-telefone"
                      placeholder="(21) 99999-9999"
                      class="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-700 outline-none" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1.5">Categoria da Contribuição *</label>
                    <select id="contrib-categoria" required
                      class="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-700 outline-none font-medium">
                      <option value="Artigo de Opinião & Pensamento Crítico">Artigo de Opinião & Pensamento Crítico</option>
                      <option value="Redação Modelo ENEM com Repertório Popular">Redação Modelo ENEM com Repertório Popular</option>
                      <option value="Poema, Cordel & Criação Literária">Poema, Cordel & Criação Literária</option>
                      <option value="Relato de Experiência / Memória Comunitária">Relato de Experiência / Memória Comunitária</option>
                      <option value="Carta do Leitor & Sugestão de Pauta">Carta do Leitor & Sugestão de Pauta</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-bold text-gray-700 mb-1.5">Título da Matéria, Poema ou Artigo *</label>
                  <input type="text" id="contrib-titulo" required
                    placeholder="Ex: A Juventude Periférica e a Conquista da Universidade Pública"
                    class="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 font-bold focus:bg-white focus:ring-2 focus:ring-emerald-700 outline-none font-serif" />
                </div>

                <div>
                  <div class="flex items-center justify-between mb-1.5">
                    <label class="text-xs font-bold text-gray-700">Texto Completo da Contribuição *</label>
                    <span id="contador-texto-contribuicao" class="text-[11px] font-mono text-gray-400">0 palavra(s) · 0 caractere(s)</span>
                  </div>
                  <textarea id="contrib-conteudo" rows="8" required
                    oninput="JornalModule.atualizarContadorTextoContribuicao(this)"
                    placeholder="Escreva ou cole seu texto aqui. Você pode dividir em parágrafos, incluir citações e reflexões sobre sua trajetória, comunidade ou estudos..."
                    class="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-xs sm:text-sm text-gray-900 font-serif leading-relaxed focus:bg-white focus:ring-2 focus:ring-emerald-700 outline-none"></textarea>
                </div>

                <!-- Anexo Opcional de Arquivo -->
                <div class="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <label class="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                        <span>📎</span> Anexar Arquivo do Texto (opcional)
                      </label>
                      <p class="text-[11px] text-gray-500">Aceita documentos em PDF, Word (.docx) ou Texto (.txt)</p>
                    </div>
                    <label class="btn bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold px-4 py-2 rounded-xl border border-gray-300 shadow-sm cursor-pointer inline-flex items-center gap-1.5">
                      <span>📁</span> Selecionar Arquivo
                      <input type="file" accept=".pdf,.docx,.doc,.txt" onchange="JornalModule.handleAnexoContribuicao(this.files[0])" class="hidden" />
                    </label>
                  </div>
                  <div id="anexo-contribuicao-preview"></div>
                </div>

                <!-- Destinatário Oficial -->
                <div class="flex items-center justify-between p-3.5 bg-emerald-50/80 border border-emerald-200/80 rounded-2xl text-xs text-emerald-900">
                  <div class="flex items-center gap-2">
                    <span class="text-lg">📧</span>
                    <span>Destinatário da Redação: <strong>preeko.iear@id.uff.br</strong> (Pré-Vestibular Social ILÊ ÈKÓ / UFF)</span>
                  </div>
                  <span class="text-[11px] font-bold text-emerald-700 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">Editorial</span>
                </div>

                <!-- Botões -->
                <div class="flex items-center justify-end gap-3 pt-2">
                  <button type="button" onclick="JornalModule.fecharFormContribuicao()" class="px-5 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors">
                    Cancelar
                  </button>
                  <button type="submit" id="btn-submit-contribuicao" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition-transform hover:scale-105">
                    <span>📤</span> Enviar Contribuição para o Jornal
                  </button>
                </div>
              </form>
            </div>
          ` : `
            <!-- Card Convidativo com Botão de Abertura do Formulário -->
            <div class="bg-gray-100 rounded-3xl p-6 sm:p-8 text-center space-y-3 border border-gray-200">
              <span class="text-2xl block">🗞️</span>
              <h3 class="font-bold text-base text-gray-900">Participe da Redação do Jornal Irúgbìn</h3>
              <p class="text-xs text-gray-600 max-w-xl mx-auto leading-relaxed">
                Estudantes, professores voluntários e a comunidade podem enviar artigos, redações nota 1000, poemas e relatos de experiência para publicação nas próximas edições do Jornal Irúgbìn.
              </p>
              <div class="pt-2">
                <button onclick="JornalModule.abrirFormContribuicao()" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow inline-flex items-center gap-2 transition-transform hover:scale-105">
                  <span>✉️</span> Enviar Texto para o Jornal Irúgbìn
                </button>
              </div>
            </div>
          `}
        </div>
      </div>
    `;

    container.innerHTML = html;

    // Se estiver no modo PDF ou se a página atual for um PDF direto, renderiza Canvas imediatamente
    if (this.modoLeitura === 'pdf' || (this.modoLeitura === 'revista' && paginaAtualObj && paginaAtualObj.tipo === 'pdf-direto')) {
      setTimeout(() => {
        this.renderPdfComPdfJs(edicao);
      }, 50);
    }
  }
};

window.VideoAulasModule = VideoAulasModule;
window.JornalModule = JornalModule;
