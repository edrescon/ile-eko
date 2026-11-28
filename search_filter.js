// Motor de Busca Inteligente e Catálogos - ILÊ ÈKÓ
// Busca global, catálogo de cursos, guia de universidades e explorador de notas de corte com campi da capital e interior

const CourseCatalog = {
  selectedArea: 'TODAS',
  selectedDegree: 'TODOS',
  searchTerm: '',

  renderCatalog(slug) {
    if (slug) {
      this.renderCourseDetail(slug);
      return;
    }

    const container = document.getElementById('courses-content-container');
    if (!container) return;

    let filtered = COURSES_DATA.filter(c => {
      if (this.selectedArea !== 'TODAS' && !c.area.includes(this.selectedArea)) return false;
      if (this.selectedDegree !== 'TODOS' && !c.degree.includes(this.selectedDegree)) return false;
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase().trim();
        const matchName = c.name.toLowerCase().includes(term);
        const matchDesc = c.description.toLowerCase().includes(term);
        const matchArea = c.area.toLowerCase().includes(term);
        const matchSubject = c.keySubjects.some(s => s.toLowerCase().includes(term));
        
        // Verifica se há oferta em campi/cidades correspondentes ao termo
        const matchCampuses = CUTOFFS_DATA.some(ct => 
          ct.courseId === c.id && (
            ct.campus.toLowerCase().includes(term) ||
            ct.city.toLowerCase().includes(term) ||
            ct.universityShortName.toLowerCase().includes(term)
          )
        );

        if (!matchName && !matchDesc && !matchArea && !matchSubject && !matchCampuses) return false;
      }
      return true;
    });

    let html = `
      <!-- Filtros e Busca de Cursos -->
      <div class="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm mb-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div class="md:col-span-2">
            <label class="block text-xs font-bold text-gray-700 mb-1.5">Buscar por Curso, Faculdade, Campus ou Cidade:</label>
            <div class="flex items-center gap-2">
              <input type="text" id="courses-search-input" placeholder="Ex: Pedagogia UFF, Pádua, Macaé, Medicina, Direito..." 
                value="${this.searchTerm}" 
                onkeypress="if(event.key === 'Enter') CourseCatalog.search(this.value)"
                class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all" />
              <button onclick="CourseCatalog.search(document.getElementById('courses-search-input').value)" 
                class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow whitespace-nowrap">
                🔍 Pesquisar
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1.5">Área de Conhecimento:</label>
            <select onchange="CourseCatalog.filterArea(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500">
              <option value="TODAS" ${this.selectedArea === 'TODAS' ? 'selected' : ''}>Todas as Áreas</option>
              <option value="Saúde" ${this.selectedArea === 'Saúde' ? 'selected' : ''}>Saúde</option>
              <option value="Tecnologia" ${this.selectedArea === 'Tecnologia' ? 'selected' : ''}>Tecnologia & TI</option>
              <option value="Humanas" ${this.selectedArea === 'Humanas' ? 'selected' : ''}>Humanas e Sociais</option>
              <option value="Engenharias" ${this.selectedArea === 'Engenharias' ? 'selected' : ''}>Engenharias</option>
              <option value="Educação" ${this.selectedArea === 'Educação' ? 'selected' : ''}>Educação & Licenciaturas</option>
              <option value="Biológicas" ${this.selectedArea === 'Biológicas' ? 'selected' : ''}>Biológicas</option>
              <option value="Artes" ${this.selectedArea === 'Artes' ? 'selected' : ''}>Artes & Comunicação</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1.5">Grau Acadêmico:</label>
            <select onchange="CourseCatalog.filterDegree(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500">
              <option value="TODOS" ${this.selectedDegree === 'TODOS' ? 'selected' : ''}>Todos os Graus</option>
              <option value="Bacharelado" ${this.selectedDegree === 'Bacharelado' ? 'selected' : ''}>Bacharelado</option>
              <option value="Licenciatura" ${this.selectedDegree === 'Licenciatura' ? 'selected' : ''}>Licenciatura</option>
            </select>
          </div>
        </div>

        <div class="text-xs text-gray-500 flex flex-wrap justify-between items-center gap-2 pt-2 border-t border-gray-100">
          <span>Mostrando <strong>${filtered.length}</strong> cursos encontrados</span>
          ${this.searchTerm || this.selectedArea !== 'TODAS' || this.selectedDegree !== 'TODOS' ? `
            <button onclick="CourseCatalog.clearFilters()" class="text-emerald-700 hover:text-emerald-900 font-bold">
              ✕ Limpar Filtros
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Grid de Cursos -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filtered.map(c => {
          const cutoffsForCourse = CUTOFFS_DATA.filter(ct => ct.courseId === c.id);
          const uniqueCampuses = [...new Set(cutoffsForCourse.map(ct => `${ct.universityShortName} (${ct.city})`))].slice(0, 3);

          return `
            <div class="card p-6 bg-white border border-gray-200 hover:border-emerald-500 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="text-[11px] font-extrabold px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200">${c.area}</span>
                  <span class="text-xs font-semibold text-gray-500">${c.durationYears} anos • ${c.degree}</span>
                </div>

                <h3 class="text-xl font-black text-gray-900 group-hover:text-emerald-800 transition-colors mb-2">${c.name}</h3>
                <p class="text-xs text-gray-600 line-clamp-2 mb-3 leading-relaxed">${c.description}</p>

                <!-- Destaque de Oferta em Campi (Capital e Interior) -->
                ${uniqueCampuses.length > 0 ? `
                  <div class="mb-4">
                    <span class="text-[10px] font-extrabold text-emerald-900 uppercase tracking-wider block mb-1">Campi Mapeados:</span>
                    <div class="flex flex-wrap gap-1">
                      ${uniqueCampuses.map(cp => `
                        <span class="px-2 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-semibold rounded-md border border-emerald-100">${cp}</span>
                      `).join('')}
                      ${cutoffsForCourse.length > 3 ? `<span class="text-[10px] text-gray-500 font-bold self-center">+${cutoffsForCourse.length - 3} polos</span>` : ''}
                    </div>
                  </div>
                ` : ''}

                <div class="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-xs mb-4">
                  <div class="flex justify-between text-gray-600 mb-1">
                    <span>Nota Média SISU:</span>
                    <span class="font-bold text-emerald-800">~${c.averageCutoffScore} pts</span>
                  </div>
                  <div class="flex justify-between text-gray-500 text-[11px]">
                    <span>Variação Histórica:</span>
                    <span>${c.minHistoricalScore} - ${c.maxHistoricalScore} pts</span>
                  </div>
                </div>
              </div>

              <div class="pt-4 border-t border-gray-100 flex items-center gap-2">
                <button onclick="StudentDashboard.toggleFavoriteCourse('${c.id}')" class="btn btn-outline border-gray-200 hover:border-emerald-600 text-gray-600 hover:text-emerald-700 text-xs py-2 px-3 rounded-xl" title="Salvar nos Favoritos">
                  ⭐
                </button>
                <a href="#cursos/${c.slug}" class="btn btn-primary bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex-1 text-center shadow-sm">
                  Ver Todos os Campi & Notas →
                </a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.innerHTML = html;
  },

  renderCourseDetail(slug) {
    const container = document.getElementById('courses-content-container');
    if (!container) return;

    const course = COURSES_DATA.find(c => c.slug === slug || c.id === slug) || COURSES_DATA[0];
    const cutoffs = CUTOFFS_DATA.filter(ct => ct.courseId === course.id);

    let html = `
      <div class="space-y-8 animate-fadeIn">
        <div>
          <a href="#cursos" class="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 shadow-sm">
            ← Voltar ao Catálogo de Cursos
          </a>
        </div>

        <div class="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-8 md:p-10 rounded-3xl shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span class="px-3.5 py-1 bg-emerald-800/80 text-emerald-200 text-xs font-extrabold uppercase tracking-wider rounded-full border border-emerald-500/30">
              ${course.area} • ${course.degree}
            </span>
            <span class="text-xs text-emerald-200 font-semibold">Duração Média: ${course.durationYears} anos</span>
          </div>

          <h2 class="text-3xl md:text-5xl font-black mb-4 tracking-tight">${course.name}</h2>
          <p class="text-emerald-100 text-base md:text-lg max-w-3xl leading-relaxed mb-6">
            ${course.description}
          </p>

          <div class="flex flex-wrap gap-4 pt-4 border-t border-emerald-700/60">
            <button onclick="StudentDashboard.toggleFavoriteCourse('${course.id}')" class="btn bg-white text-emerald-950 hover:bg-emerald-50 text-xs font-bold px-5 py-3 rounded-xl shadow">
              ⭐ Salvar Curso nos Meus Favoritos
            </button>
            <a href="#onde-tenho-chance" class="btn bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-black px-5 py-3 rounded-xl shadow">
              Simular Minha Nota para ${course.name} 🟢 →
            </a>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm lg:col-span-2 space-y-6">
            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span>💼</span> Mercado de Trabalho & Oportunidades
              </h3>
              <p class="text-sm text-gray-700 leading-relaxed">${course.jobMarketOverview}</p>
            </div>

            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span>📚</span> Principais Disciplinas
              </h3>
              <div class="flex flex-wrap gap-2">
                ${course.keySubjects.map(sub => `
                  <span class="px-3 py-1.5 bg-gray-100 text-gray-800 rounded-xl text-xs font-semibold">${sub}</span>
                `).join('')}
              </div>
            </div>

            <div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <h4 class="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">🌱 Impacto Social & Relevância</h4>
              <p class="text-xs text-emerald-950 leading-relaxed">${course.socialImpact}</p>
            </div>
          </div>

          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm flex flex-col justify-between">
            <div>
              <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>📊</span> Parâmetros de Nota SISU
              </h3>

              <div class="space-y-4 mb-6">
                <div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-center">
                  <span class="text-xs text-emerald-800 font-semibold block">Nota Média de Corte</span>
                  <span class="text-3xl font-black text-emerald-900">${course.averageCutoffScore} pts</span>
                </div>

                <div class="grid grid-cols-2 gap-3 text-center">
                  <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <span class="text-[11px] text-gray-500 block">Menor Histórica</span>
                    <span class="text-sm font-bold text-gray-800">${course.minHistoricalScore} pts</span>
                  </div>
                  <div class="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <span class="text-[11px] text-gray-500 block">Maior Histórica</span>
                    <span class="text-sm font-bold text-gray-800">${course.maxHistoricalScore} pts</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <a href="#comparador" class="btn btn-outline border-emerald-700 text-emerald-900 hover:bg-emerald-50 text-xs font-bold py-3 px-4 rounded-xl w-full text-center block">
                Comparar Universidades para este Curso ⚖️
              </a>
            </div>
          </div>
        </div>

        <!-- TABELA DE TODOS OS CAMPI DA CAPITAL E DO INTERIOR COM NOTAS -->
        <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-4">
            <div>
              <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
                <span>🏛️</span> Todos os Campi Ofertando ${course.name} (${cutoffs.length} registros)
              </h3>
              <p class="text-xs text-gray-500">Listagem de unidades na capital, região metropolitana e interior com turnos e notas de corte</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full">
              Capital & Interior
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr class="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold uppercase text-[11px]">
                  <th class="p-3.5">Universidade</th>
                  <th class="p-3.5">Campus / Localidade</th>
                  <th class="p-3.5">Cidade / UF</th>
                  <th class="p-3.5">Turno</th>
                  <th class="p-3.5">Modalidade</th>
                  <th class="p-3.5">Nota de Corte</th>
                  <th class="p-3.5">Processo</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                ${cutoffs.map(ct => `
                  <tr class="hover:bg-emerald-50/40 transition-colors">
                    <td class="p-3.5 font-black text-emerald-950 text-sm">${ct.universityShortName}</td>
                    <td class="p-3.5 font-semibold text-gray-900">${ct.campus}</td>
                    <td class="p-3.5 text-gray-600">${ct.city}, ${ct.state}</td>
                    <td class="p-3.5 text-gray-600 font-medium">${ct.shift || 'Integral'}</td>
                    <td class="p-3.5 text-gray-700 text-xs">${ct.competitionQuota}</td>
                    <td class="p-3.5 font-extrabold text-emerald-800 text-base">${ct.score.toFixed(2)} pts</td>
                    <td class="p-3.5 text-gray-500 text-xs">${ct.edition}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  search(term) {
    this.searchTerm = term || '';
    this.renderCatalog();
  },

  filterArea(area) {
    this.selectedArea = area;
    this.renderCatalog();
  },

  filterDegree(degree) {
    this.selectedDegree = degree;
    this.renderCatalog();
  },

  clearFilters() {
    this.searchTerm = '';
    this.selectedArea = 'TODAS';
    this.selectedDegree = 'TODOS';
    this.renderCatalog();
  }
};

const UniversityCatalog = {
  selectedRegion: 'TODAS',
  selectedCategory: 'TODAS',
  searchTerm: '',

  renderCatalog(uniId) {
    if (uniId) {
      this.renderUniversityDetail(uniId);
      return;
    }

    const container = document.getElementById('universidades-content-container') || document.getElementById('universities-content-container');
    if (!container) return;

    let filtered = UNIVERSITIES_DATA.filter(u => {
      if (this.selectedRegion !== 'TODAS' && u.region !== this.selectedRegion) return false;
      if (this.selectedCategory !== 'TODAS' && u.category !== this.selectedCategory) return false;
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase().trim();
        const matchName = u.name.toLowerCase().includes(term);
        const matchShort = u.shortName.toLowerCase().includes(term);
        const matchCity = u.city.toLowerCase().includes(term);
        const matchState = u.state.toLowerCase().includes(term);
        const matchCampuses = u.campuses.some(cp => cp.toLowerCase().includes(term));
        if (!matchName && !matchShort && !matchCity && !matchState && !matchCampuses) return false;
      }
      return true;
    });

    let html = `
      <!-- Filtros de Universidades -->
      <div class="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm mb-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div class="md:col-span-2">
            <label class="block text-xs font-bold text-gray-700 mb-1.5">Buscar por Instituição, Cidade, Polo ou Campus:</label>
            <div class="flex items-center gap-2">
              <input type="text" id="universities-search-input" placeholder="Ex: UFF, UFRJ, Pádua, Macaé, Angra, São Gonçalo, Belém..." 
                value="${this.searchTerm}" 
                onkeypress="if(event.key === 'Enter') UniversityCatalog.search(this.value)"
                class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all" />
              <button onclick="UniversityCatalog.search(document.getElementById('universities-search-input').value)" 
                class="btn bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow whitespace-nowrap">
                🔍 Pesquisar
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1.5">Região do Brasil:</label>
            <select onchange="UniversityCatalog.filterRegion(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500">
              <option value="TODAS" ${this.selectedRegion === 'TODAS' ? 'selected' : ''}>Todas as Regiões</option>
              <option value="Sudeste" ${this.selectedRegion === 'Sudeste' ? 'selected' : ''}>Sudeste (RJ, SP, MG, ES)</option>
              <option value="Nordeste" ${this.selectedRegion === 'Nordeste' ? 'selected' : ''}>Nordeste (BA, PE, CE, RN, MA...)</option>
              <option value="Sul" ${this.selectedRegion === 'Sul' ? 'selected' : ''}>Sul (RS, SC, PR)</option>
              <option value="Centro-Oeste" ${this.selectedRegion === 'Centro-Oeste' ? 'selected' : ''}>Centro-Oeste (DF, GO, MS, MT)</option>
              <option value="Norte" ${this.selectedRegion === 'Norte' ? 'selected' : ''}>Norte (PA, AM...)</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1.5">Categoria da IES:</label>
            <select onchange="UniversityCatalog.filterCategory(this.value)" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500">
              <option value="TODAS" ${this.selectedCategory === 'TODAS' ? 'selected' : ''}>Todas as Categorias</option>
              <option value="federal" ${this.selectedCategory === 'federal' ? 'selected' : ''}>Universidades Federais</option>
              <option value="estadual" ${this.selectedCategory === 'estadual' ? 'selected' : ''}>Universidades Estaduais</option>
              <option value="if" ${this.selectedCategory === 'if' ? 'selected' : ''}>Institutos Federais (IFs)</option>
              <option value="privada" ${this.selectedCategory === 'privada' ? 'selected' : ''}>Privadas / PROUNI</option>
            </select>
          </div>
        </div>

        <div class="text-xs text-gray-500 flex justify-between items-center pt-2 border-t border-gray-100">
          <span>Encontradas <strong>${filtered.length}</strong> instituições</span>
          ${this.searchTerm || this.selectedRegion !== 'TODAS' || this.selectedCategory !== 'TODAS' ? `
            <button onclick="UniversityCatalog.clearFilters()" class="text-emerald-700 hover:text-emerald-900 font-bold">
              ✕ Limpar Filtros
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Grid de Universidades -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filtered.map(u => `
          <div class="card p-6 bg-white border border-gray-200 hover:border-emerald-500 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-black px-3 py-1 bg-emerald-100 text-emerald-950 rounded-xl">${u.shortName}</span>
                <span class="text-xs text-gray-500 font-semibold capitalize">${u.type} • ${u.state}</span>
              </div>

              <h3 class="text-lg font-bold text-gray-900 group-hover:text-emerald-800 transition-colors mb-1">${u.name}</h3>
              <p class="text-xs text-emerald-800 font-bold mb-3">Sede: ${u.city}, ${u.state} (${u.region})</p>
              
              <div class="mb-4">
                <span class="text-[10px] font-extrabold text-gray-600 uppercase tracking-wider block mb-1">Campi & Polos (${u.campuses.length}):</span>
                <ul class="text-[11px] text-gray-600 space-y-1 line-clamp-3">
                  ${u.campuses.slice(0, 3).map(cp => `<li class="truncate">• ${cp}</li>`).join('')}
                </ul>
              </div>

              <div class="flex flex-wrap gap-1.5 mb-4">
                ${u.admissionFormats.map(f => `
                  <span class="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-md text-[11px] font-semibold">${f}</span>
                `).join('')}
              </div>
            </div>

            <div class="pt-4 border-t border-gray-100 flex items-center gap-2">
              <button onclick="StudentDashboard.toggleFavoriteUni('${u.id}')" class="btn btn-outline border-gray-200 hover:border-emerald-600 text-gray-600 hover:text-emerald-700 text-xs py-2 px-3 rounded-xl" title="Salvar Universidade">
                ⭐
              </button>
              <a href="#universidades/${u.id}" class="btn btn-primary bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex-1 text-center shadow-sm">
                Ver Todos os Campi & Cursos →
              </a>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    container.innerHTML = html;
  },

  filterInepCourses(query, uniId) {
    const listContainer = document.getElementById('uni-inep-courses-list');
    if (!listContainer) return;

    const inepCourses = (typeof INEP_COURSES_DATA !== 'undefined' && INEP_COURSES_DATA[uniId]) || [];
    const term = (query || '').toLowerCase().trim();

    const filtered = inepCourses.filter(c => {
      if (!term) return true;
      return c.nome.toLowerCase().includes(term) ||
             c.municipio.toLowerCase().includes(term) ||
             c.grau.toLowerCase().includes(term);
    });

    if (filtered.length === 0) {
      listContainer.innerHTML = '<div class="col-span-full py-8 text-center text-xs text-gray-500">Nenhum curso encontrado para essa busca. Tente outro termo (ex: Física, Pedagogia, Medicina).</div>';
      return;
    }

    listContainer.innerHTML = filtered.map(c => `
      <div class="p-3.5 bg-gray-50 hover:bg-emerald-50/50 border border-gray-200 hover:border-emerald-300 rounded-2xl transition-all space-y-1">
        <div class="flex items-start justify-between gap-2">
          <h4 class="font-bold text-xs text-gray-900 leading-snug">${c.nome}</h4>
          <span class="px-2 py-0.5 text-[10px] font-black rounded-md ${c.grau === 'Licenciatura' ? 'bg-amber-100 text-amber-900' : c.grau === 'Tecnológico' ? 'bg-blue-100 text-blue-900' : 'bg-emerald-100 text-emerald-950'}">${c.grau}</span>
        </div>
        <div class="flex items-center justify-between text-[11px] text-gray-600 pt-1">
          <span class="flex items-center gap-1 font-medium">📍 ${c.municipio}</span>
          <span class="text-[10px] text-gray-500 font-semibold">${c.modalidade}</span>
        </div>
      </div>
    `).join('');
  },

  renderUniversityDetail(uniId) {
    const container = document.getElementById('universidades-content-container') || document.getElementById('universities-content-container');
    if (!container) return;

    const uni = UNIVERSITIES_DATA.find(u => u.id === uniId) || UNIVERSITIES_DATA[0];
    const cutoffs = CUTOFFS_DATA.filter(ct => ct.universityId === uni.id);
    const inepCourses = (typeof INEP_COURSES_DATA !== 'undefined' && INEP_COURSES_DATA[uni.id]) || [];

    let html = `
      <div class="space-y-8 animate-fadeIn">
        <div>
          <a href="#universidades" class="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 shadow-sm">
            ← Voltar ao Guia de Universidades
          </a>
        </div>

        <div class="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-8 md:p-10 rounded-3xl shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span class="px-3.5 py-1 bg-emerald-800/80 text-emerald-200 text-xs font-extrabold uppercase tracking-wider rounded-full border border-emerald-500/30">
              ${uni.shortName} • Instituição ${uni.type} (${uni.category})
            </span>
            <span class="text-xs text-emerald-200 font-semibold">${uni.city}, ${uni.state} • Região ${uni.region}</span>
          </div>

          <h2 class="text-3xl md:text-5xl font-black mb-4 tracking-tight">${uni.name}</h2>
          <p class="text-emerald-100 text-base md:text-lg max-w-3xl leading-relaxed mb-6">
            ${uni.description}
          </p>

          <div class="flex flex-wrap gap-4 pt-4 border-t border-emerald-700/60">
            <button onclick="StudentDashboard.toggleFavoriteUni('${uni.id}')" class="btn bg-white text-emerald-950 hover:bg-emerald-50 text-xs font-bold px-5 py-3 rounded-xl shadow">
              ⭐ Favoritar Instituição
            </button>
            <a href="${uni.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-black px-5 py-3 rounded-xl shadow inline-flex items-center gap-2">
              Visitar Portal Oficial da ${uni.shortName} ↗
            </a>
          </div>
        </div>

        <!-- Mapeamento Completo de Campi Capital e Interior -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm space-y-4">
            <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span>📍</span> Todos os Campi e Unidades (${uni.campuses.length})
            </h3>
            <p class="text-xs text-gray-500">Unidades situadas na Capital, Região Metropolitana e Interior:</p>
            <ul class="space-y-2.5 text-sm text-gray-700">
              ${uni.campuses.map(cp => `
                <li class="flex items-start gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100">
                  <span class="text-emerald-600 font-bold">▪</span> 
                  <span class="font-medium">${cp}</span>
                </li>
              `).join('')}
            </ul>

            <h3 class="text-lg font-bold text-gray-900 pt-4 border-t border-gray-100 flex items-center gap-2">
              <span>📝</span> Processos Seletivos e Ingresso
            </h3>
            <div class="flex flex-wrap gap-2">
              ${uni.admissionFormats.map(af => `<span class="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold">${af}</span>`).join('')}
            </div>
          </div>

          <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm space-y-4">
            <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span>🏆</span> Destaques Acadêmicos e Regionais
            </h3>
            <ul class="space-y-3 text-sm text-gray-700">
              ${uni.highlights.map(hl => `
                <li class="flex items-start gap-2.5 p-3 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                  <span class="text-emerald-700 font-bold">✓</span> 
                  <span>${hl}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <!-- Catálogo Oficial de Cursos Ofertados pelo Censo do INEP / MEC -->
        <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
                <span>🎓</span> Catálogo Oficial de Cursos Ofertados na ${uni.shortName} (${inepCourses.length || cutoffs.length} cursos)
              </h3>
              <p class="text-xs text-gray-500 mt-0.5">
                Dados Abertos Oficiais do Censo da Educação Superior (INEP / MEC) — Capital, Região Metropolitana e Campi do Interior
              </p>
            </div>
            <div class="w-full sm:w-80">
              <input type="text" id="uni-course-search-input"
                oninput="UniversityCatalog.filterInepCourses(this.value, '${uni.id}')"
                placeholder="🔍 Filtrar cursos... (ex: Física, Medicina, Pedagogia)"
                class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all" />
            </div>
          </div>

          <!-- Grid dos cursos do INEP -->
          <div id="uni-inep-courses-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[460px] overflow-y-auto pr-1">
            ${(inepCourses.length > 0 ? inepCourses : cutoffs.map(ct => ({ nome: ct.courseName, municipio: ct.city || ct.campus, grau: 'Graduação', modalidade: ct.modality }))).map(c => `
              <div class="p-3.5 bg-gray-50 hover:bg-emerald-50/50 border border-gray-200 hover:border-emerald-300 rounded-2xl transition-all space-y-1">
                <div class="flex items-start justify-between gap-2">
                  <h4 class="font-bold text-xs text-gray-900 leading-snug">${c.nome}</h4>
                  <span class="px-2 py-0.5 text-[10px] font-black rounded-md ${c.grau === 'Licenciatura' ? 'bg-amber-100 text-amber-900' : c.grau === 'Tecnológico' ? 'bg-blue-100 text-blue-900' : 'bg-emerald-100 text-emerald-950'}">${c.grau}</span>
                </div>
                <div class="flex items-center justify-between text-[11px] text-gray-600 pt-1">
                  <span class="flex items-center gap-1 font-medium">📍 ${c.municipio}</span>
                  <span class="text-[10px] text-gray-500 font-semibold">${c.modalidade}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Tabela de Notas de Corte SISU Registradas -->
        <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-4">
            <div>
              <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
                <span>📊</span> Notas de Corte SISU Registradas na ${uni.shortName} (${cutoffs.length})
              </h3>
              <p class="text-xs text-gray-500 mt-0.5">Notas de corte oficiais consolidadas com atualização SISU 2026/1</p>
              <div class="selo-fonte mt-2">
                <span>Fonte Oficial: <a href="https://acessounico.mec.gov.br/" target="_blank" rel="noopener">Portal Único de Acesso ao Ensino Superior (MEC - acessounico.mec.gov.br)</a></span>
                <span>Edição SISU 2026/1</span>
              </div>
            </div>
            <a href="#notas-de-corte" class="text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline">
              Explorar Todas as Notas de Corte →
            </a>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr class="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold uppercase text-[11px]">
                  <th class="p-3.5">Curso</th>
                  <th class="p-3.5">Campus / Município</th>
                  <th class="p-3.5">Turno</th>
                  <th class="p-3.5">Concorrência</th>
                  <th class="p-3.5">Nota Histórica</th>
                  <th class="p-3.5">Edição</th>
                  <th class="p-3.5">Fonte Oficial</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                ${cutoffs.map(ct => `
                  <tr>
                    <td class="p-3.5 font-bold text-gray-900">${ct.courseName}</td>
                    <td class="p-3.5 text-gray-700 font-semibold">${ct.campus}</td>
                    <td class="p-3.5 text-gray-600">${ct.shift || 'Integral'}</td>
                    <td class="p-3.5 text-gray-700">${ct.competitionQuota}</td>
                    <td class="p-3.5 font-extrabold text-emerald-800 text-base">${ct.score.toFixed(2)} pts</td>
                    <td class="p-3.5 text-gray-500 text-xs">${ct.edition}</td>
                    <td class="p-3.5">
                      <a href="${ct.sourceUrl || 'https://acessounico.mec.gov.br/'}" target="_blank" rel="noopener noreferrer" class="text-emerald-700 hover:text-emerald-950 font-bold text-[11px] underline flex items-center gap-1 whitespace-nowrap">
                        <span>acessounico.mec.gov.br</span> ↗
                      </a>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  search(term) {
    this.searchTerm = term || '';
    this.renderCatalog();
  },

  filterRegion(region) {
    this.selectedRegion = region;
    this.renderCatalog();
  },

  filterCategory(category) {
    this.selectedCategory = category;
    this.renderCatalog();
  },

  clearFilters() {
    this.searchTerm = '';
    this.selectedRegion = 'TODAS';
    this.selectedCategory = 'TODAS';
    this.renderCatalog();
  }
};

const CutoffExplorer = {
  selectedQuota: 'TODAS',
  selectedUniversity: 'TODAS',
  searchTerm: '',

  render() {
    const container = document.getElementById('cutoffs-content-container');
    if (!container) return;

    let filtered = CUTOFFS_DATA.filter(ct => {
      if (this.selectedQuota !== 'TODAS' && !ct.competitionQuota.includes(this.selectedQuota)) return false;
      if (this.selectedUniversity !== 'TODAS' && ct.universityId !== this.selectedUniversity) return false;
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase().trim();
        const matchCourse = ct.courseName.toLowerCase().includes(term);
        const matchUni = ct.universityShortName.toLowerCase().includes(term);
        const matchCampus = ct.campus.toLowerCase().includes(term);
        const matchCity = ct.city.toLowerCase().includes(term);
        if (!matchCourse && !matchUni && !matchCampus && !matchCity) return false;
      }
      return true;
    });

    const topHighest = [...CUTOFFS_DATA].sort((a, b) => b.score - a.score).slice(0, 5);
    const topLowest = [...CUTOFFS_DATA].sort((a, b) => a.score - b.score).slice(0, 5);

    let html = `
      <!-- Banner Oficial: Portal Único de Acesso ao Ensino Superior (MEC) -->
      <div class="mb-8 p-6 md:p-8 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white rounded-3xl shadow-xl border border-emerald-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div class="space-y-2 max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-500/30 text-emerald-200 text-xs font-black uppercase tracking-wider">
            <span>🏛️</span> Base Oficial do Ministério da Educação (MEC)
          </div>
          <h3 class="text-xl md:text-2xl font-black text-white tracking-tight">Portal Único de Acesso ao Ensino Superior</h3>
          <p class="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            Consulte as notas de corte históricas e atualizadas do <strong>SISU</strong> (universidades públicas federais e estaduais) e bolsas integrais do <strong>PROUNI</strong> (100%), organizadas por ampla concorrência e todas as modalidades da <strong>Nova Lei de Cotas (Lei nº 14.723/2023)</strong>.
          </p>
          <div class="selo-fonte pt-1 text-emerald-200 border-emerald-400">
            <span>Base Oficial: <a href="https://acessounico.mec.gov.br/" target="_blank" rel="noopener" class="text-yellow-300 font-bold underline">acessounico.mec.gov.br</a></span>
            <span>Edições SISU & PROUNI 2026/1</span>
            <span>Microdados Abertos MEC / INEP</span>
          </div>
        </div>
        <div class="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 w-full lg:w-auto">
          <a href="https://acessounico.mec.gov.br/sisu" target="_blank" rel="noopener" class="btn bg-yellow-400 hover:bg-yellow-300 text-gray-950 font-black text-xs px-4 py-3 rounded-xl shadow whitespace-nowrap transition-all flex items-center justify-center gap-2">
            <span>Acessar SISU no MEC</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </a>
          <a href="https://acessounico.mec.gov.br/prouni" target="_blank" rel="noopener" class="btn bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-3 rounded-xl border border-white/20 whitespace-nowrap transition-all flex items-center justify-center gap-2">
            <span>Acessar PROUNI no MEC</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </a>
        </div>
      </div>

      <!-- Rankings de Destaque -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div class="card p-6 bg-white border border-gray-200 rounded-3xl shadow-sm">
          <h3 class="text-base font-extrabold text-gray-900 mb-4 flex items-center justify-between">
            <span class="flex items-center gap-2"><span>🔥</span> Maiores Notas de Corte Históricas</span>
            <span class="text-xs text-red-700 bg-red-50 px-2.5 py-1 rounded-full font-bold">Top SISU</span>
          </h3>
          <div class="space-y-3">
            ${topHighest.map((item, idx) => `
              <div class="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl border border-gray-100 text-xs">
                <div class="flex items-center gap-3">
                  <span class="font-black text-gray-400 text-sm">#${idx + 1}</span>
                  <div>
                    <div class="font-bold text-gray-900 text-sm">${item.courseName} (${item.universityShortName})</div>
                    <div class="text-gray-500 text-[11px]">${item.campus} • ${item.competitionQuota}</div>
                  </div>
                </div>
                <div class="text-right">
                  <span class="font-extrabold text-red-800 text-sm">${item.score.toFixed(2)}</span>
                  <span class="text-[10px] text-gray-400 block">${item.edition}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card p-6 bg-white border border-gray-200 rounded-3xl shadow-sm">
          <h3 class="text-base font-extrabold text-gray-900 mb-4 flex items-center justify-between">
            <span class="flex items-center gap-2"><span>🌱</span> Oportunidades com Menores Notas de Corte</span>
            <span class="text-xs text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full font-bold">Acesso Facilitado</span>
          </h3>
          <div class="space-y-3">
            ${topLowest.map((item, idx) => `
              <div class="flex items-center justify-between p-3.5 bg-emerald-50/40 rounded-2xl border border-emerald-100 text-xs">
                <div class="flex items-center gap-3">
                  <span class="font-black text-emerald-700 text-sm">#${idx + 1}</span>
                  <div>
                    <div class="font-bold text-gray-900 text-sm">${item.courseName} (${item.universityShortName})</div>
                    <div class="text-gray-500 text-[11px]">${item.campus} • ${item.competitionQuota}</div>
                  </div>
                </div>
                <div class="text-right">
                  <span class="font-extrabold text-emerald-800 text-sm">${item.score.toFixed(2)}</span>
                  <span class="text-[10px] text-gray-400 block">${item.edition}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Tabela Completa com Filtros -->
      <div class="card p-6 md:p-8 bg-white border border-gray-200 rounded-3xl shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
          <div>
            <h3 class="text-xl font-bold text-gray-900">Consulta Completa de Notas de Corte</h3>
            <p class="text-xs text-gray-500">Dados oficiais do SISU/MEC cobrindo todos os campi da Capital e do Interior</p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-1">
              <input type="text" id="cutoff-search-input" placeholder="Filtrar curso, campus ou cidade..." 
                value="${this.searchTerm}"
                onkeypress="if(event.key === 'Enter') CutoffExplorer.search(this.value)"
                class="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500" />
              <button onclick="CutoffExplorer.search(document.getElementById('cutoff-search-input').value)" class="btn bg-emerald-800 text-white text-xs px-2.5 py-2 rounded-xl">
                🔍
              </button>
            </div>

            <select onchange="CutoffExplorer.filterUniversity(this.value)" class="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500">
              <option value="TODAS">Todas as Universidades</option>
              ${UNIVERSITIES_DATA.map(u => `<option value="${u.id}" ${this.selectedUniversity === u.id ? 'selected' : ''}>${u.shortName}</option>`).join('')}
            </select>

            <select onchange="CutoffExplorer.filterQuota(this.value)" class="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500">
              <option value="TODAS" ${this.selectedQuota === 'TODAS' ? 'selected' : ''}>Todas as Cotas</option>
              <option value="Ampla" ${this.selectedQuota === 'Ampla' ? 'selected' : ''}>Ampla Concorrência</option>
              <option value="PPI" ${this.selectedQuota === 'PPI' ? 'selected' : ''}>Cota PPI (Pretos, Pardos, Indígenas)</option>
              <option value="Escola Pública" ${this.selectedQuota === 'Escola Pública' ? 'selected' : ''}>Cota Escola Pública</option>
            </select>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold uppercase text-[11px]">
                <th class="p-3.5">Curso</th>
                <th class="p-3.5">Instituição</th>
                <th class="p-3.5">Campus / Polo</th>
                <th class="p-3.5">Cidade / UF</th>
                <th class="p-3.5">Turno</th>
                <th class="p-3.5">Modalidade</th>
                <th class="p-3.5">Nota de Corte</th>
                <th class="p-3.5">Edição</th>
                <th class="p-3.5">Fonte Oficial</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              ${filtered.map(ct => `
                <tr class="hover:bg-emerald-50/40 transition-colors">
                  <td class="p-3.5 font-bold text-gray-900">${ct.courseName}</td>
                  <td class="p-3.5 font-black text-emerald-950">${ct.universityShortName}</td>
                  <td class="p-3.5 text-gray-800 font-medium">${ct.campus}</td>
                  <td class="p-3.5 text-gray-600">${ct.city}, ${ct.state}</td>
                  <td class="p-3.5 text-gray-600">${ct.shift || 'Integral'}</td>
                  <td class="p-3.5 text-gray-700 text-xs">${ct.competitionQuota}</td>
                  <td class="p-3.5 font-extrabold text-emerald-800 text-base">${ct.score.toFixed(2)} pts</td>
                  <td class="p-3.5 text-gray-500 text-xs">${ct.edition}</td>
                  <td class="p-3.5">
                    <a href="${ct.sourceUrl || 'https://acessounico.mec.gov.br/'}" target="_blank" rel="noopener noreferrer" class="text-emerald-700 hover:text-emerald-950 font-bold text-[11px] underline flex items-center gap-1 whitespace-nowrap">
                      <span>acessounico.mec.gov.br</span> ↗
                    </a>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.innerHTML = html;
  },

  search(term) {
    this.searchTerm = term || '';
    this.render();
  },

  filterUniversity(uniId) {
    this.selectedUniversity = uniId;
    this.render();
  },

  filterQuota(quota) {
    this.selectedQuota = quota;
    this.render();
  }
};

window.CourseCatalog = CourseCatalog;
window.UniversityCatalog = UniversityCatalog;
window.CutoffExplorer = CutoffExplorer;
