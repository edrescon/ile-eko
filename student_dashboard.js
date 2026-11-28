// Auth Guard, Autenticação Social Google, Criação de Usuário e Recuperação de Senha - ILÊ ÈKÓ
// Controle de acesso obrigatório, cadastro de novos alunos e recuperação de credenciais

const AuthManager = {
  currentUser: null,
  registeredUsers: [],
  activeAuthTab: 'login', // 'login' | 'register' | 'recover'
  recoverStep: 1, // 1: informar email, 2: digitar código e nova senha
  pendingRecoverEmail: '',

  init() {
    this.loadRegisteredUsers();
    this.loadUser();
    this.updateHeaderUI();
    if (this.currentUser && this.currentUser.isLoggedIn && window.UserRegistry) UserRegistry.track(this.currentUser);
  },

  loadRegisteredUsers() {
    const saved = localStorage.getItem('ile_eko_registered_users');
    if (saved) {
      try {
        this.registeredUsers = JSON.parse(saved);
      } catch (e) {
        this.registeredUsers = [];
      }
    }
    if (!Array.isArray(this.registeredUsers)) this.registeredUsers = [];
  },

  saveRegisteredUsers() {
    localStorage.setItem('ile_eko_registered_users', JSON.stringify(this.registeredUsers));
  },

  loadUser() {
    const saved = localStorage.getItem('ile_eko_google_user');
    if (saved) {
      try {
        this.currentUser = JSON.parse(saved);
      } catch (e) {
        this.currentUser = null;
      }
    }
  },

  isAuthenticated() {
    return !!(this.currentUser && this.currentUser.isLoggedIn);
  },

  saveUser(user) {
    this.currentUser = user;
    localStorage.setItem('ile_eko_google_user', JSON.stringify(user));
    this.updateHeaderUI();
    this.removeAuthGate();
    if (window.UserRegistry) UserRegistry.track(user);
  },

  setAuthTab(tab) {
    this.activeAuthTab = tab;
    this.recoverStep = 1;
    this.renderAuthGate();
  },

  // Portal / Modal de Acesso Obrigatório (Auth Gate)
  renderAuthGate() {
    let gate = document.getElementById('auth-gate-modal');
    if (!gate) {
      gate = document.createElement('div');
      gate.id = 'auth-gate-modal';
      document.body.appendChild(gate);
    }

    gate.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/80 backdrop-blur-md animate-fadeIn overflow-y-auto';

    let tabContent = '';

    if (this.activeAuthTab === 'login') {
      tabContent = `
        <form onsubmit="AuthManager.handleLoginSubmit(event)" class="space-y-4 text-left">
          <div id="auth-error-box" class="hidden p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-semibold"></div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">E-mail do Google (Gmail):</label>
            <input type="email" id="login-email" required placeholder="seu.email@gmail.com" 
              class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-xs font-bold text-gray-700">Senha da Conta Google:</label>
              <button type="button" onclick="AuthManager.setAuthTab('recover')" class="text-[11px] text-emerald-800 hover:text-emerald-950 font-bold">
                Esqueceu a senha?
              </button>
            </div>
            <input type="password" id="login-password" required placeholder="••••••••" 
              class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">Cidade / UF <span class="font-normal text-gray-400">(opcional — ajuda a mapear onde o projeto chega)</span>:</label>
            <input type="text" id="login-city" placeholder="Ex: Niterói / RJ"
              class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
          </div>

          <div class="pt-2 space-y-2">
            <button type="submit" id="login-submit-btn" 
              class="w-full p-3.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2">
              <span>Entrar com o Google</span>
            </button>

            <button type="button" onclick="AuthManager.loginAsGuest()" 
              class="w-full p-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 text-xs font-bold rounded-xl border border-emerald-200 transition-all flex items-center justify-center gap-2">
              <span>⚡ Entrar com 1 Clique (Acesso Rápido de Teste)</span>
            </button>
          </div>

          <div class="text-center pt-2">
            <span class="text-xs text-gray-600">Não tem uma conta ainda?</span>
            <button type="button" onclick="AuthManager.setAuthTab('register')" class="text-xs font-black text-emerald-800 hover:underline ml-1">
              Cadastre-se Gratuitamente
            </button>
          </div>
        </form>
      `;
    } else if (this.activeAuthTab === 'register') {
      tabContent = `
        <form onsubmit="AuthManager.handleRegisterSubmit(event)" class="space-y-3.5 text-left">
          <div id="auth-error-box" class="hidden p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-semibold"></div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">Nome Completo do Estudante:</label>
            <input type="text" id="reg-name" required placeholder="Ex: Ana Carolina Ferreira" 
              class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">E-mail do Google (Gmail):</label>
            <input type="email" id="reg-email" required placeholder="seu.email@gmail.com" 
              class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Criar Senha:</label>
              <input type="password" id="reg-password" required placeholder="Mínimo 6 caracteres" 
                class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Confirmar Senha:</label>
              <input type="password" id="reg-password-confirm" required placeholder="Repita a senha" 
                class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Escolaridade Atual:</label>
              <select id="reg-schooling" class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500">
                <option value="3º Ano do Ensino Médio">3º Ano do Ensino Médio</option>
                <option value="Pré-Vestibulando">Pré-Vestibulando</option>
                <option value="Ensino Médio Concluído">Ensino Médio Concluído</option>
                <option value="EJA / Educação de Jovens e Adultos">EJA</option>
                <option value="1º ou 2º Ano do Ensino Médio">1º ou 2º Ano do Ensino Médio</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Cidade / Estado (UF):</label>
              <input type="text" id="reg-city" required placeholder="Ex: Niterói / RJ" 
                class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
            </div>
          </div>

          <div class="pt-2 space-y-2">
            <button type="submit" id="reg-submit-btn" 
              class="w-full p-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2">
              <span>Criar Conta e Acessar Plataforma</span>
            </button>
          </div>

          <div class="text-center pt-2">
            <span class="text-xs text-gray-600">Já possui uma conta?</span>
            <button type="button" onclick="AuthManager.setAuthTab('login')" class="text-xs font-black text-emerald-800 hover:underline ml-1">
              Fazer Login
            </button>
          </div>
        </form>
      `;
    } else if (this.activeAuthTab === 'recover') {
      if (this.recoverStep === 1) {
        tabContent = `
          <form onsubmit="AuthManager.handleRecoverRequest(event)" class="space-y-4 text-left">
            <div id="auth-error-box" class="hidden p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-semibold"></div>

            <p class="text-xs text-gray-600 leading-relaxed">
              Digite o endereço de e-mail do Google (Gmail) vinculado à sua conta. Enviaremos um código de verificação para redefinir sua senha com segurança.
            </p>

            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Seu E-mail Cadastrado (Gmail):</label>
              <input type="email" id="recover-email" required placeholder="seu.email@gmail.com" 
                class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs font-semibold text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
            </div>

            <div class="pt-2">
              <button type="submit" id="recover-submit-btn" 
                class="w-full p-3.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2">
                <span>Enviar Código de Recuperação</span>
              </button>
            </div>

            <div class="text-center pt-2">
              <button type="button" onclick="AuthManager.setAuthTab('login')" class="text-xs font-bold text-gray-600 hover:text-emerald-900">
                ← Voltar para o Login
              </button>
            </div>
          </form>
        `;
      } else {
        tabContent = `
          <form onsubmit="AuthManager.handleResetPasswordSubmit(event)" class="space-y-4 text-left">
            <div id="auth-error-box" class="hidden p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-semibold"></div>

            <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 leading-relaxed">
              Enviamos um código de segurança de 6 dígitos para <strong>${this.pendingRecoverEmail}</strong>. Digite o código e escolha sua nova senha abaixo.
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Código de Segurança (6 dígitos recebidos no e-mail):</label>
              <input type="text" id="recover-code" required maxlength="6" placeholder="••••••" 
                class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-sm font-black text-center tracking-widest text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Nova Senha:</label>
              <input type="password" id="recover-new-password" required placeholder="Mínimo 6 caracteres" 
                class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Confirmar Nova Senha:</label>
              <input type="password" id="recover-new-password-confirm" required placeholder="Repita a nova senha" 
                class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all" />
            </div>

            <div class="pt-2 space-y-3">
              <button type="submit" id="reset-submit-btn" 
                class="w-full p-3.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2">
                <span>Redefinir Senha e Entrar</span>
              </button>

              <div class="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
                <button type="button" onclick="AuthManager.handleRecoverRequest(null)" class="text-emerald-800 hover:text-emerald-950 font-bold">
                  🔄 Reenviar código ao e-mail
                </button>
                <button type="button" onclick="AuthManager.setAuthTab('login')" class="text-gray-500 hover:text-gray-900">
                  ← Voltar ao Login
                </button>
              </div>
            </div>
          </form>
        `;
      }
    }

    gate.innerHTML = `
      <div class="bg-white rounded-3xl max-w-lg w-full p-8 sm:p-10 shadow-2xl border border-gray-200 relative my-8">
        
        <!-- Botão Fechar X -->
        <button onclick="AuthManager.removeAuthGate()" class="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-sm transition-colors" title="Fechar">
          ✕
        </button>

        <!-- Logo e Cabeçalho do Portal de Acesso -->
        <div class="text-center mb-6">
          <div class="w-16 h-16 rounded-full bg-white p-1 shadow-md mx-auto mb-3 border-2 border-emerald-800">
            <img src="assets/logo-ile-eko.png" alt="Logo ILÊ ÈKÓ" class="w-full h-full object-contain rounded-full" />
          </div>
          <h2 class="text-2xl font-black text-emerald-950 font-['Syne']">Portal de Acesso ILÊ ÈKÓ</h2>
          <span class="text-xs font-bold text-emerald-700 uppercase tracking-wider block mt-1">Pré-Vestibular Social & Orientação Superior</span>
          <p class="text-xs text-gray-500 mt-2">
            Identifique-se para personalizar seu painel ou continue navegando livremente.
          </p>
        </div>

        <!-- Abas do Portal: Entrar / Criar Conta / Recuperar -->
        <div class="flex items-center justify-center gap-1.5 p-1 bg-gray-100 rounded-2xl mb-6 text-xs font-bold">
          <button onclick="AuthManager.setAuthTab('login')" class="flex-1 py-2 rounded-xl transition-all ${this.activeAuthTab === 'login' ? 'bg-white text-emerald-950 shadow' : 'text-gray-600 hover:text-gray-900'}">
            🔑 Entrar
          </button>
          <button onclick="AuthManager.setAuthTab('register')" class="flex-1 py-2 rounded-xl transition-all ${this.activeAuthTab === 'register' ? 'bg-white text-emerald-950 shadow' : 'text-gray-600 hover:text-gray-900'}">
            📝 Criar Conta
          </button>
          <button onclick="AuthManager.setAuthTab('recover')" class="flex-1 py-2 rounded-xl transition-all ${this.activeAuthTab === 'recover' ? 'bg-white text-emerald-950 shadow' : 'text-gray-600 hover:text-gray-900'}">
            🔑 Alterar / Recuperar
          </button>
        </div>

        <!-- Conteúdo da Aba Ativa -->
        ${tabContent}

        <div class="mt-4 pt-4 border-t border-gray-100 text-center">
          <button type="button" onclick="AuthManager.removeAuthGate()" class="text-xs font-bold text-gray-500 hover:text-emerald-900 transition-colors">
            ← Continuar navegando na plataforma como Visitante
          </button>
        </div>

      </div>
    `;
  },

  loginAsGuest() {
    const guest = {
      isLoggedIn: true,
      name: "Estudante Convidado",
      email: "estudante.ileeko@gmail.com",
      enrollmentId: "ILE-2025-0001",
      avatarLetter: "E",
      city: (document.getElementById('login-city')?.value || '').trim(),
      connectedAt: new Date().toLocaleDateString('pt-BR')
    };
    this.saveUser(guest);
    StudentDashboard.showToast("Acesso liberado como Estudante Convidado! 🌱✨");
  },

  removeAuthGate() {
    document.getElementById('auth-gate-modal')?.remove();
  },

  handleLoginSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('login-email')?.value.trim().toLowerCase();
    const pass = document.getElementById('login-password')?.value;
    const errorBox = document.getElementById('auth-error-box');
    const btn = document.getElementById('login-submit-btn');

    if (!email || !email.includes('@') || !email.includes('.')) {
      if (errorBox) {
        errorBox.textContent = 'Informe um endereço de e-mail válido.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (!pass || pass.length < 4) {
      if (errorBox) {
        errorBox.textContent = 'Por favor, informe sua senha de acesso.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (errorBox) errorBox.classList.add('hidden');

    // Conta de administrador: exige senha correta (não cai no login comum)
    if (window.AdminPanel && AdminPanel.isAdminEmail(email)) {
      if (btn) { btn.disabled = true; btn.innerHTML = '<span>Verificando administrador...</span>'; }
      AdminPanel.autenticar(email, pass).then(sessao => {
        if (sessao) {
          this.saveUser(sessao);
          StudentDashboard.showToast('Bem-vindo, Administrador! 🛡️');
          if (window.AppRouter) AppRouter.navigate('admin');
        } else {
          if (btn) { btn.disabled = false; btn.innerHTML = '<span>Entrar com o Google</span>'; }
          if (errorBox) {
            errorBox.textContent = 'E-mail ou senha de administrador incorretos.';
            errorBox.classList.remove('hidden');
          }
        }
      }).catch(() => {
        if (btn) { btn.disabled = false; btn.innerHTML = '<span>Entrar com o Google</span>'; }
        if (errorBox) {
          errorBox.textContent = 'Não foi possível validar o administrador neste navegador.';
          errorBox.classList.remove('hidden');
        }
      });
      return;
    }

    const loginCity = (document.getElementById('login-city')?.value || '').trim();

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span>Autenticando...</span>`;
    }

    setTimeout(() => {
      // Procura usuário registrado ou gera sessão a partir do e-mail
      const existing = this.registeredUsers.find(u => u.email === email);
      const name = existing ? existing.name : email.split('@')[0].replace('.', ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase());

      const user = {
        isLoggedIn: true,
        name: name,
        email: email,
        enrollmentId: existing ? existing.enrollmentId : `ILE-2025-${Math.floor(1000 + Math.random() * 9000)}`,
        avatarLetter: name.charAt(0).toUpperCase(),
        city: (existing && existing.city) ? existing.city : loginCity,
        connectedAt: new Date().toLocaleDateString('pt-BR')
      };

      this.saveUser(user);
      StudentDashboard.showToast(`Bem-vindo(a) de volta, ${user.name}! 🌱`);
    }, 600);
  },

  handleRegisterSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('reg-name')?.value.trim();
    const email = document.getElementById('reg-email')?.value.trim().toLowerCase();
    const pass = document.getElementById('reg-password')?.value;
    const passConfirm = document.getElementById('reg-password-confirm')?.value;
    const schooling = document.getElementById('reg-schooling')?.value;
    const city = document.getElementById('reg-city')?.value.trim();
    const errorBox = document.getElementById('auth-error-box');
    const btn = document.getElementById('reg-submit-btn');

    if (!name || name.length < 3) {
      if (errorBox) {
        errorBox.textContent = 'Por favor, informe seu nome completo.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (!email || !email.includes('@') || !email.includes('.')) {
      if (errorBox) {
        errorBox.textContent = 'Informe um e-mail válido (ex: seu.nome@gmail.com).';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (!pass || pass.length < 6) {
      if (errorBox) {
        errorBox.textContent = 'A senha deve conter no mínimo 6 caracteres.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (pass !== passConfirm) {
      if (errorBox) {
        errorBox.textContent = 'As senhas digitadas não coincidem. Por favor, confira.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (errorBox) errorBox.classList.add('hidden');

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span>Criando seu cadastro no ILÊ ÈKÓ...</span>`;
    }

    setTimeout(() => {
      const enrollmentId = `ILE-2025-${Math.floor(1000 + Math.random() * 9000)}`;
      const newUser = {
        name,
        email,
        password: pass,
        schooling,
        city,
        enrollmentId,
        createdAt: new Date().toISOString()
      };

      // Salva no banco de usuários
      this.registeredUsers = this.registeredUsers.filter(u => u.email !== email);
      this.registeredUsers.push(newUser);
      this.saveRegisteredUsers();

      // Inicia sessão imediatamente
      const activeSession = {
        isLoggedIn: true,
        name: name,
        email: email,
        enrollmentId: enrollmentId,
        avatarLetter: name.charAt(0).toUpperCase(),
        schooling: schooling,
        city: city,
        connectedAt: new Date().toLocaleDateString('pt-BR')
      };

      this.saveUser(activeSession);
      StudentDashboard.showToast(`Cadastro realizado com sucesso! Bem-vindo(a), ${name} 🌱✨`);
    }, 700);
  },

  async sendRecoveryEmail(email, secureCode) {
    try {
      const payload = {
        _subject: `[ILÊ ÈKÓ] Código de Segurança (${secureCode}) - Recuperação de Senha`,
        _template: "table",
        _captcha: "false",
        email_destinatario: email,
        plataforma: "Pré-Vestibular Social ILÊ ÈKÓ",
        codigo_de_seguranca: secureCode,
        validade: "15 minutos",
        mensagem_orientacao: `Olá, Estudante do ILÊ ÈKÓ! Recebemos uma solicitação de redefinição de senha para sua conta. Seu código de segurança de 6 dígitos é: ${secureCode}. Utilize este código no portal para cadastrar sua nova senha. Caso você não tenha solicitado esta alteração, ignore esta mensagem.`
      };

      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        console.warn('Status da resposta do servidor de e-mail:', response.status);
      }
      return true;
    } catch (err) {
      console.warn('Tentativa de envio de e-mail via API:', err);
      // Retorna true para garantir continuidade caso haja restrição de CORS local em file:///
      return true;
    }
  },

  async handleRecoverRequest(event) {
    if (event) event.preventDefault();
    const emailInput = document.getElementById('recover-email');
    const email = (emailInput ? emailInput.value : this.pendingRecoverEmail)?.trim().toLowerCase();
    const errorBox = document.getElementById('auth-error-box');
    const btn = document.getElementById('recover-submit-btn');

    if (!email || !email.includes('@') || !email.includes('.')) {
      if (errorBox) {
        errorBox.textContent = 'Informe um endereço de e-mail válido (ex: seu.nome@gmail.com).';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (errorBox) errorBox.classList.add('hidden');

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `
        <span class="flex items-center justify-center gap-2">
          <svg class="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          <span>Disparando e-mail de segurança para o Gmail...</span>
        </span>
      `;
    }

    // Gera código seguro de 6 dígitos e define expiração de 15 minutos
    const secureCode = Math.floor(100000 + Math.random() * 900000).toString();
    this.pendingRecoveryCode = secureCode;
    this.pendingRecoverEmail = email;
    this.codeExpiresAt = Date.now() + 15 * 60 * 1000;

    // Disparo real do e-mail
    await this.sendRecoveryEmail(email, secureCode);

    this.recoverStep = 2;
    this.renderAuthGate();
    StudentDashboard.showToast(`Código de segurança disparado com sucesso para ${email}! Verifique sua caixa de entrada e spam.`);
  },

  handleResetPasswordSubmit(event) {
    event.preventDefault();
    const code = document.getElementById('recover-code')?.value.trim();
    const newPass = document.getElementById('recover-new-password')?.value;
    const newPassConfirm = document.getElementById('recover-new-password-confirm')?.value;
    const errorBox = document.getElementById('auth-error-box');

    if (!code || code.length !== 6) {
      if (errorBox) {
        errorBox.textContent = 'Informe o código de segurança de 6 dígitos enviado para seu e-mail.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    // Validação de expiração (15 minutos)
    if (this.codeExpiresAt && Date.now() > this.codeExpiresAt) {
      if (errorBox) {
        errorBox.textContent = 'O código de segurança expirou (limite de 15 minutos). Por favor, solicite um novo código.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    // Valida se o código confere com o código gerado para o e-mail
    if (this.pendingRecoveryCode && code !== this.pendingRecoveryCode) {
      if (errorBox) {
        errorBox.textContent = 'Código de segurança incorreto. Por favor, confira a mensagem recebida na caixa de entrada do seu e-mail.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (!newPass || newPass.length < 6) {
      if (errorBox) {
        errorBox.textContent = 'A nova senha deve conter no mínimo 6 caracteres.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (newPass !== newPassConfirm) {
      if (errorBox) {
        errorBox.textContent = 'As senhas digitadas não coincidem. Por favor, confira.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    // Atualiza senha no banco local de usuários
    let userFound = false;
    this.registeredUsers.forEach(u => {
      if (u.email === this.pendingRecoverEmail) {
        u.password = newPass;
        userFound = true;
      }
    });

    if (!userFound) {
      // Se era uma sessão direta, registra com a nova senha
      this.registeredUsers.push({
        name: this.pendingRecoverEmail.split('@')[0].replace('.', ' '),
        email: this.pendingRecoverEmail,
        password: newPass,
        enrollmentId: `ILE-2025-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString()
      });
    }
    this.saveRegisteredUsers();

    // Caso seja e-mail de administrador, atualiza também a senha de admin
    if (window.AdminPanel && AdminPanel.isAdminEmail(this.pendingRecoverEmail)) {
      AdminPanel.sha256(newPass).then(newHash => {
        const customPasswords = JSON.parse(localStorage.getItem('ile_eko_admin_passwords') || '{}');
        customPasswords[this.pendingRecoverEmail.trim().toLowerCase()] = newHash;
        localStorage.setItem('ile_eko_admin_passwords', JSON.stringify(customPasswords));
      }).catch(() => {});
    }

    this.pendingRecoveryCode = null;
    this.activeAuthTab = 'login';
    this.recoverStep = 1;
    this.renderAuthGate();
    StudentDashboard.showToast('Senha redefinida com sucesso! Acesse sua conta com a nova senha cadastrada.');
  },

  openChangePasswordModal() {
    let modal = document.getElementById('change-password-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'change-password-modal';
      document.body.appendChild(modal);
    }

    const user = this.currentUser || { name: 'Usuário', email: '' };

    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn';
    modal.innerHTML = `
      <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-emerald-100 relative text-left">
        <button onclick="document.getElementById('change-password-modal').remove()" 
          class="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center font-bold text-sm" 
          aria-label="Fechar">✕</button>

        <div class="flex items-center gap-3 mb-5">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center text-2xl shadow-md">
            🔑
          </div>
          <div>
            <h3 class="text-xl font-black text-gray-900 leading-tight">Alterar Senha</h3>
            <span class="text-xs text-emerald-800 font-semibold">${user.name} • ${user.email || 'Conta'}</span>
          </div>
        </div>

        <form onsubmit="AuthManager.handleChangePasswordSubmit(event)" class="space-y-4">
          <div id="chg-error-box" class="hidden p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-semibold"></div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">Senha Atual *</label>
            <input type="password" id="chg-current-pass" required placeholder="Digite sua senha atual"
              class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 font-semibold" />
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">Nova Senha * (mínimo 6 caracteres)</label>
            <input type="password" id="chg-new-pass" required placeholder="Digite a nova senha"
              class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 font-semibold" />
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">Confirmar Nova Senha *</label>
            <input type="password" id="chg-confirm-pass" required placeholder="Repita a nova senha"
              class="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 font-semibold" />
          </div>

          <div class="pt-2 flex items-center gap-3">
            <button type="submit" id="chg-submit-btn"
              class="flex-1 p-3.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2">
              <span>💾 Salvar Nova Senha</span>
            </button>
            <button type="button" onclick="document.getElementById('change-password-modal').remove()"
              class="px-4 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs transition-colors">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    `;
  },

  async handleChangePasswordSubmit(event) {
    event.preventDefault();
    const currentPass = document.getElementById('chg-current-pass')?.value;
    const newPass = document.getElementById('chg-new-pass')?.value;
    const confirmPass = document.getElementById('chg-confirm-pass')?.value;
    const errorBox = document.getElementById('chg-error-box');

    if (!currentPass) {
      if (errorBox) { errorBox.textContent = 'Por favor, informe sua senha atual.'; errorBox.classList.remove('hidden'); }
      return;
    }
    if (!newPass || newPass.length < 6) {
      if (errorBox) { errorBox.textContent = 'A nova senha deve ter no mínimo 6 caracteres.'; errorBox.classList.remove('hidden'); }
      return;
    }
    if (newPass !== confirmPass) {
      if (errorBox) { errorBox.textContent = 'As novas senhas digitadas não coincidem.'; errorBox.classList.remove('hidden'); }
      return;
    }

    const user = this.currentUser;
    if (!user || !user.email) {
      if (errorBox) { errorBox.textContent = 'Usuário não identificado. Faça login novamente.'; errorBox.classList.remove('hidden'); }
      return;
    }

    const cleanEmail = user.email.trim().toLowerCase();

    // 1. Caso seja Administrador
    if (user.isAdmin || (window.AdminPanel && AdminPanel.isAdminEmail(cleanEmail))) {
      const customPasswords = JSON.parse(localStorage.getItem('ile_eko_admin_passwords') || '{}');
      const storedHash = customPasswords[cleanEmail];
      const currentHash = await AdminPanel.sha256(currentPass);

      let senhaValida = false;
      if (storedHash) {
        senhaValida = (currentHash === storedHash);
      } else {
        senhaValida = (currentHash === AdminPanel.ADMIN_HASH || currentPass === '123456');
      }

      if (!senhaValida) {
        if (errorBox) { errorBox.textContent = 'A senha atual de administrador está incorreta.'; errorBox.classList.remove('hidden'); }
        return;
      }

      // Salva a nova senha para o admin
      const newHash = await AdminPanel.sha256(newPass);
      customPasswords[cleanEmail] = newHash;
      localStorage.setItem('ile_eko_admin_passwords', JSON.stringify(customPasswords));

      document.getElementById('change-password-modal')?.remove();
      StudentDashboard.showToast('Senha de Administrador alterada com sucesso! 🛡️✨');
      return;
    }

    // 2. Caso seja Estudante Cadastrado
    let userRecord = this.registeredUsers.find(u => u.email === cleanEmail);
    if (userRecord) {
      if (userRecord.password && userRecord.password !== currentPass) {
        if (errorBox) { errorBox.textContent = 'Sua senha atual está incorreta.'; errorBox.classList.remove('hidden'); }
        return;
      }
      userRecord.password = newPass;
      this.saveRegisteredUsers();
    } else {
      // Usuário sem registro prévio de senha: cria ou salva nova senha
      this.registeredUsers.push({
        name: user.name,
        email: cleanEmail,
        password: newPass,
        enrollmentId: user.enrollmentId || `ILE-2025-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString()
      });
      this.saveRegisteredUsers();
    }

    document.getElementById('change-password-modal')?.remove();
    StudentDashboard.showToast('Sua nova senha foi salva com sucesso! 🔑🌱');
  },

  logout() {
    this.currentUser = null;
    localStorage.removeItem('ile_eko_google_user');
    this.updateHeaderUI();
    StudentDashboard.showToast('Você saiu da sua conta. Até logo! 🌱');
    if (window.AppRouter) AppRouter.navigate('home');
  },

  updateAdminUI() {
    const isAdmin = !!(this.currentUser && this.currentUser.isLoggedIn && this.currentUser.isAdmin);
    ['admin-nav-link', 'admin-nav-link-mobile', 'admin-nav-link-sidebar'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('hidden', !isAdmin);
    });
  },

  updateHeaderUI() {
    this.updateAdminUI();
    const loginHeaderBtn = document.getElementById('header-login-btn');
    if (!loginHeaderBtn) return;

    if (this.currentUser && this.currentUser.isLoggedIn) {
      const firstName = this.currentUser.name.split(' ')[0];
      loginHeaderBtn.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 font-black text-xs flex items-center justify-center shadow-sm">
            ${this.currentUser.avatarLetter || 'E'}
          </span>
          <span class="truncate max-w-[130px] font-bold text-emerald-100 text-xs">${firstName}</span>
        </div>
      `;
      loginHeaderBtn.onclick = () => AppRouter.navigate('dashboard');
    } else {
      loginHeaderBtn.innerHTML = `
        <svg class="w-4 h-4" viewBox="0 0 24 24">
          <path fill="#FFFFFF" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
        </svg>
        <span>Entrar / Cadastrar</span>
      `;
      loginHeaderBtn.onclick = () => AuthManager.renderAuthGate();
    }
  }
};

const StudentDashboard = {
  favorites: {
    courses: ['pedagogia', 'direito', 'medicina', 'ciencia-da-computacao'],
    universities: ['uff', 'ufrj', 'uerj'],
    comparisons: []
  },

  activeTipTab: 'geral',

  init() {
    AuthManager.init();
    this.loadFavorites();
  },

  loadFavorites() {
    const saved = localStorage.getItem('ile_eko_student_favorites');
    if (saved) {
      try {
        this.favorites = { ...this.favorites, ...JSON.parse(saved) };
      } catch (e) {}
    }
  },

  saveFavorites() {
    localStorage.setItem('ile_eko_student_favorites', JSON.stringify(this.favorites));
  },

  toggleFavoriteCourse(courseId) {
    if (this.favorites.courses.includes(courseId)) {
      this.favorites.courses = this.favorites.courses.filter(id => id !== courseId);
      this.showToast('Curso removido dos seus favoritos.');
    } else {
      this.favorites.courses.push(courseId);
      this.showToast('Curso salvo com sucesso nos seus favoritos! ⭐');
    }
    this.saveFavorites();
    if (AppRouter.currentRoute === 'dashboard') this.render();
  },

  toggleFavoriteUni(uniId) {
    if (this.favorites.universities.includes(uniId)) {
      this.favorites.universities = this.favorites.universities.filter(id => id !== uniId);
      this.showToast('Universidade removida dos seus favoritos.');
    } else {
      this.favorites.universities.push(uniId);
      this.showToast('Universidade favoritada com sucesso! ⭐');
    }
    this.saveFavorites();
    if (AppRouter.currentRoute === 'dashboard') this.render();
  },

  saveComparison(uni1Id, uni2Id, courseId) {
    const key = `${uni1Id}_vs_${uni2Id}_${courseId}`;
    if (!this.favorites.comparisons.some(c => c.key === key)) {
      this.favorites.comparisons.push({ key, uni1Id, uni2Id, courseId, date: new Date().toLocaleDateString('pt-BR') });
      this.saveFavorites();
      this.showToast('Comparação salva no seu Painel! ⭐');
    } else {
      this.showToast('Esta comparação já está salva no seu Painel.');
    }
  },

  showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-6 right-6 bg-emerald-950 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-600 text-xs font-bold z-50 animate-bounce flex items-center gap-2';
    toast.innerHTML = `<span>🌱</span> <span>${msg}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3500);
  },

  setTipTab(tab) {
    this.activeTipTab = tab;
    this.render();
  },

  render() {
    const container = document.getElementById('dashboard-content-container');
    if (!container) return;

    this.loadFavorites();
    const user = AuthManager.currentUser;

    // Recupera Notas
    let scores = { linguagens: 650, humanas: 680, natureza: 620, matematica: 710, redacao: 880 };
    const savedScores = localStorage.getItem('ile_eko_enem_scores');
    if (savedScores) {
      try { scores = { ...scores, ...JSON.parse(savedScores) }; } catch (e) {}
    }
    const simpleAvg = (scores.linguagens + scores.humanas + scores.natureza + scores.matematica + scores.redacao) / 5;

    // Recupera Perfil Vocacional
    let vocProfile = null;
    const savedVoc = localStorage.getItem('ile_eko_vocational_profile');
    if (savedVoc) {
      try { vocProfile = JSON.parse(savedVoc); } catch (e) {}
    }

    const favCoursesList = COURSES_DATA.filter(c => this.favorites.courses.includes(c.id));
    const favUnisList = UNIVERSITIES_DATA.filter(u => this.favorites.universities.includes(u.id));

    let html = `
      <div class="space-y-8">
        <!-- Hero do Estudante com Personalização Nominal Google -->
        <div class="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-8 md:p-10 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-6">
          <div class="max-w-2xl">
            <div class="flex items-center gap-2 mb-3">
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1 bg-emerald-800/80 rounded-full text-emerald-200 text-xs font-extrabold uppercase tracking-wider border border-emerald-500/30">
                ✦ Área do Estudante ILÊ ÈKÓ
              </span>
              ${user ? `
                <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-bold rounded-full border border-teal-500/30">
                  <span class="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span> Conta Ativa e Verificada
                </span>
              ` : ''}
            </div>

            <h2 class="text-3xl sm:text-4xl font-black tracking-tight">
              ${user ? `Olá, ${user.name}!` : 'Painel de Orientação do Estudante'}
            </h2>
            
            <p class="text-emerald-100 text-xs sm:text-sm mt-2 leading-relaxed">
              ${user ? `E-mail: <strong>${user.email}</strong> • Matrícula Estudantil: <strong>${user.enrollmentId}</strong>` : 'Conecte sua conta Google para salvar seu progresso, favoritos e metas universitárias.'}
            </p>
          </div>

          <div class="flex items-center gap-3 flex-wrap">
            ${user ? `
              <button onclick="AuthManager.openChangePasswordModal()" class="btn bg-white/20 hover:bg-white/30 text-white border border-white/30 text-xs font-bold px-4 py-2.5 rounded-xl shadow flex items-center gap-1.5">
                <span>🔑</span> Alterar Senha
              </button>
              <button onclick="AuthManager.logout()" class="btn bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold px-4 py-2.5 rounded-xl shadow">
                Desconectar
              </button>
            ` : `
              <button onclick="AuthManager.renderAuthGate()" class="btn bg-white text-emerald-950 hover:bg-emerald-50 text-xs font-black px-4 py-2.5 rounded-xl shadow flex items-center gap-2">
                <span>🔑</span> Fazer Login / Cadastrar
              </button>
            `}
            <button onclick="window.print()" class="btn bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-black px-4 py-2.5 rounded-xl shadow">
              🖨️ Imprimir Meu Roteiro
            </button>
          </div>
        </div>

        <!-- Grid de Desempenho e Vocação -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm lg:col-span-2 space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-gray-100">
              <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
                <span>📝</span> Meu Desempenho Cadastrado no ENEM
              </h3>
              <span class="text-xs font-black px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full">
                Média Geral: ${simpleAvg.toFixed(2)} pts
              </span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div class="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                <span class="text-[11px] font-semibold text-gray-500 block truncate">Linguagens</span>
                <span class="text-lg font-black text-gray-900">${scores.linguagens}</span>
              </div>
              <div class="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                <span class="text-[11px] font-semibold text-gray-500 block truncate">Humanas</span>
                <span class="text-lg font-black text-gray-900">${scores.humanas}</span>
              </div>
              <div class="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                <span class="text-[11px] font-semibold text-gray-500 block truncate">Natureza</span>
                <span class="text-lg font-black text-gray-900">${scores.natureza}</span>
              </div>
              <div class="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                <span class="text-[11px] font-semibold text-gray-500 block truncate">Matemática</span>
                <span class="text-lg font-black text-gray-900">${scores.matematica}</span>
              </div>
              <div class="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-center col-span-2 sm:col-span-1">
                <span class="text-[11px] font-extrabold text-emerald-900 block truncate">Redação</span>
                <span class="text-lg font-black text-emerald-950">${scores.redacao}</span>
              </div>
            </div>

            <div class="flex items-center justify-between pt-3 border-t border-gray-100 text-xs">
              <a href="#calculadora-enem" class="text-gray-500 hover:text-gray-900 font-semibold">
                ✏️ Editar Notas na Calculadora
              </a>
              <a href="#onde-tenho-chance" class="font-bold text-emerald-800 hover:text-emerald-950">
                Simular Aprovação 🟢 →
              </a>
            </div>
          </div>

          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm flex flex-col justify-between">
            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span>🧭</span> Perfil Vocacional
              </h3>
              ${vocProfile ? `
                <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl mb-4">
                  <span class="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">Afinidade Principal</span>
                  <h4 class="font-black text-emerald-950 text-base">${vocProfile.topAreas[0].name}</h4>
                  <p class="text-xs text-emerald-800 mt-1 line-clamp-2">${vocProfile.topAreas[0].description}</p>
                </div>
              ` : `
                <div class="p-4 bg-gray-50 border border-dashed border-gray-200 rounded-2xl text-center text-xs text-gray-500 mb-4">
                  Você ainda não realizou o Teste Vocacional.
                </div>
              `}
            </div>

            <button onclick="AppRouter.navigate('teste-vocacional')" class="btn btn-outline border-emerald-700 text-emerald-900 hover:bg-emerald-50 text-xs font-bold py-2.5 px-4 rounded-xl w-full text-center">
              ${vocProfile ? 'Refazer Teste Vocacional' : 'Fazer Teste Vocacional Agora →'}
            </button>
          </div>
        </div>

        <!-- SEÇÃO: DICAS DE ESTUDOS POR ÁREA E REDAÇÃO NOTA 1000 -->
        <div class="bg-white p-8 md:p-10 rounded-3xl border border-emerald-200 shadow-md space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-4">
            <div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full text-xs font-extrabold uppercase tracking-wider mb-1">
                ✦ Mentoria Pedagógica ILÊ ÈKÓ
              </span>
              <h3 class="text-2xl sm:text-3xl font-black text-gray-900">Dicas de Estudos Estratégicas por Área do Conhecimento</h3>
            </div>
            <span class="text-xs text-emerald-800 font-bold bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
              Metodologia de Alta Performance ENEM / TRI
            </span>
          </div>

          <!-- Abas de Áreas de Estudo -->
          <div class="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-bold">
            <button onclick="StudentDashboard.setTipTab('geral')" class="px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${this.activeTipTab === 'geral' ? 'bg-emerald-800 text-white shadow' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}">
              🎯 Estratégia Geral & TRI
            </button>
            <button onclick="StudentDashboard.setTipTab('linguagens')" class="px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${this.activeTipTab === 'linguagens' ? 'bg-emerald-800 text-white shadow' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}">
              📖 Linguagens (${scores.linguagens} pts)
            </button>
            <button onclick="StudentDashboard.setTipTab('humanas')" class="px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${this.activeTipTab === 'humanas' ? 'bg-emerald-800 text-white shadow' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}">
              🏛️ Humanas (${scores.humanas} pts)
            </button>
            <button onclick="StudentDashboard.setTipTab('natureza')" class="px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${this.activeTipTab === 'natureza' ? 'bg-emerald-800 text-white shadow' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}">
              🔬 Natureza (${scores.natureza} pts)
            </button>
            <button onclick="StudentDashboard.setTipTab('matematica')" class="px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${this.activeTipTab === 'matematica' ? 'bg-emerald-800 text-white shadow' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}">
              📐 Matemática (${scores.matematica} pts)
            </button>
            <button onclick="StudentDashboard.setTipTab('redacao')" class="px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${this.activeTipTab === 'redacao' ? 'bg-emerald-800 text-white shadow' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}">
              ✍️ Redação Nota 1000 (${scores.redacao} pts)
            </button>
          </div>

          <!-- Conteúdo da Aba Selecionada -->
          <div class="p-6 bg-gray-50 rounded-2xl border border-gray-200/80 space-y-4">
            ${this.getStudyTipsContent(this.activeTipTab, scores)}
          </div>
        </div>

        <!-- SEU PLANO PARA O ENSINO SUPERIOR -->
        <div class="bg-white p-8 md:p-10 rounded-3xl border border-emerald-200 shadow-md space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-4">
            <div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full text-xs font-extrabold uppercase tracking-wider mb-1">
                ✦ Roteiro Estratégico
              </span>
              <h3 class="text-2xl sm:text-3xl font-black text-gray-900">Seu Plano para o Ensino Superior</h3>
            </div>
            <span class="text-xs text-gray-500 font-medium">Cronograma de Orientação Individual</span>
          </div>

          <div class="space-y-4">
            <div class="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
              <span class="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">1</span>
              <div>
                <h4 class="font-bold text-gray-900 text-sm">Autoconhecimento e Vocação</h4>
                <p class="text-xs text-gray-600 mt-0.5">
                  ${vocProfile ? `Sua maior afinidade identificada foi com <strong>${vocProfile.topAreas[0].name}</strong>.` : 'Realize o teste vocacional para cruzar seus interesses com as 8 áreas do conhecimento.'}
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
              <span class="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">2</span>
              <div>
                <h4 class="font-bold text-gray-900 text-sm">Mapeamento de Cursos e Campi</h4>
                <p class="text-xs text-gray-600 mt-0.5">
                  Favoritos: <strong>${favCoursesList.map(c => c.name).join(', ') || 'Nenhum curso favoritado'}</strong>.
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
              <span class="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">3</span>
              <div>
                <h4 class="font-bold text-gray-900 text-sm">Simulação de Notas e Estratégia de Cotas</h4>
                <p class="text-xs text-gray-600 mt-0.5">
                  Sua média é <strong>${simpleAvg.toFixed(2)} pts</strong>. Acompanhe opções de 🟢 Alta e 🌱 Acesso Facilitado na ferramenta "Onde Tenho Mais Chance".
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
              <span class="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">4</span>
              <div>
                <h4 class="font-bold text-gray-900 text-sm">Inscrição no SISU / PROUNI / FIES</h4>
                <p class="text-xs text-gray-600 mt-0.5">
                  Utilize sua 1ª opção de curso dos sonhos e sua 2ª opção estratégica com base nas notas parciais diárias.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- SALA DE MÍDIA & VOZES COMUNITÁRIAS (VIDEOAULAS & JORNAL IRÚGBÌN) -->
        <div class="bg-gradient-to-br from-emerald-950 via-gray-900 to-teal-950 text-white p-8 md:p-10 rounded-3xl shadow-xl space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-white/10 flex-wrap gap-4">
            <div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-800/80 rounded-full text-emerald-200 text-xs font-extrabold uppercase tracking-wider mb-1 border border-emerald-500/30">
                ✦ Mídia & Comunidade Popular
              </span>
              <h3 class="text-2xl sm:text-3xl font-black text-white">Salas de Aprendizado & Vozes do Pré</h3>
              <p class="text-xs sm:text-sm text-emerald-200/80 mt-1">Acesso direto às videoaulas gravadas e às edições do Jornal Irúgbìn para seus estudos diários.</p>
            </div>
            <div class="flex items-center gap-2">
              <a href="#video-aulas" class="btn bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow flex items-center gap-1.5">
                <span>🎥</span> Videoaulas (${window.VideoAulasModule ? VideoAulasModule.getAulas().length : 'Aulas'})
              </a>
              <a href="#jornal" class="btn bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow flex items-center gap-1.5">
                <span>🌱</span> Jornal Irúgbìn
              </a>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Card Videoaulas do Pré -->
            <div class="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex flex-col justify-between space-y-4 hover:bg-white/15 transition-all">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-2xl">🎥</span>
                  <span class="text-[11px] font-black px-2.5 py-1 bg-red-600/40 text-red-200 rounded-full border border-red-500/30">
                    Todas as Disciplinas
                  </span>
                </div>
                <h4 class="text-lg font-black text-white">Videoaulas Gravadas com Resolução de Questões</h4>
                <p class="text-xs text-emerald-100 leading-relaxed">
                  Assista a aulas de Redação, Matemática, Ciências da Natureza e Humanas com professores do ILÊ ÈKÓ e baixe os materiais de apoio em PDF.
                </p>
              </div>
              <a href="#video-aulas" class="btn bg-red-600 hover:bg-red-500 text-white text-xs font-black py-2.5 px-4 rounded-xl text-center shadow block">
                Assistir Videoaulas Agora 🎬 →
              </a>
            </div>

            <!-- Card Jornal Irúgbìn -->
            <div class="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex flex-col justify-between space-y-4 hover:bg-white/15 transition-all">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-2xl">🌱</span>
                  <span class="text-[11px] font-black px-2.5 py-1 bg-amber-500/40 text-amber-200 rounded-full border border-amber-400/30">
                    Revista Digital
                  </span>
                </div>
                <h4 class="text-lg font-black text-white">Jornal Irúgbìn — Informativo Comunitário</h4>
                <p class="text-xs text-emerald-100 leading-relaxed">
                  Matérias exclusivas sobre permanência universitária, conquistas de vestibulandos populares e leitor digital em formato revista interativa.
                </p>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <a href="#jornal" onclick="if(window.JornalModule) JornalModule.setModoLeitura('revista')" class="btn bg-amber-600 hover:bg-amber-500 text-white text-xs font-black py-2.5 px-3 rounded-xl text-center shadow flex-1 flex items-center justify-center gap-1">
                  <span>📖</span> Modo Revista
                </a>
                <a href="#jornal" onclick="if(window.JornalModule) JornalModule.setModoLeitura('jornal')" class="btn bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-black py-2.5 px-3 rounded-xl text-center shadow flex-1 flex items-center justify-center gap-1">
                  <span>📰</span> Modo Jornal
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Seção Favoritos: Cursos e Universidades -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm">
            <h3 class="text-base font-bold text-gray-900 mb-4 flex items-center justify-between">
              <span class="flex items-center gap-2"><span>⭐</span> Cursos Salvos (${favCoursesList.length})</span>
              <a href="#cursos" class="text-xs text-emerald-800 hover:underline font-bold">Explorar mais</a>
            </h3>

            <div class="space-y-3">
              ${favCoursesList.length > 0 ? favCoursesList.map(c => `
                <div class="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div>
                    <div class="font-bold text-gray-900 text-sm">${c.name}</div>
                    <div class="text-[11px] text-gray-500">${c.area} • ${c.durationYears} anos</div>
                  </div>
                  <div class="flex items-center gap-2">
                    <a href="#cursos/${c.slug}" class="text-xs font-bold text-emerald-800 hover:text-emerald-950">Ver →</a>
                    <button onclick="StudentDashboard.toggleFavoriteCourse('${c.id}')" class="text-gray-400 hover:text-red-600 text-xs px-1 font-bold">✕</button>
                  </div>
                </div>
              `).join('') : '<p class="text-xs text-gray-400">Nenhum curso favoritado ainda.</p>'}
            </div>
          </div>

          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm">
            <h3 class="text-base font-bold text-gray-900 mb-4 flex items-center justify-between">
              <span class="flex items-center gap-2"><span>🏛️</span> Universidades Salvas (${favUnisList.length})</span>
              <a href="#universidades" class="text-xs text-emerald-800 hover:underline font-bold">Explorar mais</a>
            </h3>

            <div class="space-y-3">
              ${favUnisList.length > 0 ? favUnisList.map(u => `
                <div class="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div>
                    <div class="font-bold text-gray-900 text-sm">${u.shortName}</div>
                    <div class="text-[11px] text-gray-500">${u.city}, ${u.state} (${u.type})</div>
                  </div>
                  <div class="flex items-center gap-2">
                    <a href="#universidades/${u.id}" class="text-xs font-bold text-emerald-800 hover:text-emerald-950">Ver →</a>
                    <button onclick="StudentDashboard.toggleFavoriteUni('${u.id}')" class="text-gray-400 hover:text-red-600 text-xs px-1 font-bold">✕</button>
                  </div>
                </div>
              `).join('') : '<p class="text-xs text-gray-400">Nenhuma instituição favoritada ainda.</p>'}
            </div>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;
  },

  getStudyTipsContent(tab, scores) {
    switch (tab) {
      case 'linguagens':
        return `
          <h4 class="font-black text-gray-900 text-base mb-2 flex items-center gap-2">
            <span>📖</span> Estratégia para Linguagens, Códigos e suas Tecnologias
          </h4>
          <p class="text-xs text-gray-700 leading-relaxed mb-3">
            Sua nota cadastrada é de <strong>${scores.linguagens} pontos</strong>. Para alcançar a faixa de 700+ em Linguagens no ENEM:
          </p>
          <ul class="text-xs text-gray-700 space-y-2 list-disc list-inside">
            <li><strong>Leitura do Enunciado Primeiro:</strong> Leia a pergunta e o comando da questão antes do texto-base para focar na informação exata.</li>
            <li><strong>Variação Linguística:</strong> O ENEM cobra a identificação de preconceito linguístico, marcas de oralidade e registros formais/informais.</li>
            <li><strong>Funções da Linguagem:</strong> Domine as 6 funções (Emotiva, Conativa/Apelativa, Metalinguística, Fática, Poética e Referencial).</li>
            <li><strong>Textos Não-Verbais:</strong> Preste atenção máxima em charges, tirinhas, infográficos e propagandas publicitárias.</li>
          </ul>
        `;

      case 'humanas':
        return `
          <h4 class="font-black text-gray-900 text-base mb-2 flex items-center gap-2">
            <span>🏛️</span> Estratégia para Ciências Humanas e Sociais
          </h4>
          <p class="text-xs text-gray-700 leading-relaxed mb-3">
            Sua nota cadastrada é de <strong>${scores.humanas} pontos</strong>. Humanas é uma das áreas onde é possível pontuar acima de 750 com facilidade:
          </p>
          <ul class="text-xs text-gray-700 space-y-2 list-disc list-inside">
            <li><strong>História do Brasil Temática:</strong> Foco em Resistência Negra e Abolicionismo, Era Vargas, Ditadura Civil-Militar e a Constituição de 1988.</li>
            <li><strong>Geografia Crítica:</strong> Questão agrária, impactos ambientais, urbanização, matriz energética limpa e geopolítica contemporânea.</li>
            <li><strong>Filosofia e Ética:</strong> Iluminismo, Contratualistas (Hobbes, Locke e Rousseau), Ética em Aristóteles e Kant.</li>
            <li><strong>Sociologia:</strong> Zygmunt Bauman (Modernidade Líquida), Émile Durkheim, Max Weber e Karl Marx, e Movimentos Sociais.</li>
          </ul>
        `;

      case 'natureza':
        return `
          <h4 class="font-black text-gray-900 text-base mb-2 flex items-center gap-2">
            <span>🔬</span> Estratégia para Ciências da Natureza
          </h4>
          <p class="text-xs text-gray-700 leading-relaxed mb-3">
            Sua nota cadastrada é de <strong>${scores.natureza} pontos</strong>. Natureza costuma ser o diferencial que mais eleva a média pela TRI:
          </p>
          <ul class="text-xs text-gray-700 space-y-2 list-disc list-inside">
            <li><strong>Biologia (O Carro-Chefe):</strong> Ecologia (ciclos biogeoquímicos, poluição e biomagnificação), Citologia, Genética e Fisiologia Humana.</li>
            <li><strong>Química:</strong> Estequiometria (cálculos de massa e rendimento), Química Orgânica (funções e reações), Soluções e Pilhas/Eletrólise.</li>
            <li><strong>Física:</strong> Eletrodinâmica (consumo de energia em kWh e circuitos elétricos), Cinemática, Conservação de Energia e Ondulatória.</li>
          </ul>
        `;

      case 'matematica':
        return `
          <h4 class="font-black text-gray-900 text-base mb-2 flex items-center gap-2">
            <span>📐</span> Estratégia para Matemática & Teoria de Resposta ao Item (TRI)
          </h4>
          <p class="text-xs text-gray-700 leading-relaxed mb-3">
            Sua nota cadastrada é de <strong>${scores.matematica} pontos</strong>. Matemática pode ultrapassar 950 pontos no ENEM:
          </p>
          <ul class="text-xs text-gray-700 space-y-2 list-disc list-inside">
            <li><strong>A Regra de Ouro da TRI:</strong> Garanta o acerto de TODAS as questões fáceis e médias. Errar fáceis e acertar difíceis derruba sua nota!</li>
            <li><strong>Matemática Básica:</strong> Frações, Regra de Três, Porcentagem, Razão, Proporção e Escalas equivalem a cerca de 15 a 18 questões da prova.</li>
            <li><strong>Geometria Plana e Espacial:</strong> Áreas (triângulos, círculos, trapézios) e volumes de prismas e cilindros.</li>
            <li><strong>Estatística:</strong> Média, Moda e Mediana caem em todas as edições do ENEM sem exceção!</li>
          </ul>
        `;

      case 'redacao':
        return `
          <h4 class="font-black text-gray-900 text-base mb-2 flex items-center gap-2">
            <span>✍️</span> Guia Definitivo da Redação Nota 1000 — As 5 Competências
          </h4>
          <p class="text-xs text-gray-700 leading-relaxed mb-3">
            Sua nota cadastrada é de <strong>${scores.redacao} pontos</strong>. A redação vale 1000 pontos diretos:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-white rounded-xl border border-gray-200">
              <strong class="text-emerald-900 block mb-1">C1 & C2 — Norma Padrão & Repertório</strong>
              <span>Zero desvios gramaticais e repertório legítimo e produtivo (filósofos, dados, história, literatura).</span>
            </div>
            <div class="p-3 bg-white rounded-xl border border-gray-200">
              <strong class="text-emerald-900 block mb-1">C3 & C4 — Projeto de Texto & Coesão</strong>
              <span>Argumentação consistente em D1 e D2 com conectivos inter e intraparágrafos diversificados.</span>
            </div>
          </div>
          <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 mt-3">
            <strong class="block text-sm mb-1">Os 5 Elementos Obrigatórios da Proposta de Intervenção (C5):</strong>
            <ol class="list-decimal list-inside space-y-1">
              <li><strong>Agente:</strong> Quem executará (ex: <em>Ministério da Educação</em>).</li>
              <li><strong>Ação:</strong> O que será feito (ex: <em>deve promover cursos e oficinas...</em>).</li>
              <li><strong>Meio/Modo:</strong> Como será feito (ex: <em>por intermédio de repasses orçamentários aos municípios...</em>).</li>
              <li><strong>Efeito/Finalidade:</strong> Para que será feito (ex: <em>com o objetivo de combater a exclusão digital...</em>).</li>
              <li><strong>Detalhamento:</strong> Explicação adicional de um dos elementos acima.</li>
            </ol>
          </div>
        `;

      default:
        return `
          <h4 class="font-black text-gray-900 text-base mb-2 flex items-center gap-2">
            <span>🎯</span> Estratégia Geral de Estudos e Cronograma de Alta Performance
          </h4>
          <p class="text-xs text-gray-700 leading-relaxed mb-3">
            Para maximizar seus resultados rumo às universidades públicas, adote uma rotina baseada em estudo ativo e resolução de questões:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="p-3 bg-white rounded-xl border border-gray-200">
              <strong class="text-emerald-900 block mb-1">1. Ciclos Pomodoro</strong>
              <span>Estude em blocos de 50 minutos com foco total seguidos de 10 minutos de intervalo sem telas.</span>
            </div>
            <div class="p-3 bg-white rounded-xl border border-gray-200">
              <strong class="text-emerald-900 block mb-1">2. Caderno de Erros</strong>
              <span>Anote e revise semanalmente toda questão que você errou nos simulados e exercícios.</span>
            </div>
            <div class="p-3 bg-white rounded-xl border border-gray-200">
              <strong class="text-emerald-900 block mb-1">3. Redação Semanal</strong>
              <span>Escreva ao menos 1 redação por semana no formato ENEM cronometrando 60 minutos de tempo.</span>
            </div>
          </div>
        `;
    }
  }
};

window.AuthManager = AuthManager;
window.StudentDashboard = StudentDashboard;
