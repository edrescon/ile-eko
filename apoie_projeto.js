// =============================================================
// MÓDULO DE APOIO E COLABORAÇÃO COMUNITÁRIA — ILÊ ÈKÓ
// Núcleo Ilê Èkó IEAR/UFF & UNEafro Brasil
// Chave Pix Oficial: preeko.iear@id.uff.br
// =============================================================

const ApoieModule = {
  CHAVE_PIX: 'preeko.iear@id.uff.br',
  BANNER_IMG: 'assets/apoie-ile-eko.jpg',

  copiarChavePix() {
    const chave = this.CHAVE_PIX;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(chave).then(() => {
        this.notificarCopia();
      }).catch(() => {
        this.fallbackCopiar(chave);
      });
    } else {
      this.fallbackCopiar(chave);
    }
  },

  fallbackCopiar(texto) {
    const textarea = document.createElement('textarea');
    textarea.value = texto;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      this.notificarCopia();
    } catch (err) {
      prompt('Copie a chave Pix abaixo:', texto);
    }
    document.body.removeChild(textarea);
  },

  notificarCopia() {
    if (window.StudentDashboard && typeof StudentDashboard.showToast === 'function') {
      StudentDashboard.showToast('✅ Chave Pix copiada com sucesso: preeko.iear@id.uff.br');
    } else {
      const banner = document.createElement('div');
      banner.className = 'fixed bottom-6 right-6 z-50 bg-emerald-900 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-2xl border border-emerald-500 animate-bounce flex items-center gap-2';
      banner.innerHTML = '<span>✅</span> <span>Chave Pix copiada: <strong>preeko.iear@id.uff.br</strong></span>';
      document.body.appendChild(banner);
      setTimeout(() => banner.remove(), 4000);
    }
  },

  compartilharWhatsApp() {
    const texto = encodeURIComponent(
      '✊ *Apoie o Pré-Vestibular Social ILÊ ÈKÓ!*\n\n' +
      'Ajude a continuar construindo sonhos através da educação popular e garantir uma alimentação saudável para nossos estudantes!\n\n' +
      '🌱 *Núcleo Ilê Èkó IEAR/UFF & UNEafro Brasil*\n' +
      '🔑 *Chave Pix (E-mail):* preeko.iear@id.uff.br\n\n' +
      'Qualquer valor faz a diferença na permanência de jovens negros e de escolas públicas no caminho até a universidade pública! 🎓❤️'
    );
    window.open(`https://api.whatsapp.com/send?text=${texto}`, '_blank');
  },

  abrirModal() {
    let modal = document.getElementById('apoie-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'apoie-modal';
      document.body.appendChild(modal);
    }

    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn';
    modal.innerHTML = `
      <div class="bg-gray-900 text-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-amber-500/40 flex flex-col max-h-[92vh]">
        
        <!-- Topo do Modal -->
        <div class="p-4 sm:p-5 flex items-center justify-between border-b border-gray-800 bg-gradient-to-r from-red-950 via-gray-900 to-amber-950">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-bold shadow">❤️</span>
            <div>
              <h3 class="font-black text-sm sm:text-base text-white">Apoie o Pré-Vestibular Social ILÊ ÈKÓ</h3>
              <p class="text-[11px] text-amber-300 font-medium">Núcleo IEAR/UFF & UNEafro Brasil</p>
            </div>
          </div>
          <button onclick="ApoieModule.fecharModal()" class="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 text-lg font-bold" aria-label="Fechar Modal">✕</button>
        </div>

        <!-- Conteúdo do Modal com Scroll -->
        <div class="p-5 sm:p-6 overflow-y-auto space-y-5 bg-gray-900">
          
          <!-- Imagem do Cartaz Oficial com Opção de Ampliar -->
          <div class="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-lg bg-black group text-center">
            <img src="${this.BANNER_IMG}" alt="Cartaz Oficial: Apoie o Pré-Vestibular ILÊ ÈKÓ" class="w-full max-h-[380px] object-contain mx-auto" />
            <div class="absolute bottom-2 right-2">
              <a href="${this.BANNER_IMG}" target="_blank" class="px-3 py-1.5 rounded-xl bg-black/80 text-white text-[11px] font-bold hover:bg-black transition-all flex items-center gap-1 border border-white/20">
                <span>🔍 Abrir em Alta Resolução</span>
              </a>
            </div>
          </div>

          <!-- Mensagem Central -->
          <div class="bg-gradient-to-br from-red-950/60 to-amber-950/60 p-4 rounded-2xl border border-amber-500/30 space-y-2">
            <p class="text-xs sm:text-sm text-amber-100 font-semibold leading-relaxed text-center">
              "Ajude a continuar construindo sonhos através da educação popular e garantir uma alimentação saudável para nossos estudantes!"
            </p>
          </div>

          <!-- Caixa da Chave Pix & Copiar -->
          <div class="bg-gray-950 p-4 sm:p-5 rounded-2xl border border-gray-800 space-y-3">
            <div class="flex items-center justify-between text-xs text-gray-400 font-bold">
              <span>🔑 CHAVE PIX OFICIAL (E-MAIL):</span>
              <span class="text-emerald-400 flex items-center gap-1">✓ Verificada UFF</span>
            </div>
            
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-gray-900 rounded-xl border border-gray-700">
              <code class="font-mono text-sm sm:text-base font-black text-amber-300 break-all select-all">${this.CHAVE_PIX}</code>
              <button onclick="ApoieModule.copiarChavePix()" class="btn bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs px-4 py-2 rounded-lg shadow whitespace-nowrap flex items-center justify-center gap-1.5 transition-transform hover:scale-105">
                <span>📋</span> <span>Copiar Chave Pix</span>
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-400 pt-1">
              <div class="flex items-center gap-1.5">
                <span class="text-emerald-400">🍎</span>
                <span>Alimentação e lanche aos sábados</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="text-amber-400">📚</span>
                <span>Apostilas e materiais didáticos</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="text-blue-400">🚌</span>
                <span>Auxílio permanência e transporte</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="text-purple-400">✊</span>
                <span>100% Voluntário e comunitário</span>
              </div>
            </div>
          </div>

          <!-- Botões de Ação -->
          <div class="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button onclick="ApoieModule.copiarChavePix()" class="btn bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs py-3 px-6 rounded-xl shadow w-full sm:flex-1 text-center flex items-center justify-center gap-2">
              <span>📋</span> Copiar Chave Pix Agora
            </button>
            <button onclick="ApoieModule.compartilharWhatsApp()" class="btn bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs py-3 px-5 rounded-xl shadow w-full sm:w-auto flex items-center justify-center gap-2">
              <span>💬</span> Compartilhar no WhatsApp
            </button>
          </div>

        </div>
      </div>
    `;
  },

  fecharModal() {
    const modal = document.getElementById('apoie-modal');
    if (modal) modal.remove();
  },

  renderView() {
    const container = document.getElementById('apoie-content-container');
    if (!container) return;

    container.innerHTML = `
      <div class="space-y-8 animate-fadeIn max-w-5xl mx-auto">
        
        <!-- Banner Principal da Campanha -->
        <div class="relative bg-gradient-to-br from-red-950 via-gray-900 to-amber-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden border border-amber-500/30">
          <div class="relative z-10 max-w-3xl space-y-4">
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/40 text-red-200 text-xs font-black uppercase tracking-wider border border-red-500/40">
              <span>❤️ Campanha de Solidariedade Comunitária</span>
              <span>•</span>
              <span>Educação Popular</span>
            </div>
            
            <h1 class="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight">
              Apoie o Pré-Vestibular Social ILÊ ÈKÓ!
            </h1>
            
            <p class="text-base sm:text-lg text-amber-100 font-semibold leading-relaxed">
              Ajude a continuar construindo sonhos através da educação popular e garantir uma alimentação saudável para nossos estudantes!
            </p>

            <div class="pt-2 flex flex-wrap items-center gap-3">
              <span class="px-3 py-1 bg-white/10 rounded-xl text-xs font-bold text-emerald-300 border border-white/10">
                🌱 Núcleo Ilê Èkó IEAR / UFF
              </span>
              <span class="px-3 py-1 bg-white/10 rounded-xl text-xs font-bold text-amber-300 border border-white/10">
                ✊ UNEafro Brasil
              </span>
              <span class="px-3 py-1 bg-white/10 rounded-xl text-xs font-bold text-red-300 border border-white/10">
                🏛️ Angra dos Reis / RJ
              </span>
            </div>
          </div>
        </div>

        <!-- Grade de Destaque: Cartaz Oficial + Caixa de Doação Pix -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Coluna 1: Cartaz Oficial com Alunos e Professores (5 colunas) -->
          <div class="lg:col-span-5 bg-white p-4 sm:p-5 rounded-3xl border border-gray-200 shadow-md space-y-3">
            <div class="relative rounded-2xl overflow-hidden border border-gray-200 shadow-inner group">
              <img src="${this.BANNER_IMG}" alt="Cartaz Oficial ILÊ ÈKÓ — Núcleo IEAR/UFF e UNEafro" class="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300" />
              <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button onclick="ApoieModule.abrirModal()" class="px-4 py-2 rounded-xl bg-black/80 text-white text-xs font-bold shadow flex items-center gap-1.5">
                  <span>🔍</span> Ampliar Cartaz Completo
                </button>
              </div>
            </div>
            <div class="p-2 text-center">
              <span class="text-xs text-gray-500 font-medium">Turma presencial de estudantes e educadores populares do Núcleo Ilê Èkó IEAR/UFF em parceria com UNEafro Brasil.</span>
            </div>
          </div>

          <!-- Coluna 2: Como Ajudar & Caixa Interativa do Pix (7 colunas) -->
          <div class="lg:col-span-7 space-y-6">
            
            <!-- Box Principal Pix -->
            <div class="bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white p-6 sm:p-8 rounded-3xl border-2 border-emerald-500/40 shadow-xl space-y-6">
              
              <div class="flex items-center justify-between flex-wrap gap-2 border-b border-gray-800 pb-4">
                <div class="flex items-center gap-2.5">
                  <span class="text-3xl">📱</span>
                  <div>
                    <h3 class="font-black text-xl text-white">Chave Pix Oficial da Coordenação</h3>
                    <span class="text-xs text-emerald-400 font-bold">Transferência instantânea em qualquer banco ou aplicativo</span>
                  </div>
                </div>
                <span class="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-[11px] font-black uppercase tracking-wider rounded-lg border border-emerald-500/30">
                  E-mail Oficial UFF
                </span>
              </div>

              <!-- Campo de Copiar Chave -->
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-300 uppercase tracking-wider block">Chave Pix (E-mail):</label>
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-3 bg-black/60 rounded-2xl border border-emerald-500/30">
                  <input type="text" readonly value="${this.CHAVE_PIX}" class="bg-transparent text-amber-300 font-mono font-black text-base sm:text-lg w-full outline-none select-all px-2" />
                  <button onclick="ApoieModule.copiarChavePix()" class="btn bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs px-5 py-3 rounded-xl shadow whitespace-nowrap flex items-center justify-center gap-1.5 transition-transform hover:scale-105">
                    <span>📋</span> <span>Copiar Chave</span>
                  </button>
                </div>
              </div>

              <!-- QR Code & Instruções Rápidas -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div class="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1.5">
                  <span class="text-xs font-black text-amber-300 uppercase block">1. Abra o App do seu Banco</span>
                  <p class="text-xs text-gray-300 leading-relaxed">
                    Acesse a opção <strong>Pix</strong> > <strong>Pagar com Chave</strong> e escolha o tipo <strong>E-mail</strong>.
                  </p>
                </div>

                <div class="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1.5">
                  <span class="text-xs font-black text-amber-300 uppercase block">2. Cole a Chave Oficial</span>
                  <p class="text-xs text-gray-300 leading-relaxed">
                    Cole <strong>preeko.iear@id.uff.br</strong> e confirme o envio de qualquer valor solidário.
                  </p>
                </div>
              </div>

              <!-- Compartilhar no WhatsApp -->
              <div class="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button onclick="ApoieModule.copiarChavePix()" class="btn bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs py-3.5 px-6 rounded-xl shadow w-full sm:flex-1 text-center flex items-center justify-center gap-2 transition-all">
                  <span>📋</span> Copiar Chave Pix: preeko.iear@id.uff.br
                </button>
                <button onclick="ApoieModule.compartilharWhatsApp()" class="btn bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3.5 px-5 rounded-xl shadow w-full sm:w-auto flex items-center justify-center gap-2 transition-all">
                  <span>💬</span> Divulgar no WhatsApp
                </button>
              </div>

            </div>

            <!-- Para onde vai a sua colaboração? -->
            <div class="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
              <div class="flex items-center gap-2">
                <span class="text-2xl">🌱</span>
                <h3 class="text-xl font-black text-gray-900">Como Sua Contribuição Mantém o Projeto Ativo:</h3>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div class="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 space-y-2">
                  <span class="text-2xl">🍎</span>
                  <h4 class="font-extrabold text-xs text-emerald-950 uppercase tracking-wider">Alimentação Saudável</h4>
                  <p class="text-xs text-gray-700 leading-relaxed">
                    Muitos estudantes passam o sábado inteiro nas aulas presenciais. Garantir lanche nutritivo é fundamental para a concentração e permanência.
                  </p>
                </div>

                <div class="p-4 bg-amber-50/60 rounded-2xl border border-amber-100 space-y-2">
                  <span class="text-2xl">📚</span>
                  <h4 class="font-extrabold text-xs text-amber-950 uppercase tracking-wider">Material Didático</h4>
                  <p class="text-xs text-gray-700 leading-relaxed">
                    Impressão de apostilas, listas de exercícios do ENEM, redações para correção e guias de orientação acadêmica e profissional.
                  </p>
                </div>

                <div class="p-4 bg-purple-50/60 rounded-2xl border border-purple-100 space-y-2">
                  <span class="text-2xl">✊</span>
                  <h4 class="font-extrabold text-xs text-purple-950 uppercase tracking-wider">Educação Antirracista</h4>
                  <p class="text-xs text-gray-700 leading-relaxed">
                    Fortalecimento do núcleo popular comunitário em Angra dos Reis em parceria com o Instituto de Educação da UFF e a UNEafro Brasil.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    `;
  }
};

window.ApoieModule = ApoieModule;
