// Calculadora de Permanência Estudantil & Bolsas PNAES - ILÊ ÈKÓ
// Estimativa de custo de vida universitário e mapeamento de auxílios e bolsas de permanência do MEC

const PermanenciaCalculator = {
  cityProfile: 'interior', // 'capital-rj' | 'capital-sp' | 'interior' | 'nordeste'
  housingType: 'republica', // 'aluguel' | 'republica' | 'alojamento'
  eatsAtRU: true,

  init() {
    this.render();
  },

  setCity(c) {
    this.cityProfile = c;
    this.render();
  },

  setHousing(h) {
    this.housingType = h;
    this.render();
  },

  setRU(ru) {
    this.eatsAtRU = ru;
    this.render();
  },

  calculateEstimates() {
    let rent = 600;
    let food = 350;
    let transport = 180;
    let supplies = 80;

    if (this.cityProfile === 'capital-sp' || this.cityProfile === 'capital-rj') {
      rent = this.housingType === 'aluguel' ? 1200 : this.housingType === 'republica' ? 700 : 0;
      food = this.eatsAtRU ? 150 : 550;
      transport = 220;
    } else if (this.cityProfile === 'interior') {
      rent = this.housingType === 'aluguel' ? 700 : this.housingType === 'republica' ? 400 : 0;
      food = this.eatsAtRU ? 120 : 420;
      transport = 120;
    } else {
      rent = this.housingType === 'aluguel' ? 600 : this.housingType === 'republica' ? 350 : 0;
      food = this.eatsAtRU ? 100 : 380;
      transport = 110;
    }

    const total = rent + food + transport + supplies;
    return { rent, food, transport, supplies, total };
  },

  render() {
    const container = document.getElementById('permanencia-container');
    if (!container) return;

    const est = this.calculateEstimates();

    let html = `
      <div class="space-y-8">
        
        <!-- Hero da Calculadora de Permanência -->
        <div class="bg-white p-6 md:p-8 rounded-3xl border border-emerald-100 shadow-sm space-y-6">
          <div class="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-gray-100">
            <div>
              <span class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider rounded-full">
                ✦ Assistência Estudantil & Direito à Permanência
              </span>
              <h3 class="text-2xl sm:text-3xl font-black text-gray-900 mt-2">Calculadora de Permanência Universitária & Bolsas PNAES</h3>
              <p class="text-xs sm:text-sm text-gray-600 mt-1">
                Entenda quanto custa morar e estudar fora e conheça todas as bolsas do Governo Federal e universidades públicas para garantir sua formatura.
              </p>
            </div>
          </div>

          <!-- Seletores de Perfil de Custo -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold">
            <div>
              <label class="block text-gray-700 mb-1.5">Localização do Campus:</label>
              <select onchange="PermanenciaCalculator.setCity(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500">
                <option value="interior" ${this.cityProfile === 'interior' ? 'selected' : ''}>Cidades do Interior / Polos Regionais</option>
                <option value="capital-rj" ${this.cityProfile === 'capital-rj' ? 'selected' : ''}>Rio de Janeiro (Capital / Região Metropolitana)</option>
                <option value="capital-sp" ${this.cityProfile === 'capital-sp' ? 'selected' : ''}>São Paulo (Capital)</option>
                <option value="nordeste" ${this.cityProfile === 'nordeste' ? 'selected' : ''}>Capitais do Nordeste / Norte / Centro-Oeste</option>
              </select>
            </div>

            <div>
              <label class="block text-gray-700 mb-1.5">Tipo de Moradia:</label>
              <select onchange="PermanenciaCalculator.setHousing(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500">
                <option value="republica" ${this.housingType === 'republica' ? 'selected' : ''}>República Estudantil (Quarto Compartilhado)</option>
                <option value="aluguel" ${this.housingType === 'aluguel' ? 'selected' : ''}>Kitnet / Aluguel Individual</option>
                <option value="alojamento" ${this.housingType === 'alojamento' ? 'selected' : ''}>Alojamento Universitário Gratuito (CEU)</option>
              </select>
            </div>

            <div>
              <label class="block text-gray-700 mb-1.5">Alimentação no Restaurante Universitário (RU)?</label>
              <select onchange="PermanenciaCalculator.setRU(this.value === 'true')" class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500">
                <option value="true" ${this.eatsAtRU ? 'selected' : ''}>Sim (Almoço/Jantar no RU a ~R$ 2,00 ou Isento)</option>
                <option value="false" ${!this.eatsAtRU ? 'selected' : ''}>Não (Mercado / Alimentação Própria)</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Resumo da Estimativa Mensal -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="card p-6 md:p-8 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <span class="text-xs font-bold text-emerald-300 uppercase tracking-wider block mb-1">Estimativa de Custo Mensal Total</span>
              <h4 class="text-4xl font-black text-white">R$ ${est.total.toFixed(0)} <span class="text-sm font-normal opacity-75">/ mês</span></h4>
              <p class="text-xs text-emerald-200 mt-2 leading-relaxed">
                Valor estimado para manter-se com dignidade durante a graduação.
              </p>
            </div>

            <div class="pt-6 border-t border-emerald-800/80 space-y-2 text-xs">
              <div class="flex justify-between">
                <span class="opacity-80">🏠 Moradia:</span>
                <span class="font-bold">R$ ${est.rent}</span>
              </div>
              <div class="flex justify-between">
                <span class="opacity-80">🍲 Alimentação:</span>
                <span class="font-bold">R$ ${est.food}</span>
              </div>
              <div class="flex justify-between">
                <span class="opacity-80">🚌 Transporte:</span>
                <span class="font-bold">R$ ${est.transport}</span>
              </div>
              <div class="flex justify-between">
                <span class="opacity-80">📚 Material Didático:</span>
                <span class="font-bold">R$ ${est.supplies}</span>
              </div>
            </div>
          </div>

          <!-- O MAPA DE BOLSAS E AUXÍLIOS PNAES / MEC -->
          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm lg:col-span-2 space-y-4">
            <h4 class="text-lg font-black text-gray-900 flex items-center gap-2">
              <span>🏛️</span> Auxílios do Programa Nacional de Assistência Estudantil (PNAES / MEC)
            </h4>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <div class="flex items-center justify-between font-bold text-emerald-950 mb-1">
                  <span>Bolsa Permanência MEC</span>
                  <span class="text-emerald-900 font-black">R$ 700 a R$ 1.400/mês</span>
                </div>
                <p class="text-[11px] text-emerald-800">
                  R$ 700 para estudantes de cursos com carga horária intensa ou em vulnerabilidade socioeconômica; <strong>R$ 1.400 para estudantes indígenas e quilombolas</strong>.
                </p>
              </div>

              <div class="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <div class="flex items-center justify-between font-bold text-gray-900 mb-1">
                  <span>Auxílio Moradia & Alojamento</span>
                  <span class="text-gray-900 font-black">R$ 400 a R$ 600/mês</span>
                </div>
                <p class="text-[11px] text-gray-600">
                  Subsídio financeiro mensal para estudantes com família em outra cidade ou vaga direta em Alojamento Estudantil Universitário.
                </p>
              </div>

              <div class="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <div class="flex items-center justify-between font-bold text-gray-900 mb-1">
                  <span>Isenção de Restaurante Universitário</span>
                  <span class="text-gray-900 font-black">100% Gratuito</span>
                </div>
                <p class="text-[11px] text-gray-600">
                  Almoço e jantar 100% gratuitos todos os dias letivos no Restaurante Universitário (Bandejão) da UFF, UFRJ, UERJ, etc.
                </p>
              </div>

              <div class="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <div class="flex items-center justify-between font-bold text-gray-900 mb-1">
                  <span>Bolsas de Extensão & Iniciação Científica</span>
                  <span class="text-gray-900 font-black">R$ 700/mês</span>
                </div>
                <p class="text-[11px] text-gray-600">
                  Bolsas remuneradas (PIBIC/PIBEX do CNPq/FAPERJ) de pesquisa acadêmica, monitoria e projetos sociais a partir do 2º período.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    `;

    container.innerHTML = html;
  }
};

window.PermanenciaCalculator = PermanenciaCalculator;
