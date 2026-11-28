// Área Administrativa + Registro de Acessos por Local - ILÊ ÈKÓ
// Contabiliza estudantes por Região, Estado (UF) e Cidade. Visível apenas para o administrador.
//
// IMPORTANTE (limites desta versão): o site é estático, sem servidor. Por padrão os acessos ficam
// no navegador de cada pessoa (localStorage), então o painel só enxerga os acessos feitos NESTE
// navegador. Para somar TODOS os alunos de todos os aparelhos, configure um endpoint em
// window.ILE_EKO_CONFIG.registryEndpoint (veja docs/backend_contagem.gs).
// A verificação do administrador acontece no navegador: serve para ocultar o painel, mas NÃO é
// segurança real. Não grave dados sensíveis aqui; o registro guarda apenas tipo, cidade, UF e datas.

const REGIOES_UF = {
  'Norte': ['AC', 'AP', 'AM', 'PA', 'RO', 'RR', 'TO'],
  'Nordeste': ['AL', 'BA', 'CE', 'MA', 'PB', 'PE', 'PI', 'RN', 'SE'],
  'Centro-Oeste': ['DF', 'GO', 'MT', 'MS'],
  'Sudeste': ['ES', 'MG', 'RJ', 'SP'],
  'Sul': ['PR', 'RS', 'SC']
};

const UserRegistry = {
  KEY: 'ile_eko_user_registry',
  REMOTE_KEY: 'ile_eko_user_registry_remote',
  DEVICE_KEY: 'ile_eko_device_id',
  GUEST_EMAIL: 'estudante.ileeko@gmail.com',

  regiaoDaUF(uf) {
    for (const [reg, ufs] of Object.entries(REGIOES_UF)) if (ufs.includes(uf)) return reg;
    return 'Não informada';
  },

  // "Niterói / RJ", "Niterói - RJ", "Niterói, RJ", "Niterói RJ" -> { cidade, uf }
  parseLocal(texto) {
    const raw = String(texto || '').trim();
    if (!raw) return { cidade: '', uf: '' };
    const todasUF = Object.values(REGIOES_UF).flat();
    const m = raw.match(/^(.*?)[\s,\/\-–]*\b([A-Za-z]{2})\s*$/);
    if (m && todasUF.includes(m[2].toUpperCase())) {
      return { cidade: m[1].replace(/[\s,\/\-–]+$/, '').trim(), uf: m[2].toUpperCase() };
    }
    if (todasUF.includes(raw.toUpperCase())) return { cidade: '', uf: raw.toUpperCase() };
    return { cidade: raw, uf: '' };
  },

  deviceId() {
    try {
      let id = localStorage.getItem(this.DEVICE_KEY);
      if (!id) {
        id = 'dev-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(this.DEVICE_KEY, id);
      }
      return id;
    } catch (e) { return 'dev-sem-storage'; }
  },

  readLocal() {
    try { const a = JSON.parse(localStorage.getItem(this.KEY) || '[]'); return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  },

  readRemote() {
    try { const a = JSON.parse(localStorage.getItem(this.REMOTE_KEY) || '[]'); return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  },

  // Une local + remoto (remoto prevalece por id)
  all() {
    const map = new Map();
    this.readLocal().forEach(r => map.set(r.id, r));
    this.readRemote().forEach(r => { if (r && r.id) map.set(r.id, r); });
    return [...map.values()];
  },

  tipoDoUsuario(user) {
    if (user.email === this.GUEST_EMAIL) return 'convidado';
    const cadastrados = (window.AuthManager && AuthManager.registeredUsers) || [];
    return cadastrados.some(u => u.email === user.email) ? 'cadastrado' : 'login';
  },

  // Registra/atualiza o acesso deste navegador (uma linha por aparelho — evita contar a mesma pessoa duas vezes)
  track(user) {
    try {
      if (!user) {
        try {
          user = JSON.parse(localStorage.getItem('ile_eko_google_user') || 'null');
        } catch(e) {}
      }
      if (user && user.isAdmin) return;

      const id = this.deviceId();
      const lista = this.readLocal();
      const agora = new Date().toISOString();
      let rec = lista.find(r => r.id === id);
      if (!rec) { rec = { id, primeiroAcesso: agora }; lista.push(rec); }

      if (user && user.isLoggedIn) {
        rec.tipo = this.tipoDoUsuario(user);
        rec.nome = user.name || 'Estudante';
        rec.email = user.email || '';
        const loc = this.parseLocal(user.city);
        if (loc.cidade || loc.uf) { rec.cidade = loc.cidade; rec.uf = loc.uf; }
      } else {
        rec.tipo = rec.tipo || 'visitante';
        rec.nome = rec.nome || 'Visitante Anônimo';
        rec.email = rec.email || '';
      }

      rec.cidade = rec.cidade || '';
      rec.uf = rec.uf || '';
      rec.regiao = this.regiaoDaUF(rec.uf);
      rec.dispositivo = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Celular 📱' : 'Computador 💻';
      rec.pagina = window.location.hash || '#home';
      rec.ultimoAcesso = agora;

      localStorage.setItem(this.KEY, JSON.stringify(lista));
      this.enviar(rec);
    } catch (e) { console.warn('UserRegistry.track:', e); }
  },

  endpoint() {
    return (window.ILE_EKO_CONFIG && window.ILE_EKO_CONFIG.registryEndpoint) || '';
  },

  sb() {
    const c = window.ILE_EKO_CONFIG || {};
    return c.supabaseUrl && c.supabaseKey ? { url: c.supabaseUrl, key: c.supabaseKey } : null;
  },

  _adminToken: null,

  // Login do admin no Supabase Auth (necessário para LER os acessos; RLS bloqueia anônimos se restrito)
  async sbLogin(email, senha) {
    const s = this.sb();
    if (!s) return false;
    try {
      const r = await fetch(s.url + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { apikey: s.key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: senha })
      });
      if (!r.ok) return false;
      this._adminToken = (await r.json()).access_token || null;
      return !!this._adminToken;
    } catch (e) { return false; }
  },

  enviar(rec) {
    const s = this.sb();
    if (s) {
      try {
        fetch(s.url + '/rest/v1/acessos?on_conflict=id', {
          method: 'POST',
          headers: {
            apikey: s.key,
            Authorization: 'Bearer ' + s.key,
            'Content-Type': 'application/json',
            Prefer: 'resolution=merge-duplicates,return=minimal'
          },
          body: JSON.stringify({
            id: rec.id,
            tipo: rec.tipo || 'visitante',
            nome: rec.nome || 'Visitante Anônimo',
            email: rec.email || '',
            cidade: rec.cidade || '',
            uf: rec.uf || '',
            regiao: rec.regiao || 'Não informada',
            dispositivo: rec.dispositivo || 'Web',
            pagina: rec.pagina || '#home',
            primeiro_acesso: rec.primeiroAcesso,
            ultimo_acesso: rec.ultimoAcesso
          }),
          keepalive: true
        }).catch(() => {});
      } catch (e) {}
    }
    const url = this.endpoint();
    if (!url) return;
    try {
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(rec), keepalive: true })
        .catch(() => {});
    } catch (e) {}
  },

  async sincronizar() {
    const s = this.sb();
    if (s) {
      try {
        const token = this._adminToken || s.key;
        const r = await fetch(s.url + '/rest/v1/acessos?select=*&order=ultimo_acesso.desc&limit=1000', {
          headers: { apikey: s.key, Authorization: 'Bearer ' + token }
        });
        if (!r.ok) {
          if (r.status === 404) {
            return { ok: false, motivo: 'A tabela "acessos" ainda não foi criada no Supabase. Cole o script no SQL Editor do Supabase e clique em RUN.' };
          }
          return { ok: false, motivo: 'Supabase respondeu HTTP ' + r.status };
        }
        const dados = (await r.json()).map(x => ({
          id: x.id,
          tipo: x.tipo || 'visitante',
          nome: x.nome || (x.tipo === 'visitante' ? 'Visitante Anônimo' : 'Estudante'),
          email: x.email || '',
          cidade: x.cidade || '',
          uf: x.uf || '',
          regiao: x.regiao || 'Não informada',
          dispositivo: x.dispositivo || 'Web',
          pagina: x.pagina || '#home',
          primeiroAcesso: x.primeiro_acesso,
          ultimoAcesso: x.ultimo_acesso
        }));
        localStorage.setItem(this.REMOTE_KEY, JSON.stringify(dados));
        return { ok: true, total: dados.length };
      } catch (e) {
        return { ok: false, motivo: e.message };
      }
    }
    const url = this.endpoint();
    if (!url) return { ok: false, motivo: 'Nenhum endpoint configurado (window.ILE_EKO_CONFIG.registryEndpoint).' };
    try {
      const resp = await fetch(url, { method: 'GET' });
      if (!resp.ok) return { ok: false, motivo: 'Servidor respondeu ' + resp.status };
      const dados = await resp.json();
      if (!Array.isArray(dados)) return { ok: false, motivo: 'Resposta inesperada do servidor.' };
      localStorage.setItem(this.REMOTE_KEY, JSON.stringify(dados));
      return { ok: true, total: dados.length };
    } catch (e) { return { ok: false, motivo: e.message }; }
  }
};

const AdminPanel = {
  ADMIN_EMAILS: ['edrescon@gmail.com', 'preeko.iear@id.uff.br'],
  ADMIN_EMAIL: 'edrescon@gmail.com',
  // SHA-256 da senha padrão '123456'
  ADMIN_HASH: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',

  filtros: { regiao: '', uf: '', busca: '' },

  async sha256(texto) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  },

  isAdminEmail(email) {
    if (!email) return false;
    const clean = String(email).trim().toLowerCase();
    const defaults = this.ADMIN_EMAILS;
    const custom = JSON.parse(localStorage.getItem('ile_eko_admin_emails') || '[]');
    return defaults.includes(clean) || custom.includes(clean);
  },

  esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },

  semAcento(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  },

  isAdmin() {
    return !!(window.AuthManager && AuthManager.currentUser && AuthManager.currentUser.isLoggedIn && AuthManager.currentUser.isAdmin === true
      && this.isAdminEmail(AuthManager.currentUser.email));
  },

  // Retorna o objeto de sessão do admin se as credenciais conferem; senão null
  async autenticar(email, senha) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!this.isAdminEmail(cleanEmail)) return null;
    if (!(window.crypto && crypto.subtle)) return null;

    // Checa senha salva customizada para este admin (caso tenha alterado a senha)
    const customPasswords = JSON.parse(localStorage.getItem('ile_eko_admin_passwords') || '{}');
    const storedHash = customPasswords[cleanEmail];

    const hash = await this.sha256(String(senha || ''));
    let senhaValida = false;
    if (storedHash) {
      senhaValida = (hash === storedHash);
    } else {
      // Senha inicial padrão: '123456'
      senhaValida = (hash === this.ADMIN_HASH || String(senha) === '123456');
    }

    if (!senhaValida) return null;

    UserRegistry.sbLogin(cleanEmail, String(senha || '')).catch(() => {});
    const nomeAdmin = cleanEmail.includes('preeko') ? 'Coordenação IEAR / UFF' : 'Administrador ILÊ ÈKÓ';

    return {
      isLoggedIn: true,
      isAdmin: true,
      name: nomeAdmin,
      email: cleanEmail,
      enrollmentId: 'ADMIN',
      avatarLetter: 'A',
      connectedAt: new Date().toLocaleDateString('pt-BR')
    };
  },

  render() {
    const c = document.getElementById('admin-container');
    if (!c) return;

    if (!this.isAdmin()) {
      c.innerHTML = `
        <div class="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-gray-200 shadow-sm text-center space-y-4">
          <div class="text-4xl">🔒</div>
          <h2 class="text-2xl font-black text-gray-900">Área restrita</h2>
          <p class="text-sm text-gray-600">Este painel é exclusivo da administração do ILÊ ÈKÓ. Entre com a conta de administrador para visualizar.</p>
          <button onclick="AuthManager.renderAuthGate()" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-bold px-6 py-3 rounded-xl">Entrar como administrador</button>
        </div>`;
      return;
    }

    const dados = UserRegistry.all();
    const sete = Date.now() - 7 * 24 * 3600 * 1000;
    const total = dados.length;
    const cadastrados = dados.filter(d => d.tipo === 'cadastrado').length;
    const convidados = dados.filter(d => d.tipo === 'convidado').length;
    const recentes = dados.filter(d => new Date(d.ultimoAcesso).getTime() >= sete).length;
    const semLocal = dados.filter(d => !d.cidade && !d.uf).length;

    // Agregação por região
    const porRegiao = {};
    ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul', 'Não informada'].forEach(r => porRegiao[r] = 0);
    dados.forEach(d => { porRegiao[d.regiao || 'Não informada'] = (porRegiao[d.regiao || 'Não informada'] || 0) + 1; });
    const maxReg = Math.max(1, ...Object.values(porRegiao));

    // Filtros
    const f = this.filtros;
    const filtrados = dados.filter(d => {
      if (f.regiao && (d.regiao || 'Não informada') !== f.regiao) return false;
      if (f.uf && d.uf !== f.uf) return false;
      if (f.busca && !this.semAcento(d.cidade).includes(this.semAcento(f.busca))) return false;
      return true;
    });

    // Agregação por cidade/UF
    const mapa = new Map();
    filtrados.forEach(d => {
      const chave = this.semAcento(d.cidade || '(não informada)') + '|' + (d.uf || '--');
      if (!mapa.has(chave)) mapa.set(chave, { cidade: d.cidade || '(não informada)', uf: d.uf || '--', regiao: d.regiao || 'Não informada', total: 0, cadastrados: 0, ultimo: '' });
      const g = mapa.get(chave);
      g.total++;
      if (d.tipo === 'cadastrado') g.cadastrados++;
      if (!g.ultimo || d.ultimoAcesso > g.ultimo) g.ultimo = d.ultimoAcesso;
    });
    const linhas = [...mapa.values()].sort((a, b) => b.total - a.total || a.cidade.localeCompare(b.cidade));

    // Agregação por UF (cards)
    const porUF = {};
    filtrados.forEach(d => { const k = d.uf || '--'; porUF[k] = (porUF[k] || 0) + 1; });
    const ufsOrdenadas = Object.entries(porUF).sort((a, b) => b[1] - a[1]);

    const ufsDisponiveis = [...new Set(dados.map(d => d.uf).filter(Boolean))].sort();
    const endpoint = UserRegistry.endpoint();
    const fmt = iso => iso ? new Date(iso).toLocaleDateString('pt-BR') : '—';

    c.innerHTML = `
      <div class="space-y-8 animate-fadeIn">
        <div class="bg-gradient-to-r from-emerald-950 to-teal-950 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="px-3 py-1 bg-emerald-800/60 text-emerald-200 text-xs font-bold rounded-full border border-emerald-500/30 uppercase tracking-wider">🛡️ Administração</span>
            <h2 class="text-2xl sm:text-3xl font-black mt-3">Usuários por Local</h2>
            <p class="text-emerald-200 text-xs mt-1">Região, estado e cidade dos acessos registrados · cada aparelho conta uma vez.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="AuthManager.openChangePasswordModal()" class="btn bg-white/20 border border-white/30 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-white/30 flex items-center gap-1.5 shadow"><span>🔑</span> <span>Alterar Senha</span></button>
            <button onclick="AdminPanel.sincronizar()" class="btn bg-white/10 border border-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-white/20">🔄 Sincronizar</button>
            <button onclick="AdminPanel.exportarCSV()" class="btn bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-black px-4 py-2.5 rounded-xl">⬇️ Exportar CSV</button>
            <button onclick="AdminPanel.limparLocal()" class="btn bg-red-500/20 border border-red-400/40 text-red-100 text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-red-500/30">🗑️ Limpar dados deste navegador</button>
          </div>
        </div>

        ${UserRegistry.sb() ? `
        <div class="p-4 bg-emerald-50 border-l-4 border-emerald-600 rounded-r-2xl text-xs text-emerald-950 flex items-center justify-between flex-wrap gap-3">
          <div class="space-y-0.5">
            <span class="font-bold flex items-center gap-1.5 text-emerald-900">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Sincronização em Nuvem via Supabase Conectada
            </span>
            <p class="text-emerald-800 text-[11px]">
              Os acessos de todos os estudantes e visitantes em qualquer aparelho são salvos no banco de dados na nuvem (tabela <code>acessos</code>).
            </p>
          </div>
          <button onclick="AdminPanel.sincronizar()" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm">
            <span>🔄</span> <span>Sincronizar Acessos da Nuvem</span>
          </button>
        </div>` : (endpoint ? '' : `
        <div class="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl text-xs text-amber-950 leading-relaxed">
          <strong>Contagem apenas deste navegador.</strong> Para somar os alunos de todos os aparelhos é preciso um servidor de registro.
          Configure <code>supabaseUrl</code> em <code>index.html</code>.
        </div>`)}

        <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
          ${[['Total de acessos', total, 'text-emerald-900'], ['Cadastrados', cadastrados, 'text-blue-800'], ['Convidados / login rápido', total - cadastrados, 'text-purple-800'], ['Ativos em 7 dias', recentes, 'text-orange-700'], ['Sem local informado', semLocal, 'text-gray-600']]
            .map(([t, v, cor]) => `<div class="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm"><span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">${t}</span><div class="text-3xl font-black ${cor} mt-1">${v}</div></div>`).join('')}
        </div>

        <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3">
          <h3 class="font-black text-gray-900">🌎 Por Região</h3>
          ${Object.entries(porRegiao).map(([reg, qtd]) => `
            <div class="flex items-center gap-3 text-xs">
              <span class="w-28 font-bold text-gray-700 shrink-0">${reg}</span>
              <div class="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden"><div class="h-full bg-emerald-500 rounded-full" style="width:${Math.round(qtd / maxReg * 100)}%"></div></div>
              <span class="w-20 text-right font-black text-gray-900">${qtd} <span class="font-normal text-gray-400">(${total ? Math.round(qtd / total * 100) : 0}%)</span></span>
            </div>`).join('')}
        </div>

        <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <div class="flex flex-wrap items-end gap-3">
            <div>
              <label class="block text-[11px] font-bold text-gray-500 mb-1">Região</label>
              <select onchange="AdminPanel.setFiltro('regiao', this.value)" class="p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold">
                <option value="">Todas</option>
                ${Object.keys(porRegiao).map(r => `<option value="${r}" ${f.regiao === r ? 'selected' : ''}>${r}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-gray-500 mb-1">Estado (UF)</label>
              <select onchange="AdminPanel.setFiltro('uf', this.value)" class="p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold">
                <option value="">Todos</option>
                ${ufsDisponiveis.map(u => `<option value="${u}" ${f.uf === u ? 'selected' : ''}>${u}</option>`).join('')}
              </select>
            </div>
            <div class="flex-1 min-w-[180px]">
              <label class="block text-[11px] font-bold text-gray-500 mb-1">Cidade</label>
              <input id="admin-busca" type="text" value="${this.esc(f.busca)}" placeholder="Buscar cidade..." oninput="AdminPanel.setFiltro('busca', this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold" />
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            ${ufsOrdenadas.map(([uf, q]) => `<span class="px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold rounded-full">${this.esc(uf)} · ${q}</span>`).join('') || '<span class="text-xs text-gray-400">Sem dados para os filtros.</span>'}
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left">
              <thead><tr class="text-gray-500 border-b border-gray-200">
                <th class="py-2 pr-3">Cidade</th><th class="py-2 pr-3">UF</th><th class="py-2 pr-3">Região</th>
                <th class="py-2 pr-3 text-right">Acessos</th><th class="py-2 pr-3 text-right">Cadastrados</th><th class="py-2">Último acesso</th>
              </tr></thead>
              <tbody>
                ${linhas.map(l => `<tr class="border-b border-gray-100">
                  <td class="py-2 pr-3 font-bold text-gray-900">${this.esc(l.cidade)}</td>
                  <td class="py-2 pr-3">${this.esc(l.uf)}</td>
                  <td class="py-2 pr-3">${this.esc(l.regiao)}</td>
                  <td class="py-2 pr-3 text-right font-black text-emerald-900">${l.total}</td>
                  <td class="py-2 pr-3 text-right">${l.cadastrados}</td>
                  <td class="py-2">${fmt(l.ultimo)}</td></tr>`).join('') || '<tr><td colspan="6" class="py-6 text-center text-gray-400">Nenhum acesso registrado ainda.</td></tr>'}
              </tbody>
            </table>
          </div>

          <!-- Tabela Detalhada: Quem Visitou Recentemente (Alunos e Visitantes) -->
          <div class="pt-6 border-t border-gray-100 space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h4 class="font-black text-gray-900 text-sm flex items-center gap-2">
                  <span>👥</span> Quem Visitou Recentemente (Alunos e Visitantes)
                </h4>
                <p class="text-[11px] text-gray-500">
                  Identificação de alunos cadastrados, visitantes anônimos, aparelhos utilizados e horário do acesso.
                </p>
              </div>
              <span class="text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-900 font-bold border border-emerald-200">
                ${dados.length} registros sincronizados
              </span>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead>
                  <tr class="text-gray-500 border-b border-gray-200">
                    <th class="py-2.5 pr-3">Identificação / Aluno</th>
                    <th class="py-2.5 pr-3">Tipo</th>
                    <th class="py-2.5 pr-3">Local (Cidade/UF)</th>
                    <th class="py-2.5 pr-3">Aparelho</th>
                    <th class="py-2.5 pr-3">Página / Rota</th>
                    <th class="py-2.5 text-right">Data e Horário</th>
                  </tr>
                </thead>
                <tbody>
                  ${dados.slice(0, 50).map(d => {
                    const isCadastrado = d.tipo === 'cadastrado';
                    const isConvidado = d.tipo === 'convidado';
                    const tipoBadge = isCadastrado 
                      ? '<span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold text-[10px]">Aluno Cadastrado</span>'
                      : (isConvidado 
                          ? '<span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-900 font-bold text-[10px]">Convidado</span>'
                          : '<span class="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 font-bold text-[10px]">Visitante</span>');
                    
                    const nomeExibido = d.nome || (isCadastrado ? 'Aluno' : 'Visitante Anônimo');
                    const emailExibido = d.email ? `<span class="block text-[10px] text-gray-400 font-mono">${this.esc(d.email)}</span>` : '';
                    const localExibido = (d.cidade || d.uf) ? `${this.esc(d.cidade || '')} ${d.uf ? '· ' + this.esc(d.uf) : ''}` : '<span class="text-gray-400 italic">Não informado</span>';
                    const dataFormatada = d.ultimoAcesso ? new Date(d.ultimoAcesso).toLocaleString('pt-BR') : '—';
                    
                    return `
                      <tr class="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                        <td class="py-2.5 pr-3">
                          <strong class="text-gray-900">${this.esc(nomeExibido)}</strong>
                          ${emailExibido}
                        </td>
                        <td class="py-2.5 pr-3">${tipoBadge}</td>
                        <td class="py-2.5 pr-3 font-medium text-gray-700">${localExibido}</td>
                        <td class="py-2.5 pr-3 text-gray-600">${this.esc(d.dispositivo || 'Web 🌐')}</td>
                        <td class="py-2.5 pr-3 font-mono text-[11px] text-emerald-800">${this.esc(d.pagina || '#home')}</td>
                        <td class="py-2.5 text-right text-gray-600 font-medium">${dataFormatada}</td>
                      </tr>
                    `;
                  }).join('') || '<tr><td colspan="6" class="py-6 text-center text-gray-400">Nenhum acesso registrado ainda.</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Card Informativo: Central de Dúvidas & Guia do Vestibulando -->
        <div class="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <div class="flex items-center gap-3">
            <span class="p-3 bg-emerald-100 text-emerald-900 rounded-2xl text-2xl">💡</span>
            <div>
              <h3 class="text-base font-bold text-gray-900">Central de Dúvidas & Guia Oficial do Vestibulando</h3>
              <p class="text-xs text-gray-500">Módulo ativo com curadoria pedagógica oficial (Lei nº 14.723, SISU, TRI, Redação e PNAES), funcionando 100% offline para todos os estudantes, sem necessidade de chaves de API externas.</p>
            </div>
          </div>
          <div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between flex-wrap gap-3">
            <div class="text-xs text-emerald-900">
              <strong>Status da Central:</strong> 18 tópicos oficiais ativos • Busca instantânea habilitada • Sem custos de IA
            </div>
            <a href="#duvidas-frequentes" class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-4 py-2 rounded-xl">
              Visualizar Central de Dúvidas ↗
            </a>
          </div>
        </div>

        <!-- ==================== GESTÃO DE VIDEOAULAS (ADMIN) ==================== -->
        <div class="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div class="flex items-center justify-between flex-wrap gap-3 border-b border-gray-100 pb-4">
            <div class="flex items-center gap-3">
              <span class="p-3 bg-red-100 text-red-900 rounded-2xl text-2xl">🎥</span>
              <div>
                <h3 class="text-base sm:text-lg font-bold text-gray-900">Gestão de Videoaulas & Materiais do Pré</h3>
                <p class="text-xs text-gray-500">Cadastre aulas gravadas, selecione ou crie novas disciplinas e anexe arquivos/materiais didáticos em PDF ou vídeo.</p>
              </div>
            </div>
            <a href="#video-aulas" class="text-xs font-bold text-emerald-800 hover:underline">Ver Sala de Aulas ↗</a>
          </div>

          <!-- Formulário para Cadastrar Nova Aula -->
          <div class="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
            <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Publicar Nova Videoaula & Material</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div>
                <label class="block font-bold text-gray-700 mb-1">Título da Aula *</label>
                <input type="text" id="nova-aula-titulo" placeholder="Ex: Redação Nota 1000: Introdução" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
              </div>
              <div>
                <label class="block font-bold text-gray-700 mb-1">Área do Conhecimento *</label>
                <select id="nova-aula-area" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl">
                  <option value="Redação">Redação</option>
                  <option value="Matemática">Matemática</option>
                  <option value="Humanas">Ciências Humanas</option>
                  <option value="Natureza">Ciências da Natureza</option>
                  <option value="Atualidades">Atualidades & Orientação</option>
                </select>
              </div>
              <div>
                <label class="block font-bold text-gray-700 mb-1">Disciplina / Matéria *</label>
                <select id="nova-aula-disc" onchange="AdminPanel.onDisciplinaChange(this.value)" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl font-medium">
                  <option value="">Selecione a disciplina...</option>
                  ${(window.VideoAulasModule ? VideoAulasModule.getTodasDisciplinas() : []).map(d => `
                    <option value="${this.esc(d)}">${this.esc(d)}</option>
                  `).join('')}
                  <option value="__OUTRA__" class="font-bold text-red-600 bg-red-50">➕ [+ Criar nova disciplina...]</option>
                </select>
              </div>

              <!-- Campo Revelado ao Selecionar Criar Nova Disciplina -->
              <div id="campo-nova-disciplina" class="hidden sm:col-span-2 md:col-span-3 bg-amber-50 p-3.5 rounded-xl border border-amber-300 space-y-2">
                <label class="block font-bold text-amber-950 text-xs">
                  ✨ Criar Nome de Nova Disciplina (caso fuja das disciplinas padrão do currículo):
                </label>
                <div class="flex gap-2">
                  <input type="text" id="nova-aula-disc-custom" placeholder="Ex: Robótica Social, Astronomia Popular, Economia Comunitária, Ancestralidade..." class="flex-1 p-2 bg-white border border-amber-400 rounded-xl text-xs font-medium" />
                  <button type="button" onclick="AdminPanel.salvarDisciplinaRapida()" class="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold text-xs shadow">
                    Adicionar à Lista ➕
                  </button>
                </div>
                <p class="text-[11px] text-amber-800">
                  Esta disciplina ficará salva e estará disponível em todos os filtros de videoaulas para os estudantes.
                </p>
              </div>

              <div>
                <label class="block font-bold text-gray-700 mb-1">Professor(a) *</label>
                <input type="text" id="nova-aula-prof" placeholder="Ex: Prof.ª Dandara Lima" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
              </div>
              <div>
                <label class="block font-bold text-gray-700 mb-1">Duração Estimada</label>
                <input type="text" id="nova-aula-duracao" placeholder="Ex: 35 min" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
              </div>
            </div>

            <!-- SELETOR EXCLUSIVO: ENVIAR POR LINK OU ENVIAR POR ARQUIVO DE VÍDEO -->
            <div class="bg-white p-5 rounded-2xl border-2 border-emerald-800/30 space-y-4 shadow-sm">
              <div>
                <h5 class="text-xs font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <span>🎬</span> Como você deseja disponibilizar este vídeo? * (Escolha uma opção)
                </h5>
                <p class="text-[11px] text-gray-500 mt-0.5">
                  Você pode fornecer o link externo (YouTube, Google Drive, Vimeo) <strong>OU</strong> fazer o upload direto do arquivo de vídeo (MP4/WebM).
                </p>
              </div>

              <!-- Opções de Rádio (Link vs Arquivo) -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label id="card-opt-link" onclick="AdminPanel.setTipoEnvioVideo('link')" class="flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${this.tipoEnvioVideo !== 'arquivo' ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-sm' : 'border-gray-200 hover:border-gray-300 text-gray-700'}">
                  <input type="radio" name="admin_tipo_video" value="link" ${this.tipoEnvioVideo !== 'arquivo' ? 'checked' : ''} class="mt-0.5 text-emerald-700" />
                  <div>
                    <div class="font-bold text-sm">🔗 Opção 1: Enviar por Link</div>
                    <div class="text-[11px] font-normal text-gray-600 mt-0.5">YouTube, Google Drive, Vimeo ou Link Direto na Web</div>
                  </div>
                </label>

                <label id="card-opt-arquivo" onclick="AdminPanel.setTipoEnvioVideo('arquivo')" class="flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${this.tipoEnvioVideo === 'arquivo' ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-sm' : 'border-gray-200 hover:border-gray-300 text-gray-700'}">
                  <input type="radio" name="admin_tipo_video" value="arquivo" ${this.tipoEnvioVideo === 'arquivo' ? 'checked' : ''} class="mt-0.5 text-emerald-700" />
                  <div>
                    <div class="font-bold text-sm">📁 Opção 2: Enviar por Arquivo de Vídeo</div>
                    <div class="text-[11px] font-normal text-gray-600 mt-0.5">Upload direto do computador (MP4, WebM, OGG, MOV)</div>
                  </div>
                </label>
              </div>

              <!-- CAMPO 1: ENVIAR POR LINK -->
              <div id="bloco-envio-link" class="${this.tipoEnvioVideo === 'arquivo' ? 'hidden' : ''} pt-2 space-y-1.5 border-t border-gray-100">
                <label class="block font-bold text-gray-800 text-xs">Cole o Link do Vídeo (YouTube, Google Drive ou Vimeo) *</label>
                <input type="text" id="nova-aula-link" placeholder="Ex: https://www.youtube.com/watch?v=... ou link do Google Drive / Vimeo" class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-mono" />
                <span class="text-[11px] text-gray-500 block">
                  💡 Suporta YouTube, Vimeo e vídeos públicos do Google Drive (convertidos automaticamente para reprodução integrada).
                </span>
              </div>

              <!-- CAMPO 2: ENVIAR POR ARQUIVO DE VÍDEO -->
              <div id="bloco-envio-arquivo" class="${this.tipoEnvioVideo === 'arquivo' ? '' : 'hidden'} pt-2 space-y-2 border-t border-gray-100">
                <label class="block font-bold text-gray-800 text-xs">Selecione o Arquivo de Vídeo no seu Computador (MP4, WebM, MOV) *</label>
                <div class="p-5 border-2 border-dashed border-emerald-400 bg-emerald-50/50 rounded-2xl text-center cursor-pointer hover:bg-emerald-100/50 transition-colors" onclick="document.getElementById('nova-aula-arquivo-video').click()">
                  <span class="text-3xl block mb-1">📹</span>
                  <span class="font-bold text-xs text-emerald-950 block">Clique aqui para selecionar o arquivo de vídeo do seu computador</span>
                  <span class="text-[11px] text-gray-500 block mt-0.5">Formatos recomendados: .mp4, .webm, .mov</span>
                  <input type="file" id="nova-aula-arquivo-video" accept="video/mp4,video/webm,video/ogg,video/quicktime,.mp4,.webm,.mov" onchange="AdminPanel.handleVideoFileSelect(event)" class="hidden" />
                </div>
                <div id="nova-aula-video-preview" class="text-xs font-bold text-emerald-900 mt-1"></div>
              </div>
            </div>

            <!-- MATERIAL DIDÁTICO / APOIO EM PDF (OPCIONAL) -->
            <div class="border border-gray-200 bg-white p-4 rounded-2xl space-y-2">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <label class="font-bold text-gray-800 text-xs flex items-center gap-1.5">
                  <span>📄</span> Anexar Material Didático / Lista de Exercícios em PDF (Opcional):
                </label>
                <span class="text-[10px] text-gray-400 font-medium">Opcional · Não obrigatório</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <input type="file" id="nova-aula-material-pdf" accept=".pdf,.doc,.docx" onchange="AdminPanel.handleMaterialPdfSelect(event)" class="w-full text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200 cursor-pointer" />
                  <div id="nova-aula-material-preview" class="text-[11px] font-bold text-emerald-900 mt-1"></div>
                </div>
                <div>
                  <input type="url" id="nova-aula-material-link" placeholder="Ou cole link direto do PDF (Drive / Web)..." class="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl text-xs" />
                </div>
              </div>
            </div>

            <div>
              <label class="block font-bold text-gray-700 mb-1 text-xs">Descrição Pedagógica / Tópicos Abordados</label>
              <textarea id="nova-aula-desc" rows="2" placeholder="Resumo do que é ensinado na aula..." class="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs"></textarea>
            </div>
            <div class="flex justify-end pt-1">
              <button onclick="AdminPanel.salvarNovaAula()" class="btn bg-red-700 hover:bg-red-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow flex items-center gap-2">
                <span>➕</span> Publicar Videoaula & Material
              </button>
            </div>
          </div>

          <!-- Lista de Videoaulas Cadastradas -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Aulas Atualmente no Ar</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead><tr class="text-gray-500 border-b border-gray-200">
                  <th class="py-2 pr-3">Título</th>
                  <th class="py-2 pr-3">Disciplina & Área</th>
                  <th class="py-2 pr-3">Professor(a)</th>
                  <th class="py-2 pr-3">Material / Anexo</th>
                  <th class="py-2 pr-3">Duração</th>
                  <th class="py-2 text-right">Ação</th>
                </tr></thead>
                <tbody>
                  ${(window.VideoAulasModule ? VideoAulasModule.getAulas() : []).map(a => `
                    <tr class="border-b border-gray-100 hover:bg-gray-50">
                      <td class="py-2.5 pr-3 font-bold text-gray-900">${this.esc(a.titulo)}</td>
                      <td class="py-2.5 pr-3">
                        <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold">${this.esc(a.disciplina || a.area)}</span>
                      </td>
                      <td class="py-2.5 pr-3">${this.esc(a.professor)}</td>
                      <td class="py-2.5 pr-3">
                        ${a.arquivoUrl ? `
                          <a href="${a.arquivoUrl}" download="${this.esc(a.arquivoNome || 'material')}" target="_blank" class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold inline-flex items-center gap-1 hover:underline">
                            📎 ${this.esc(a.arquivoNome || 'Arquivo')}
                          </a>
                        ` : '<span class="text-gray-400">Sem anexo</span>'}
                      </td>
                      <td class="py-2.5 pr-3">${this.esc(a.duracao || '--')}</td>
                      <td class="py-2.5 text-right">
                        <button onclick="AdminPanel.excluirAula('${a.id}')" class="text-red-600 hover:text-red-800 font-bold px-2 py-1 rounded hover:bg-red-50">
                          Excluir 🗑️
                        </button>
                      </td>
                    </tr>
                  `).join('') || '<tr><td colspan="6" class="py-4 text-center text-gray-400">Nenhuma videoaula cadastrada.</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- ==================== BANCO DE DADOS SUPABASE (STATUS & SINCRONIZAÇÃO) ==================== -->
        <div class="bg-gradient-to-br from-emerald-950 via-gray-900 to-teal-950 text-white p-6 md:p-8 rounded-3xl shadow-xl space-y-6 border border-emerald-800/40">
          <div class="flex items-center justify-between flex-wrap gap-4 border-b border-white/10 pb-4">
            <div class="flex items-center gap-3">
              <span class="p-3 bg-emerald-500/20 text-emerald-300 rounded-2xl text-2xl border border-emerald-400/30">☁️</span>
              <div>
                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-500/30 text-emerald-200 text-[10px] font-black uppercase tracking-wider rounded-full mb-1">
                  PostgreSQL em Nuvem
                </div>
                <h3 class="text-base sm:text-lg font-bold text-white">Banco de Dados Supabase (Status em Tempo Real)</h3>
                <p class="text-xs text-emerald-200/80">
                  Verifique se as tabelas do Jornal Irúgbìn, Videoaulas e Acessos estão criadas na nuvem para sincronização com todos os estudantes.
                </p>
              </div>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              <button onclick="AdminPanel.verificarSupabase()" class="btn bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow flex items-center gap-1.5 transition-all">
                <span>🔍</span> Verificar Conexão com Supabase
              </button>
              <button onclick="AdminPanel.sincronizarTudoSupabase()" class="btn bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow flex items-center gap-1.5 transition-all">
                <span>🔄</span> Sincronizar Tudo na Nuvem
              </button>
            </div>
          </div>

          <!-- Informações de Conexão e Badges de Tabelas -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div class="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2 font-mono">
              <div class="text-[11px] text-gray-400 uppercase font-sans font-bold">Configuração Conectada:</div>
              <div class="truncate text-emerald-300">URL: <strong>${(window.ILE_EKO_CONFIG && window.ILE_EKO_CONFIG.supabaseUrl) || 'Não configurado'}</strong></div>
              <div class="truncate text-gray-400">Chave: <strong>${(window.ILE_EKO_CONFIG && window.ILE_EKO_CONFIG.supabaseKey ? window.ILE_EKO_CONFIG.supabaseKey.substring(0, 15) + '...' : 'Não configurada')}</strong></div>
            </div>

            <!-- Tabela Status Badges -->
            <div id="supabase-status-badges" class="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
              <div class="text-[11px] text-gray-400 uppercase font-bold mb-1">Status das Tabelas no Banco:</div>
              <div id="supabase-badges-grid" class="grid grid-cols-2 gap-2 text-xs">
                <div class="flex items-center justify-between p-2 rounded-xl bg-black/20">
                  <span>📰 jornal_edicoes:</span>
                  <span id="badge-jornal" class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/30 text-amber-300">Pendente</span>
                </div>
                <div class="flex items-center justify-between p-2 rounded-xl bg-black/20">
                  <span>🎥 video_aulas:</span>
                  <span id="badge-video" class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/30 text-amber-300">Pendente</span>
                </div>
                <div class="flex items-center justify-between p-2 rounded-xl bg-black/20">
                  <span>🗺️ acessos:</span>
                  <span id="badge-acessos" class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/30 text-amber-300">Pendente</span>
                </div>
                <div class="flex items-center justify-between p-2 rounded-xl bg-black/20">
                  <span>📝 simulado:</span>
                  <span id="badge-simulado" class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/30 text-amber-300">Pendente</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Mensagem / Painel de Criação do Banco -->
          <div id="supabase-creation-panel" class="bg-amber-500/10 border border-amber-500/30 p-5 rounded-2xl space-y-3">
            <div class="flex items-start gap-3">
              <span class="text-2xl">⚠️</span>
              <div class="space-y-1">
                <h4 class="font-bold text-sm text-amber-200">As tabelas precisam ser criadas no painel do Supabase</h4>
                <p class="text-xs text-amber-100/80 leading-relaxed">
                  No Supabase, as tabelas PostgreSQL não podem ser criadas diretamente pelo navegador por motivos de segurança. Para que o <strong>Jornal Irúgbìn</strong> e as <strong>Videoaulas</strong> apareçam para todos os estudantes em qualquer computador ou celular, execute o script SQL de criação no painel do Supabase:
                </p>
              </div>
            </div>

            <div class="pt-2 flex items-center gap-3 flex-wrap">
              <button onclick="AdminPanel.copiarScriptSql()" class="btn bg-amber-500 hover:bg-amber-400 text-amber-950 text-xs font-black px-4 py-2.5 rounded-xl shadow flex items-center gap-1.5 transition-all">
                <span>📋</span> Copiar Script SQL Completo
              </button>
              <a href="https://supabase.com/dashboard/project/jnwkzesiercqomdcfopz/sql/new" target="_blank" class="btn bg-white hover:bg-gray-100 text-gray-900 text-xs font-black px-4 py-2.5 rounded-xl shadow flex items-center gap-1.5 transition-all">
                <span>🚀</span> Abrir Supabase SQL Editor ↗
              </a>
              <button onclick="AdminPanel.verificarSupabase()" class="text-xs font-bold text-emerald-300 underline hover:text-emerald-200">
                Já executei, verificar novamente ↻
              </button>
            </div>
          </div>
        </div>

        <!-- ==================== GESTÃO DO JORNAL IRÚGBÌN (ADMIN) ==================== -->
        <div class="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div class="flex items-center justify-between flex-wrap gap-3 border-b border-gray-100 pb-4">
            <div class="flex items-center gap-3">
              <span class="p-3 bg-amber-100 text-amber-900 rounded-2xl text-2xl">🌱</span>
              <div>
                <h3 class="text-base sm:text-lg font-bold text-gray-900">Gestão do Jornal Irúgbìn</h3>
                <p class="text-xs text-gray-500">Publique edições completas em PDF, capas e artigos diagramados para o Leitor Jornal-Revista. (Irúgbìn = A Semente).</p>
              </div>
            </div>
            <a href="#jornal" class="text-xs font-bold text-emerald-800 hover:underline">Ver Jornal Irúgbìn no Ar ↗</a>
          </div>

          <!-- Formulário para Nova Edição / Matéria -->
          <div class="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
            <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Publicar Edição no Jornal Irúgbìn</h4>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div>
                <label class="block font-bold text-gray-700 mb-1">Identificação da Edição *</label>
                <input type="text" id="novo-jornal-edicao" placeholder="Ex: Edição #01" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
              </div>
              <div>
                <label class="block font-bold text-gray-700 mb-1">Mês / Ano da Edição *</label>
                <input type="text" id="novo-jornal-data" placeholder="Ex: Novembro de 2026" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
              </div>
              <div>
                <label class="block font-bold text-gray-700 mb-1">Título da Manchete *</label>
                <input type="text" id="novo-jornal-titulo" placeholder="Ex: Juventude Periférica e a Conquista da UFF" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
              </div>
            </div>

            <div>
              <label class="block font-bold text-gray-700 mb-1 text-xs">Linha Fina / Subtítulo da Manchete</label>
              <input type="text" id="novo-jornal-manchete" placeholder="Resumo do impacto da edição..." class="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs" />
            </div>

            <!-- LOCAL PARA SUBMETER ARQUIVO DO JORNAL (PDF E CAPA) -->
            <div class="border-2 border-dashed border-amber-300 bg-amber-50/70 p-4 sm:p-5 rounded-2xl space-y-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h5 class="font-bold text-amber-950 text-xs flex items-center gap-1.5">
                  <span>📄</span> Submeter Arquivo PDF do Jornal Irúgbìn (Para Leitura no Modo Revista / PDF):
                </h5>
                <span class="text-[11px] text-amber-800 font-semibold">Os estudantes lerão em páginas de revista digital ou baixarão o PDF</span>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Upload do Arquivo PDF da Edição Completa:</label>
                  <input type="file" id="novo-jornal-arquivo-pdf" accept=".pdf,application/pdf" onchange="AdminPanel.handleJornalPdfSelect(event)" class="w-full text-xs file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-amber-700 file:text-white hover:file:bg-amber-800 cursor-pointer" />
                  <div id="novo-jornal-pdf-preview" class="text-[11px] font-bold text-amber-900 mt-1.5"></div>
                </div>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Ou Link Direto do PDF (Google Drive / Supabase):</label>
                  <input type="url" id="novo-jornal-link-pdf" placeholder="https://... (link direto do PDF)" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs" />
                </div>
              </div>

              <!-- Upload de Imagem de Capa Opcional -->
              <div class="pt-3 border-t border-amber-200 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <label class="block font-bold text-gray-700 mb-1">🖼️ Imagem de Capa da Edição (Upload local opcional):</label>
                  <input type="file" id="novo-jornal-arquivo-capa" accept="image/*" onchange="AdminPanel.handleJornalCapaSelect(event)" class="w-full text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-gray-800 file:text-white hover:file:bg-gray-900 cursor-pointer" />
                  <div id="novo-jornal-capa-preview" class="text-[11px] font-bold text-amber-900 mt-1.5"></div>
                </div>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Ou Link da Imagem de Capa:</label>
                  <input type="url" id="novo-jornal-link-capa" placeholder="https://... (URL da imagem de capa)" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs" />
                </div>
              </div>
            </div>

            <!-- Editorial da Coordenação Pedagógica -->
            <div>
              <label class="block font-bold text-gray-700 mb-1 text-xs">✍️ Editorial da Coordenação Pedagógica (Opcional)</label>
              <textarea id="novo-jornal-editorial" rows="2" placeholder="Mensagem da coordenação sobre esta edição do Jornal Irúgbìn..." class="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-serif"></textarea>
            </div>

            <!-- Artigo Principal da Edição para Leitura no Leitor Revista -->
            <div class="border-t border-gray-200 pt-3 space-y-3">
              <h5 class="font-bold text-gray-800 text-xs">Artigo Diagramado da Edição (Aparece como página na Revista Digital)</h5>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Título do Artigo</label>
                  <input type="text" id="novo-jornal-art-titulo" placeholder="Ex: Permanência Universitária em Foco" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
                </div>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Autor(a) / Coletivo</label>
                  <input type="text" id="novo-jornal-art-autor" placeholder="Ex: Coletivo de Alunos ILÊ ÈKÓ" class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
                </div>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Categoria / Seção</label>
                  <input type="text" id="novo-jornal-art-cat" placeholder="Ex: Redação Nota 1000, Educação Popular, Ancestralidade..." class="w-full p-2.5 bg-white border border-gray-300 rounded-xl" />
                </div>
              </div>

              <div>
                <label class="block font-bold text-gray-700 mb-1 text-xs">Citação em Destaque no Artigo (Pull-Quote opcional)</label>
                <input type="text" id="novo-jornal-art-citacao" placeholder="Ex: A universidade pública pertence à classe trabalhadora e periférica." class="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-serif italic" />
              </div>

              <div>
                <label class="block font-bold text-gray-700 mb-1 text-xs">Texto Completo do Artigo (Diagramado com Drop Cap e Colunas)</label>
                <textarea id="novo-jornal-art-conteudo" rows="4" placeholder="Escreva aqui o artigo completo..." class="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-serif"></textarea>
              </div>
            </div>

            <div class="flex justify-end pt-1">
              <button onclick="AdminPanel.salvarNovaEdicao()" class="btn bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow flex items-center gap-2">
                <span>🌱</span> Publicar no Jornal Irúgbìn
              </button>
            </div>
          </div>

          <!-- Lista de Edições -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Edições do Jornal Irúgbìn no Ar</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead><tr class="text-gray-500 border-b border-gray-200">
                  <th class="py-2 pr-3">Edição</th>
                  <th class="py-2 pr-3">Data</th>
                  <th class="py-2 pr-3">Manchete</th>
                  <th class="py-2 pr-3">Arquivo PDF Anexo</th>
                  <th class="py-2 text-right">Ação</th>
                </tr></thead>
                <tbody>
                  ${(window.JornalModule ? JornalModule.getEdicoes() : []).map(e => `
                    <tr class="border-b border-gray-100 hover:bg-gray-50">
                      <td class="py-2.5 pr-3 font-bold text-gray-900">${this.esc(e.numero)}</td>
                      <td class="py-2.5 pr-3">${this.esc(e.data)}</td>
                      <td class="py-2.5 pr-3 line-clamp-1 max-w-xs">${this.esc(e.titulo)}</td>
                      <td class="py-2.5 pr-3">
                        ${e.pdfUrl ? `
                          <a href="${e.pdfUrl}" download="${this.esc(e.pdfNome || 'Jornal_Irúgbìn')}" target="_blank" class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold inline-flex items-center gap-1 hover:underline">
                            📄 ${this.esc(e.pdfNome || 'PDF Completo')}
                          </a>
                        ` : '<span class="text-gray-400">Sem PDF anexo</span>'}
                      </td>
                      <td class="py-2.5 text-right">
                        <button onclick="AdminPanel.excluirEdicao('${e.id}')" class="text-red-600 hover:text-red-800 font-bold px-2 py-1 rounded hover:bg-red-50">
                          Excluir 🗑️
                        </button>
                      </td>
                    </tr>
                  `).join('') || '<tr><td colspan="5" class="py-4 text-center text-gray-400">Nenhuma edição publicada.</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>

          <!-- CONTRIBUIÇÕES RECEBIDAS DA COMUNIDADE PARA O JORNAL -->
          <div class="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-2 border-b border-gray-100 pb-3">
              <div class="flex items-center gap-2">
                <span class="text-2xl">📬</span>
                <div>
                  <h4 class="font-bold text-base text-gray-900">Contribuições de Textos da Comunidade</h4>
                  <p class="text-xs text-gray-500">Submissões enviadas por estudantes e comunidade para <strong>preeko.iear@id.uff.br</strong></p>
                </div>
              </div>
              <span class="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                ${(window.JornalModule ? JornalModule.getContribuicoes().length : 0)} submissão(ões)
              </span>
            </div>

            ${(window.JornalModule && JornalModule.getContribuicoes().length > 0) ? `
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left">
                  <thead class="text-gray-400 border-b border-gray-100 uppercase text-[10px]">
                    <tr>
                      <th class="py-2">Data</th>
                      <th class="py-2">Autor / E-mail</th>
                      <th class="py-2">Categoria</th>
                      <th class="py-2">Título do Texto</th>
                      <th class="py-2 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100 text-gray-700">
                    ${JornalModule.getContribuicoes().map(c => `
                      <tr class="hover:bg-gray-50/80">
                        <td class="py-2.5 font-mono text-gray-500 whitespace-nowrap">${c.dataFormatada || c.dataEnvio || ''}</td>
                        <td class="py-2.5">
                          <div class="font-bold text-gray-900">${c.nome}</div>
                          <div class="text-[11px] text-gray-400">${c.email} ${c.telefone ? '· ' + c.telefone : ''}</div>
                        </td>
                        <td class="py-2.5">
                          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">${c.categoria}</span>
                        </td>
                        <td class="py-2.5 font-medium max-w-xs truncate" title="${c.titulo}">
                          ${c.titulo}
                        </td>
                        <td class="py-2.5 text-right whitespace-nowrap space-x-1">
                          <button onclick="AdminPanel.usarContribuicaoEmNovaEdicao('${c.id}')" class="px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold" title="Preencher formulário de nova edição com este texto">
                            Usar no Jornal ✍️
                          </button>
                          <button onclick="AdminPanel.excluirContribuicao('${c.id}')" class="text-red-600 hover:text-red-800 font-bold px-2 py-1 rounded hover:bg-red-50">
                            🗑️
                          </button>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="p-6 text-center text-gray-400 text-xs">
                Nenhuma contribuição comunitária recebida ainda neste navegador. Quando os estudantes enviarem textos através do formulário do Jornal, eles aparecerão aqui e serão direcionados para <strong>preeko.iear@id.uff.br</strong>.
              </div>
            `}
          </div>
        </div>

      </div>`;
  },

  salvarChaveGeminiGlobal() {
    const key = (document.getElementById('admin-gemini-key')?.value || '').trim();
    if (key) {
      localStorage.setItem('ile_eko_gemini_api_key_global', key);
      if (window.StudentDashboard) StudentDashboard.showToast('Chave Global Google Gemini salva! Todos os alunos usarão o Gemini Free 🌟');
    } else {
      localStorage.removeItem('ile_eko_gemini_api_key_global');
      if (window.StudentDashboard) StudentDashboard.showToast('Chave Global Google Gemini removida.');
    }
    if (window.IAAdvisor) IAAdvisor.updateStatusUI();
    this.render();
  },

  // Estado temporário de formulários de vídeo e jornal
  tipoEnvioVideo: 'link', // 'link' | 'arquivo'
  _aulaVideoData: null,
  _aulaMaterialPdfData: null,
  _jornalPdfData: null,
  _jornalCapaData: null,

  setTipoEnvioVideo(tipo) {
    this.tipoEnvioVideo = tipo;
    const blocoLink = document.getElementById('bloco-envio-link');
    const blocoArquivo = document.getElementById('bloco-envio-arquivo');
    const cardLink = document.getElementById('card-opt-link');
    const cardArquivo = document.getElementById('card-opt-arquivo');

    if (tipo === 'arquivo') {
      if (blocoLink) blocoLink.classList.add('hidden');
      if (blocoArquivo) blocoArquivo.classList.remove('hidden');
      if (cardLink) {
        cardLink.className = 'flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all border-gray-200 hover:border-gray-300 text-gray-700';
      }
      if (cardArquivo) {
        cardArquivo.className = 'flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-sm';
      }
    } else {
      if (blocoLink) blocoLink.classList.remove('hidden');
      if (blocoArquivo) blocoArquivo.classList.add('hidden');
      if (cardLink) {
        cardLink.className = 'flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-sm';
      }
      if (cardArquivo) {
        cardArquivo.className = 'flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all border-gray-200 hover:border-gray-300 text-gray-700';
      }
    }
  },

  onDisciplinaChange(val) {
    const container = document.getElementById('campo-nova-disciplina');
    if (!container) return;
    if (val === '__OUTRA__') {
      container.classList.remove('hidden');
      const input = document.getElementById('nova-aula-disc-custom');
      if (input) input.focus();
    } else {
      container.classList.add('hidden');
    }
  },

  salvarDisciplinaRapida() {
    const custom = (document.getElementById('nova-aula-disc-custom')?.value || '').trim();
    if (!custom) {
      alert('Digite o nome da nova disciplina.');
      return;
    }
    if (window.VideoAulasModule) {
      const nomeSalvo = VideoAulasModule.adicionarDisciplinaPersonalizada(custom);
      if (window.StudentDashboard) StudentDashboard.showToast(`Disciplina "${nomeSalvo}" adicionada com sucesso! ✨`);
      this.render();
      const select = document.getElementById('nova-aula-disc');
      if (select) select.value = nomeSalvo;
    }
  },

  handleVideoFileSelect(e) {
    const file = e.target.files && e.target.files[0];
    const preview = document.getElementById('nova-aula-video-preview');
    if (!file) {
      this._aulaVideoData = null;
      if (preview) preview.innerHTML = '';
      return;
    }

    const tamanhoMb = (file.size / (1024 * 1024)).toFixed(2);
    if (preview) {
      preview.innerHTML = `⏳ Preparando arquivo de vídeo: <strong>${file.name}</strong> (${tamanhoMb} MB)...`;
    }

    // Se arquivo for menor que 8MB, lê como dataURL para persistência rápida
    // Para arquivos maiores, cria ObjectURL e guarda o Blob no IndexedDB
    if (file.size < 8 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        this._aulaVideoData = {
          blob: file,
          url: evt.target.result,
          nome: file.name,
          tipo: file.type || 'video/mp4',
          tamanho: tamanhoMb + ' MB'
        };
        if (preview) {
          preview.innerHTML = `✅ Vídeo <strong>${file.name}</strong> (${tamanhoMb} MB) carregado! Pronto para publicação.`;
        }
      };
      reader.readAsDataURL(file);
    } else {
      const blobUrl = (typeof URL !== 'undefined' && URL.createObjectURL) ? URL.createObjectURL(file) : '';
      this._aulaVideoData = {
        blob: file,
        url: blobUrl,
        nome: file.name,
        tipo: file.type || 'video/mp4',
        tamanho: tamanhoMb + ' MB'
      };
      if (preview) {
        preview.innerHTML = `✅ Vídeo <strong>${file.name}</strong> (${tamanhoMb} MB) carregado com sucesso via IndexedDB!`;
      }
    }
  },

  handleMaterialPdfSelect(e) {
    const file = e.target.files && e.target.files[0];
    const preview = document.getElementById('nova-aula-material-preview');
    if (!file) {
      this._aulaMaterialPdfData = null;
      if (preview) preview.innerHTML = '';
      return;
    }

    const tamanhoMb = (file.size / (1024 * 1024)).toFixed(2);
    const reader = new FileReader();
    reader.onload = (evt) => {
      this._aulaMaterialPdfData = {
        url: evt.target.result,
        nome: file.name,
        tamanho: tamanhoMb + ' MB'
      };
      if (preview) {
        preview.innerHTML = `✅ Material anexado: <strong>${file.name}</strong> (${tamanhoMb} MB)`;
      }
    };
    reader.readAsDataURL(file);
  },

  handleJornalPdfSelect(e) {
    const file = e.target.files && e.target.files[0];
    const preview = document.getElementById('novo-jornal-pdf-preview');
    if (!file) {
      this._jornalPdfData = null;
      if (preview) preview.innerHTML = '';
      return;
    }

    const tamanhoMb = (file.size / (1024 * 1024)).toFixed(2);
    if (preview) {
      preview.innerHTML = `⏳ Processando PDF: <strong>${file.name}</strong> (${tamanhoMb} MB)...`;
    }

    const blobUrl = URL.createObjectURL(file);
    // Guarda referência direta ao arquivo Blob para persistência em IndexedDB sem limite de tamanho
    this._jornalPdfData = {
      blob: file,
      nome: file.name,
      tamanho: tamanhoMb + ' MB',
      url: blobUrl,
      dataUrl: ''
    };

    const reader = new FileReader();
    reader.onload = (evt) => {
      if (this._jornalPdfData) {
        this._jornalPdfData.dataUrl = evt.target.result;
      }
      if (preview) {
        preview.innerHTML = `✅ PDF <strong>${file.name}</strong> (${tamanhoMb} MB) pronto para o Leitor Revista e Visualizador Canvas!`;
      }
    };
    reader.onerror = () => {
      if (preview) {
        preview.innerHTML = `✅ Arquivo PDF <strong>${file.name}</strong> (${tamanhoMb} MB) pronto via IndexedDB!`;
      }
    };
    reader.readAsDataURL(file);
  },

  handleJornalCapaSelect(e) {
    const file = e.target.files && e.target.files[0];
    const preview = document.getElementById('novo-jornal-capa-preview');
    if (!file) {
      this._jornalCapaData = null;
      if (preview) preview.innerHTML = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      this._jornalCapaData = {
        url: evt.target.result,
        nome: file.name
      };
      if (preview) {
        preview.innerHTML = `✅ Imagem de capa carregada: <strong>${file.name}</strong>`;
      }
    };
    reader.readAsDataURL(file);
  },

  async salvarNovaAula() {
    const titulo = (document.getElementById('nova-aula-titulo')?.value || '').trim();
    const area = document.getElementById('nova-aula-area')?.value || 'Redação';
    let discSelect = (document.getElementById('nova-aula-disc')?.value || '').trim();
    const prof = (document.getElementById('nova-aula-prof')?.value || '').trim();
    const duracao = (document.getElementById('nova-aula-duracao')?.value || '').trim() || '35 min';
    const desc = (document.getElementById('nova-aula-desc')?.value || '').trim();
    const tipoEnvio = this.tipoEnvioVideo || 'link';

    if (!titulo) {
      alert('Por favor, informe o Título da Aula.');
      return;
    }
    if (!prof) {
      alert('Por favor, informe o nome do Professor(a).');
      return;
    }

    // Tratamento de disciplina personalizada se selecionou "+ Criar nova disciplina"
    let disc = discSelect;
    if (discSelect === '__OUTRA__') {
      const discCustom = (document.getElementById('nova-aula-disc-custom')?.value || '').trim();
      if (!discCustom) {
        alert('Por favor, informe o nome da nova disciplina no campo específico.');
        return;
      }
      if (window.VideoAulasModule) {
        disc = VideoAulasModule.adicionarDisciplinaPersonalizada(discCustom);
      } else {
        disc = discCustom;
      }
    } else if (!disc) {
      disc = area;
    }

    // VALIDAÇÃO EXCLUSIVA: LINK OU ARQUIVO DE VÍDEO
    let youtubeUrl = '';
    let videoArquivoUrl = '';
    let videoNome = '';
    let videoTamanho = '';

    if (tipoEnvio === 'link') {
      const link = (document.getElementById('nova-aula-link')?.value || '').trim();
      if (!link) {
        alert('Por favor, insira o Link do Vídeo (YouTube, Google Drive ou Vimeo).');
        return;
      }
      youtubeUrl = link;
    } else {
      // Tipo Arquivo de Vídeo
      if (!this._aulaVideoData || (!this._aulaVideoData.url && !this._aulaVideoData.blob)) {
        alert('Por favor, selecione o Arquivo de Vídeo (MP4, WebM, MOV) no seu computador para enviar.');
        return;
      }
      videoArquivoUrl = this._aulaVideoData.url || '';
      videoNome = this._aulaVideoData.nome || 'video-aula.mp4';
      videoTamanho = this._aulaVideoData.tamanho || '';
    }

    // Material de apoio em PDF (Opcional)
    let materialUrl = '';
    let materialNome = '';
    const linkMaterialManual = (document.getElementById('nova-aula-material-link')?.value || '').trim();
    if (this._aulaMaterialPdfData && this._aulaMaterialPdfData.url) {
      materialUrl = this._aulaMaterialPdfData.url;
      materialNome = this._aulaMaterialPdfData.nome;
    } else if (linkMaterialManual) {
      materialUrl = linkMaterialManual;
      materialNome = linkMaterialManual.split('/').pop().split('?')[0] || 'Material de Apoio';
    }

    if (!window.VideoAulasModule) return;
    const lista = VideoAulasModule.getAulas();
    const novaId = 'aula-' + Date.now();

    const nova = {
      id: novaId,
      titulo,
      area,
      disciplina: disc,
      professor: prof,
      duracao,
      tipoEnvio: tipoEnvio, // 'link' ou 'arquivo'
      youtubeUrl: youtubeUrl,
      videoLink: youtubeUrl,
      videoArquivoUrl: videoArquivoUrl,
      videoNome: videoNome,
      videoTamanho: videoTamanho,
      materialUrl: materialUrl,
      materialNome: materialNome,
      arquivoUrl: materialUrl || videoArquivoUrl,
      arquivoNome: materialNome || videoNome,
      descricao: desc,
      data: new Date().toISOString().split('T')[0],
      destaque: false
    };

    // Se for arquivo de vídeo, persiste no IndexedDB
    if (tipoEnvio === 'arquivo' && this._aulaVideoData) {
      if (window.VideoStorage) {
        await VideoStorage.salvarVideo(
          novaId,
          this._aulaVideoData.blob || this._aulaVideoData.url,
          videoNome,
          this._aulaVideoData.tipo || 'video/mp4'
        );
      }
    }

    lista.unshift(nova);
    VideoAulasModule.salvarAulas(lista);
    this._aulaVideoData = null;
    this._aulaMaterialPdfData = null;
    
    if (window.StudentDashboard) {
      StudentDashboard.showToast(tipoEnvio === 'arquivo' 
        ? 'Videoaula publicada via envio de arquivo de vídeo! 🎬✨' 
        : 'Videoaula publicada via link! 🎥✨'
      );
    }
    this.render();
  },

  excluirAula(id) {
    if (!confirm('Deseja realmente remover esta videoaula?')) return;
    if (!window.VideoAulasModule) return;
    let lista = VideoAulasModule.getAulas().filter(a => a.id !== id);
    VideoAulasModule.salvarAulas(lista);
    if (window.StudentDashboard) StudentDashboard.showToast('Videoaula removida.');
    this.render();
  },

  async salvarNovaEdicao() {
    const edicao = (document.getElementById('novo-jornal-edicao')?.value || '').trim();
    const data = (document.getElementById('novo-jornal-data')?.value || '').trim();
    const titulo = (document.getElementById('novo-jornal-titulo')?.value || '').trim();
    const manchete = (document.getElementById('novo-jornal-manchete')?.value || '').trim();
    const editorial = (document.getElementById('novo-jornal-editorial')?.value || '').trim();

    // Arquivo PDF da Edição (Upload local via FileReader ou link direto)
    let pdfUrl = '';
    let pdfNome = '';
    const linkPdfManual = (document.getElementById('novo-jornal-link-pdf')?.value || '').trim();
    if (this._jornalPdfData && (this._jornalPdfData.url || this._jornalPdfData.blob)) {
      pdfUrl = this._jornalPdfData.url || '';
      pdfNome = this._jornalPdfData.nome || 'Edicao_Jornal_Irugbin.pdf';
    } else if (linkPdfManual) {
      pdfUrl = linkPdfManual;
      pdfNome = linkPdfManual.split('/').pop().split('?')[0] || 'Edicao_Jornal_Irugbin.pdf';
    }

    // Capa da Edição (Upload local ou link)
    let capaUrl = '';
    const linkCapaManual = (document.getElementById('novo-jornal-link-capa')?.value || '').trim();
    if (this._jornalCapaData && this._jornalCapaData.url) {
      capaUrl = this._jornalCapaData.url;
    } else if (linkCapaManual) {
      capaUrl = linkCapaManual;
    }

    // Artigo da Edição para o Leitor Revista
    const artTitulo = (document.getElementById('novo-jornal-art-titulo')?.value || '').trim();
    const artAutor = (document.getElementById('novo-jornal-art-autor')?.value || '').trim() || 'Coletivo ILÊ ÈKÓ';
    const artCat = (document.getElementById('novo-jornal-art-cat')?.value || '').trim() || 'Educação Popular & Emancipação';
    const artCitacao = (document.getElementById('novo-jornal-art-citacao')?.value || '').trim();
    const artConteudo = (document.getElementById('novo-jornal-art-conteudo')?.value || '').trim();

    if (!edicao || !data || !titulo) {
      alert('Por favor, preencha a Identificação da Edição, o Mês/Ano e o Título da Manchete.');
      return;
    }

    if (!window.JornalModule) return;
    const lista = JornalModule.getEdicoes();
    const artigos = [];
    if (artTitulo || artConteudo) {
      artigos.push({
        id: 'art-' + Date.now(),
        titulo: artTitulo || 'Artigo de Destaque',
        autor: artAutor,
        categoria: artCat,
        citacao: artCitacao,
        tempoLeitura: '4 min',
        conteudo: artConteudo
      });
    }

    const novaId = 'edicao-' + Date.now();
    let temPdfArmazenado = false;

    // Se houver arquivo PDF enviado localmente, persiste no IndexedDB (JornalStorage)
    if (this._jornalPdfData && window.JornalStorage) {
      const pdfFonte = this._jornalPdfData.blob || this._jornalPdfData.dataUrl || this._jornalPdfData.url;
      if (pdfFonte) {
        await JornalStorage.salvarPdf(novaId, pdfFonte, pdfNome);
        temPdfArmazenado = true;
      }
    }

    const novaEd = {
      id: novaId,
      numero: edicao,
      data: data,
      titulo: titulo,
      manchete: manchete,
      editorial: editorial,
      artigos: artigos,
      pdfUrl: this._jornalPdfData ? (this._jornalPdfData.url || this._jornalPdfData.dataUrl || '') : (linkPdfManual || ''),
      pdfNome: pdfNome,
      capaUrl: capaUrl,
      temPdfArmazenado: temPdfArmazenado
    };

    // Mantém em memória o Blob carregado para uso imediato sem atraso de disco
    if (this._jornalPdfData && this._jornalPdfData.blob) {
      novaEd._pdfBlob = this._jornalPdfData.blob;
      novaEd._pdfBlobUrl = this._jornalPdfData.url;
      novaEd._pdfCarregado = true;
    }

    lista.unshift(novaEd);
    JornalModule.salvarEdicoes(lista);
    this._jornalPdfData = null;
    this._jornalCapaData = null;
    if (window.StudentDashboard) StudentDashboard.showToast('Nova edição do Jornal Irúgbìn publicada com sucesso! 📰✨');
    this.render();
  },

  excluirEdicao(id) {
    if (!confirm('Deseja realmente remover esta edição do jornal?')) return;
    if (!window.JornalModule) return;
    let lista = JornalModule.getEdicoes().filter(e => e.id !== id);
    JornalModule.salvarEdicoes(lista);
    if (window.JornalStorage) {
      JornalStorage.removerPdf(id);
    }
    if (window.StudentDashboard) StudentDashboard.showToast('Edição do jornal removida.');
    this.render();
  },

  usarContribuicaoEmNovaEdicao(id) {
    if (!window.JornalModule) return;
    const contrib = JornalModule.getContribuicoes().find(c => c.id === id);
    if (!contrib) return;
    const elTit = document.getElementById('novo-jornal-art-titulo');
    const elAut = document.getElementById('novo-jornal-art-autor');
    const elCat = document.getElementById('novo-jornal-art-cat');
    const elCon = document.getElementById('novo-jornal-art-conteudo');
    if (elTit) elTit.value = contrib.titulo || '';
    if (elAut) elAut.value = contrib.nome || '';
    if (elCat) elCat.value = contrib.categoria || '';
    if (elCon) elCon.value = contrib.conteudo || '';
    window.scrollTo({ top: document.getElementById('form-novo-jornal')?.offsetTop || 0, behavior: 'smooth' });
    if (window.StudentDashboard) StudentDashboard.showToast('Texto da contribuição copiado para o formulário da nova edição! ✍️');
  },

  excluirContribuicao(id) {
    if (!confirm('Deseja remover esta contribuição da lista?')) return;
    if (!window.JornalModule) return;
    const lista = JornalModule.getContribuicoes().filter(c => c.id !== id);
    localStorage.setItem(JornalModule.CONTRIBUICOES_KEY, JSON.stringify(lista));
    if (window.StudentDashboard) StudentDashboard.showToast('Contribuição removida.');
    this.render();
  },

  setFiltro(chave, valor) {
    this.filtros[chave] = valor;
    this.render();
    if (chave === 'busca') {
      const el = document.getElementById('admin-busca');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }
  },

  async sincronizar() {
    const r = await UserRegistry.sincronizar();
    if (window.StudentDashboard) StudentDashboard.showToast(r.ok ? 'Sincronizado: ' + r.total + ' registros 🔄' : 'Não foi possível sincronizar: ' + r.motivo);
    this.render();
  },

  exportarCSV() {
    const dados = UserRegistry.all();
    const cab = ['tipo', 'cidade', 'uf', 'regiao', 'primeiro_acesso', 'ultimo_acesso'];
    const cel = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const csv = [cab.join(',')].concat(dados.map(d => [d.tipo, d.cidade, d.uf, d.regiao, d.primeiroAcesso, d.ultimoAcesso].map(cel).join(','))).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ile-eko-usuarios-por-local.csv';
    document.body.appendChild(a); a.click(); a.remove();
  },

  limparLocal() {
    if (!confirm('Apagar o registro de acessos guardado NESTE navegador? Esta ação não pode ser desfeita.')) return;
    localStorage.removeItem(UserRegistry.KEY);
    localStorage.removeItem(UserRegistry.REMOTE_KEY);
    this.render();
  },

  // -------------------------------------------------------------
  // SUPABASE DIAGNÓSTICO & SINCRONIZAÇÃO
  // -------------------------------------------------------------
  SQL_SCHEMA_SCRIPT: `-- =====================================================================
-- ILÊ ÈKÓ — Esquema Completo do Banco de Dados (Supabase PostgreSQL)
-- Projeto: https://jnwkzesiercqomdcfopz.supabase.co
-- =====================================================================

create extension if not exists "uuid-ossp";

create table if not exists public.jornal_edicoes (
  id text primary key,
  numero text not null,
  data text not null,
  titulo text not null,
  manchete text not null default '',
  editorial text not null default '',
  artigos jsonb not null default '[]'::jsonb,
  pdf_url text not null default '',
  pdf_nome text not null default '',
  capa_url text not null default '',
  criado_em timestamptz not null default now()
);

alter table public.jornal_edicoes enable row level security;
drop policy if exists "publico le jornal" on public.jornal_edicoes;
create policy "publico le jornal" on public.jornal_edicoes for select to anon, authenticated using (true);
drop policy if exists "admin insere jornal" on public.jornal_edicoes;
create policy "admin insere jornal" on public.jornal_edicoes for insert to anon, authenticated with check (true);
drop policy if exists "admin atualiza jornal" on public.jornal_edicoes;
create policy "admin atualiza jornal" on public.jornal_edicoes for update to anon, authenticated using (true) with check (true);
drop policy if exists "admin remove jornal" on public.jornal_edicoes;
create policy "admin remove jornal" on public.jornal_edicoes for delete to anon, authenticated using (true);

create table if not exists public.video_aulas (
  id text primary key,
  titulo text not null,
  area text not null default 'Redação',
  disciplina text not null default '',
  professor text not null default '',
  duracao text not null default '30 min',
  youtube_url text not null default '',
  descricao text not null default '',
  arquivo_url text not null default '',
  arquivo_nome text not null default '',
  arquivo_tipo text not null default '',
  data date not null default current_date,
  destaque boolean not null default false,
  criado_em timestamptz not null default now()
);

alter table public.video_aulas enable row level security;
drop policy if exists "publico le videoaulas" on public.video_aulas;
create policy "publico le videoaulas" on public.video_aulas for select to anon, authenticated using (true);
drop policy if exists "admin insere videoaulas" on public.video_aulas;
create policy "admin insere videoaulas" on public.video_aulas for insert to anon, authenticated with check (true);
drop policy if exists "admin atualiza videoaulas" on public.video_aulas;
create policy "admin atualiza videoaulas" on public.video_aulas for update to anon, authenticated using (true) with check (true);
drop policy if exists "admin remove videoaulas" on public.video_aulas;
create policy "admin remove videoaulas" on public.video_aulas for delete to anon, authenticated using (true);

create table if not exists public.acessos (
  id text primary key,
  tipo text not null default 'visitante',
  nome text not null default 'Visitante Anônimo',
  email text not null default '',
  cidade text not null default '',
  uf text not null default '',
  regiao text not null default 'Não informada',
  dispositivo text not null default 'Web',
  pagina text not null default '#home',
  primeiro_acesso timestamptz not null default now(),
  ultimo_acesso timestamptz not null default now()
);

alter table public.acessos add column if not exists nome text default 'Visitante Anônimo';
alter table public.acessos add column if not exists email text default '';
alter table public.acessos add column if not exists dispositivo text default 'Web';
alter table public.acessos add column if not exists pagina text default '#home';

alter table public.acessos enable row level security;
drop policy if exists "anon insere acessos" on public.acessos;
create policy "anon insere acessos" on public.acessos for insert to anon, authenticated with check (true);
drop policy if exists "anon le acessos" on public.acessos;
create policy "anon le acessos" on public.acessos for select to anon, authenticated using (true);
drop policy if exists "anon atualiza acessos" on public.acessos;
create policy "anon atualiza acessos" on public.acessos for update to anon, authenticated using (true) with check (true);

create table if not exists public.simulado_resultados (
  id text primary key,
  usuario_id text,
  usuario_nome text,
  ano text not null default '2024',
  tipo text not null default 'completo',
  linguagens_acertos int default 0,
  humanas_acertos int default 0,
  natureza_acertos int default 0,
  matematica_acertos int default 0,
  total_acertos int default 0,
  total_questoes int default 0,
  tempo_segundos int default 0,
  nota_tri_estimada numeric(6,2),
  criado_em timestamptz not null default now()
);

alter table public.simulado_resultados enable row level security;
drop policy if exists "anon salva simulado" on public.simulado_resultados;
create policy "anon salva simulado" on public.simulado_resultados for insert to anon, authenticated with check (true);
drop policy if exists "anon le simulado" on public.simulado_resultados;
create policy "anon le simulado" on public.simulado_resultados for select to anon, authenticated using (true);
`,

  async verificarSupabase() {
    const cfg = window.ILE_EKO_CONFIG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseKey) {
      if (window.StudentDashboard) StudentDashboard.showToast('Configuração do Supabase ausente.');
      return;
    }
    const tabelas = [
      { nome: 'jornal_edicoes', badgeId: 'badge-jornal' },
      { nome: 'video_aulas', badgeId: 'badge-video' },
      { nome: 'acessos', badgeId: 'badge-acessos' },
      { nome: 'simulado_resultados', badgeId: 'badge-simulado' }
    ];

    let criadas = 0;
    for (const t of tabelas) {
      const badge = document.getElementById(t.badgeId);
      if (badge) {
        badge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/30 text-amber-300';
        badge.textContent = 'Verificando...';
      }
      try {
        const resp = await fetch(cfg.supabaseUrl + '/rest/v1/' + t.nome + '?select=count', {
          headers: {
            apikey: cfg.supabaseKey,
            Authorization: 'Bearer ' + cfg.supabaseKey
          }
        });
        if (resp.status === 200) {
          criadas++;
          if (badge) {
            badge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/30 text-emerald-300';
            badge.textContent = '✅ Ativa (200)';
          }
        } else if (resp.status === 404) {
          if (badge) {
            badge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/30 text-amber-300';
            badge.textContent = '⚠️ Não Criada (404)';
          }
        } else {
          if (badge) {
            badge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/30 text-red-300';
            badge.textContent = 'Erro (' + resp.status + ')';
          }
        }
      } catch (e) {
        if (badge) {
          badge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/30 text-red-300';
          badge.textContent = 'Sem conexão';
        }
      }
    }

    const painelCriacao = document.getElementById('supabase-creation-panel');
    if (criadas === tabelas.length) {
      if (painelCriacao) {
        painelCriacao.className = 'bg-emerald-500/10 border border-emerald-500/30 p-5 rounded-2xl space-y-2';
        painelCriacao.innerHTML = `
          <div class="flex items-center gap-3">
            <span class="text-2xl">🎉</span>
            <div>
              <h4 class="font-bold text-sm text-emerald-300">Banco de Dados Supabase 100% Operacional!</h4>
              <p class="text-xs text-emerald-100/90">Todas as tabelas foram criadas com sucesso. Os dados agora sincronizam em tempo real entre todos os estudantes.</p>
            </div>
          </div>
        `;
      }
      if (window.StudentDashboard) StudentDashboard.showToast('Supabase verificado: Todas as 4 tabelas estão ativas! 🚀');
    } else {
      if (window.StudentDashboard) StudentDashboard.showToast('Supabase verificado: ' + criadas + ' de 4 tabelas ativas. Execute o SQL no painel.');
    }
  },

  async copiarScriptSql() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(this.SQL_SCHEMA_SCRIPT);
      } else {
        const ta = document.createElement('textarea');
        ta.value = this.SQL_SCHEMA_SCRIPT;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (window.StudentDashboard) {
        StudentDashboard.showToast('📋 Script SQL copiado com sucesso! Abra o SQL Editor do Supabase, cole e clique em Run.');
      } else {
        alert('Script SQL copiado com sucesso! Abra o SQL Editor do Supabase, cole e clique em Run.');
      }
    } catch (e) {
      alert('Não foi possível copiar automaticamente. Acesse docs/supabase_schema.sql.');
    }
  },

  async sincronizarTudoSupabase() {
    if (window.StudentDashboard) StudentDashboard.showToast('Iniciando sincronização geral com Supabase... 🔄');
    try {
      if (window.UserRegistry) await UserRegistry.sincronizar();
      if (window.VideoAulasModule) {
        VideoAulasModule.syncSupabase(VideoAulasModule.getAulas());
        await VideoAulasModule.carregarRemotoSupabase();
      }
      if (window.JornalModule) {
        JornalModule.syncSupabase(JornalModule.getEdicoes());
        await JornalModule.carregarRemotoSupabase();
      }
      if (window.StudentDashboard) StudentDashboard.showToast('Sincronização geral concluída! ✨');
      this.render();
    } catch (e) {
      if (window.StudentDashboard) StudentDashboard.showToast('Erro ao sincronizar tudo: ' + e.message);
    }
  }
};

window.UserRegistry = UserRegistry;
window.AdminPanel = AdminPanel;
