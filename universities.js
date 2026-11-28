// Base de Dados de Instituições de Ensino Superior do Brasil - ILÊ ÈKÓ
// Mapeamento detalhado de Campi na Capital e no Interior
// Fontes: MEC / INEP / e-MEC / Portais Oficiais das IES

const UNIVERSITIES_DATA = [
  {
    id: "uff",
    name: "Universidade Federal Fluminense",
    shortName: "UFF",
    type: "publica",
    category: "federal",
    region: "Sudeste",
    state: "RJ",
    city: "Niterói",
    campuses: [
      "Campus Gragoatá (Niterói - Sede/Capital Metropolitana)",
      "Campus Praia Vermelha (Niterói - Engenharia e Computação)",
      "Campus Valonguinho (Niterói - Saúde e Odontologia)",
      "INFES - Instituto do Noroeste Fluminense (Santo Antônio de Pádua - Interior)",
      "IEAR - Instituto de Educação de Angra dos Reis (Angra dos Reis - Costa Verde / Interior)",
      "ICHS - Instituto de Ciências Humanas e Sociais (Volta Redonda - Sul Fluminense / Interior)",
      "Polo Universitário de Macaé (Macaé - Norte Fluminense / Interior)",
      "Instituto de Ciências da Sociedade e Desenvolvimento Regional (Campos dos Goytacazes - Interior)",
      "Instituto de Saúde de Nova Friburgo (Nova Friburgo - Região Serrana / Interior)",
      "Polo Universitário de Santo Antônio de Pádua (Interior)",
      "Polo Universitário de Rio das Ostras (Interior)"
    ],
    websiteUrl: "https://www.uff.br",
    admissionFormats: ["SISU", "Transferência Externa", "Reingresso"],
    description: "Uma das maiores universidades federais do Brasil com fortíssima presença no interior do Rio de Janeiro e campi de excelência na Região Metropolitana e no Interior.",
    highlights: ["Campus em Santo Antônio de Pádua (Pedagogia, Matemática)", "Campus em Angra dos Reis (Pedagogia, Políticas Públicas)", "Polo Volta Redonda (Administração, Engenharias)", "Polo Macaé (Direito, Medicina, Contábeis)"]
  },
  {
    id: "ufrj",
    name: "Universidade Federal do Rio de Janeiro",
    shortName: "UFRJ",
    type: "publica",
    category: "federal",
    region: "Sudeste",
    state: "RJ",
    city: "Rio de Janeiro",
    campuses: [
      "Cidade Universitária - Fundão (Rio de Janeiro - Capital)",
      "Praia Vermelha - Urca (Rio de Janeiro - Capital)",
      "FND - Faculdade Nacional de Direito (Centro - Capital)",
      "IFCS - Instituto de Filosofia e Ciências Sociais (Centro - Capital)",
      "Campus UFRJ Macaé - Polo Universitário (Macaé - Norte Fluminense / Interior)",
      "Campus UFRJ Duque de Caxias - Prof. Geraldo Cidade (Duque de Caxias - Baixada Fluminense)"
    ],
    websiteUrl: "https://ufrj.br",
    admissionFormats: ["SISU", "Vestibular Próprio (THE - Artes/Música)", "Transferência"],
    description: "Maior universidade federal do Brasil com nota máxima no MEC, com cursos de graduação de excelência na Capital e no campus avançado de Macaé.",
    highlights: ["Campus Macaé com Medicina, Enfermagem, Farmácia, Nutrição e Química", "Hospital Universitário Clementino Fraga Filho", "Mais de 100 cursos de graduação"]
  },
  {
    id: "uerj",
    name: "Universidade do Estado do Rio de Janeiro",
    shortName: "UERJ",
    type: "publica",
    category: "estadual",
    region: "Sudeste",
    state: "RJ",
    city: "Rio de Janeiro",
    campuses: [
      "Campus Francisco Negrão de Lima - Maracanã (Rio de Janeiro - Capital)",
      "FFP - Faculdade de Formação de Professores (São Gonçalo - Região Metropolitana / Interior)",
      "FEBF - Faculdade de Educação da Baixada Fluminense (Duque de Caxias - Baixada Fluminense)",
      "IPRJ - Instituto Politécnico do Rio de Janeiro (Nova Friburgo - Região Serrana / Interior)",
      "FAT - Faculdade de Tecnologia (Resende - Sul Fluminense / Interior)",
      "Faculdade de Ciências Médicas / HUPE (Vila Isabel - Capital)",
      "Campus Zona Oeste - UEZO (Campo Grande - Capital)"
    ],
    websiteUrl: "https://www.uerj.br",
    admissionFormats: ["Vestibular Próprio (DSEA/UERJ)", "SISU (Cursos Selecionados)"],
    description: "Pioneira em ações afirmativas e cotas raciais no Brasil, com renomada rede de faculdades na capital e no interior do RJ.",
    highlights: ["FFP São Gonçalo (Pedagogia, História, Letras, Geografia, Biologia)", "FEBF Duque de Caxias (Pedagogia, Matemática, Geografia)", "IPRJ Nova Friburgo (Engenharia Mecânica e Computação)"]
  },
  {
    id: "unirio",
    name: "Universidade Federal do Estado do Rio de Janeiro",
    shortName: "UNIRIO",
    type: "publica",
    category: "federal",
    region: "Sudeste",
    state: "RJ",
    city: "Rio de Janeiro",
    campuses: [
      "Campus Reitor - Urca (Rio de Janeiro - Capital)",
      "Campus Pasteur - Urca (Rio de Janeiro - Capital)",
      "Campus Voluntários da Pátria - Botafogo (Capital)",
      "Campus Tijuca - Escola de Teatro e Letras (Capital)"
    ],
    websiteUrl: "https://www.unirio.br",
    admissionFormats: ["SISU", "Vestibular Próprio (Música/Teatro)"],
    description: "Tradicional universidade federal carioca, referência em Pedagogia, Enfermagem, Medicina, Artes Cênicas, Música, Biblioteconomia e Direito.",
    highlights: ["Escola de Enfermagem Alfredo Pinto (mais antiga do país)", "Centro de Educação e Humanidades na Urca", "Hospital Universitário Gaffrée e Guinle"]
  },
  {
    id: "ifrj",
    name: "Instituto Federal do Rio de Janeiro",
    shortName: "IFRJ",
    type: "publica",
    category: "if",
    region: "Sudeste",
    state: "RJ",
    city: "Rio de Janeiro",
    campuses: [
      "Campus Maracanã (Rio de Janeiro - Capital)",
      "Campus Nilópolis (Baixada Fluminense)",
      "Campus Mesquita (Baixada Fluminense)",
      "Campus Duque de Caxias (Baixada Fluminense)",
      "Campus São Gonçalo (Região Metropolitana)",
      "Campus Arraial do Cabo (Região dos Lagos / Interior)",
      "Campus Pinheiral (Sul Fluminense / Interior)",
      "Campus Volta Redonda (Sul Fluminense / Interior)",
      "Campus Realengo (Zona Oeste - Capital)",
      "Campus Paracambi (Interior)"
    ],
    websiteUrl: "https://portal.ifrj.edu.br",
    admissionFormats: ["SISU", "Vestibular Próprio IFRJ"],
    description: "Rede federal de ensino público, científico e tecnológico com cursos superiores em diversas cidades da Baixada Fluminense e do interior do RJ.",
    highlights: ["Campus Nilópolis e Mesquita com Licenciaturas e Pedagogia", "Campus Caxias e Maracanã com TI e Química", "Campus Arraial do Cabo com Meio Ambiente"]
  },
  {
    id: "cefet-rj",
    name: "Centro Federal de Educação Tecnológica Celso Suckow da Fonseca",
    shortName: "CEFET/RJ",
    type: "publica",
    category: "federal",
    region: "Sudeste",
    state: "RJ",
    city: "Rio de Janeiro",
    campuses: [
      "Campus Maracanã (Rio de Janeiro - Capital)",
      "Campus Maria da Graça (Rio de Janeiro - Capital)",
      "Campus Nova Iguaçu (Baixada Fluminense)",
      "Campus Itaguaí (Costa Verde / Interior)",
      "Campus Petrópolis (Região Serrana / Interior)",
      "Campus Nova Friburgo (Região Serrana / Interior)",
      "Campus Angra dos Reis (Costa Verde / Interior)",
      "Campus Valença (Sul Fluminense / Interior)"
    ],
    websiteUrl: "https://www.cefet-rj.br",
    admissionFormats: ["SISU", "Transferência"],
    description: "Centenária instituição de excelência com forte atuação em Engenharias, Tecnologia da Informação, Física e Administração na capital e no interior do RJ.",
    highlights: ["Campus Petrópolis e Nova Friburgo em TI e Física", "Campus Nova Iguaçu e Itaguaí em Engenharias", "Tradição em inovação"]
  },
  {
    id: "usp",
    name: "Universidade de São Paulo",
    shortName: "USP",
    type: "publica",
    category: "estadual",
    region: "Sudeste",
    state: "SP",
    city: "São Paulo",
    campuses: [
      "Cidade Universitária - Butantã (São Paulo - Capital)",
      "Largo de São Francisco - Faculdade de Direito (São Paulo - Capital)",
      "Faculdade de Medicina - Pinheiros (São Paulo - Capital)",
      "Campus USP Ribeirão Preto (Interior de SP)",
      "Campus USP Bauru (FOB / Medicina - Interior de SP)",
      "Campus USP São Carlos (EESC / ICMC - Interior de SP)",
      "Campus USP Piracicaba (ESALQ - Interior de SP)",
      "Campus USP Lorena (EEL - Vale do Paraíba / Interior)",
      "Campus USP Pirassununga (FZEA - Interior de SP)"
    ],
    websiteUrl: "https://www.usp.br",
    admissionFormats: ["FUVEST", "ENEM-USP (Processo ENEM)", "Vagas Olímpicas"],
    description: "Líder de pesquisa e excelência na América Latina com campi completos na capital e nos principais polos universitários do interior paulista.",
    highlights: ["Pedagogia na FEUSP (Capital) e FFCLRP (Ribeirão Preto)", "Medicina em São Paulo, Ribeirão Preto e Bauru", "Engenharia em São Paulo e São Carlos"]
  },
  {
    id: "unicamp",
    name: "Universidade Estadual de Campinas",
    shortName: "UNICAMP",
    type: "publica",
    category: "estadual",
    region: "Sudeste",
    state: "SP",
    city: "Campinas",
    campuses: [
      "Campus Barão Geraldo (Campinas - Sede)",
      "Faculdade de Tecnologia / FCA (Limeira - Interior de SP)",
      "Faculdade de Odontologia de Piracicaba (Piracicaba - Interior de SP)"
    ],
    websiteUrl: "https://www.unicamp.br",
    admissionFormats: ["Vestibular COMVEST", "Edital ENEM-Unicamp", "Vagas Olímpicas"],
    description: "Polo de inovação, biotecnologia, medicina e tecnologia avançada do estado de São Paulo com campi em Campinas, Limeira e Piracicaba.",
    highlights: ["Faculdade de Educação em Campinas (Pedagogia)", "Odontologia em Piracicaba", "Engenharias e Administração em Limeira"]
  },
  {
    id: "unesp",
    name: "Universidade Estadual Paulista",
    shortName: "UNESP",
    type: "publica",
    category: "estadual",
    region: "Sudeste",
    state: "SP",
    city: "São Paulo",
    campuses: [
      "Campus São Paulo - Instituto de Artes (Capital)",
      "Campus Araraquara (FCL / Pedagogia / Odonto - Interior)",
      "Campus Bauru (FAAC / Pedagogia / Engenharias - Interior)",
      "Campus Botucatu (Faculdade de Medicina - Interior)",
      "Campus Franca (FCHS / Direito e Serviço Social - Interior)",
      "Campus Marília (FFC / Pedagogia e Filosofia - Interior)",
      "Campus Presidente Prudente (FCT / Pedagogia - Interior)",
      "Campus Rio Claro (IB / Pedagogia - Interior)",
      "Campus São José do Rio Preto (IBILCE / Pedagogia e Letras - Interior)"
    ],
    websiteUrl: "https://www2.unesp.br",
    admissionFormats: ["Vestibular VUNESP", "Edital ENEM-UNESP"],
    description: "A universidade pública com a maior capilaridade do Brasil, presente em 24 cidades do interior de São Paulo com forte inserção regional.",
    highlights: ["Pedagogia em 7 campi no interior", "Medicina em Botucatu", "Direito e Serviço Social em Franca"]
  },
  {
    id: "unifesp",
    name: "Universidade Federal de São Paulo",
    shortName: "UNIFESP",
    type: "publica",
    category: "federal",
    region: "Sudeste",
    state: "SP",
    city: "São Paulo",
    campuses: [
      "Campus São Paulo - Escola Paulista de Medicina (Capital)",
      "Campus Guarulhos - Escola de Filosofia, Letras e Humanas (Pedagogia/História)",
      "Campus Baixada Santista (Santos - Litoral / Interior)",
      "Campus São José dos Campos - Instituto de Ciência e Tecnologia (Interior)",
      "Campus Diadema - Ciências Farmacêuticas e Químicas",
      "Campus Osasco - Escola Paulista de Política, Economia e Negócios"
    ],
    websiteUrl: "https://www.unifesp.br",
    admissionFormats: ["SISU", "Vestibular Misto UNIFESP (Medicina)"],
    description: "Universidade federal de prestígio internacional com campus histórico de Medicina na capital e campi em Guarulhos, Santos, São José e Diadema.",
    highlights: ["Pedagogia no Campus Guarulhos", "Ciências da Saúde no Campus Santos", "Medicina na Escola Paulista de Medicina"]
  },
  {
    id: "ufmg",
    name: "Universidade Federal de Minas Gerais",
    shortName: "UFMG",
    type: "publica",
    category: "federal",
    region: "Sudeste",
    state: "MG",
    city: "Belo Horizonte",
    campuses: [
      "Campus Pampulha (Belo Horizonte - Capital)",
      "Campus Saúde (Belo Horizonte - Capital)",
      "ICA - Instituto de Ciências Agrárias (Montes Claros - Norte de Minas / Interior)",
      "Campus Tiradentes (Interior)"
    ],
    websiteUrl: "https://www.ufmg.br",
    admissionFormats: ["SISU", "Vestibular Próprio (Música/Belas Artes)"],
    description: "Líder em inovação e pós-graduação no Brasil com ampla oferta de cursos na capital e no polo de Montes Claros.",
    highlights: ["Faculdade de Educação na Pampulha (Pedagogia)", "Medicina em Belo Horizonte e Montes Claros", "Mais de 6.000 vagas anuais via SISU"]
  },
  {
    id: "ufba",
    name: "Universidade Federal da Bahia",
    shortName: "UFBA",
    type: "publica",
    category: "federal",
    region: "Nordeste",
    state: "BA",
    city: "Salvador",
    campuses: [
      "Campus Canela (Salvador - Capital)",
      "Campus Federação / Ondina (Salvador - Capital)",
      "Campus São Lázaro (Salvador - Capital)",
      "IMS / CAT - Instituto Multidisciplinar em Saúde (Vitória da Conquista - Interior da BA)",
      "Campus Camaçari - Instituto de Ciência, Tecnologia e Inovação (Região Metropolitana)"
    ],
    websiteUrl: "https://www.ufba.br",
    admissionFormats: ["SISU", "Vestibular Próprio (Artes)"],
    description: "Berço do pensamento crítico e da educação superior no Brasil com campi em Salvador, Vitória da Conquista e Camaçari.",
    highlights: ["Pedagogia na Faculdade de Educação em Salvador", "Medicina em Salvador e Vitória da Conquista", "Bacharelados Interdisciplinares (BI)"]
  },
  {
    id: "ufpe",
    name: "Universidade Federal de Pernambuco",
    shortName: "UFPE",
    type: "publica",
    category: "federal",
    region: "Nordeste",
    state: "PE",
    city: "Recife",
    campuses: [
      "Campus Universitário Joaquim Amazonas (Recife - Capital)",
      "CAA - Centro Acadêmico do Agreste (Caruaru - Agreste Pernambucano / Interior)",
      "CAV - Centro Acadêmico de Vitória (Vitória de Santo Antão - Zona da Mata / Interior)"
    ],
    websiteUrl: "https://www.ufpe.br",
    admissionFormats: ["SISU", "Vestibular Próprio (Música/Dança)"],
    description: "Centro de excelência do Nordeste com campus central no Recife e campi modernos no Agreste (Caruaru) e Zona da Mata (Vitória).",
    highlights: ["Pedagogia no Recife e em Caruaru (CAA)", "Medicina no Recife, Caruaru e Vitória", "Centro de Informática (CIn)"]
  },
  {
    id: "ufc",
    name: "Universidade Federal do Ceará",
    shortName: "UFC",
    type: "publica",
    category: "federal",
    region: "Nordeste",
    state: "CE",
    city: "Fortaleza",
    campuses: [
      "Campus Benfica - Humanidades e Educação (Fortaleza - Capital)",
      "Campus Pici - Tecnologia e Ciências (Fortaleza - Capital)",
      "Campus Porangabussu - Saúde e Medicina (Fortaleza - Capital)",
      "Campus Sobral (Sobral - Interior do Ceará)",
      "Campus Quixadá (Quixadá - Sertão Central / Interior)",
      "Campus Crateús (Crateús - Sertão dos Inhamuns / Interior)",
      "Campus Russas (Russas - Vale do Jaguaribe / Interior)"
    ],
    websiteUrl: "https://www.ufc.br",
    admissionFormats: ["SISU"],
    description: "Principal polo educacional e científico do Ceará com forte interiorização em Sobral, Quixadá, Crateús e Russas.",
    highlights: ["Pedagogia no Campus Benfica (Fortaleza) e Campus Crateús", "Medicina em Fortaleza e Sobral", "Campus Quixadá referência nacional em TI"]
  },
  {
    id: "ufrn",
    name: "Universidade Federal do Rio Grande do Norte",
    shortName: "UFRN",
    type: "publica",
    category: "federal",
    region: "Nordeste",
    state: "RN",
    city: "Natal",
    campuses: [
      "Campus Central - Natal (Capital)",
      "CERES - Centro de Ensino Superior do Seridó (Caicó - Interior do RN)",
      "Campus Currais Novos (Currais Novos - Interior do RN)",
      "FACISA - Faculdade de Ciências da Saúde (Santa Cruz - Interior do RN)"
    ],
    websiteUrl: "https://www.ufrn.br",
    admissionFormats: ["SISU"],
    description: "Referência em inovação tecnológica com o Instituto Metrópole Digital e campi estruturados em Caicó, Currais Novos e Santa Cruz.",
    highlights: ["Pedagogia em Natal, Caicó e Currais Novos", "Medicina em Natal e Caicó", "Instituto do Cérebro"]
  },
  {
    id: "unb",
    name: "Universidade de Brasília",
    shortName: "UnB",
    type: "publica",
    category: "federal",
    region: "Centro-Oeste",
    state: "DF",
    city: "Brasília",
    campuses: [
      "Campus Universitário Darcy Ribeiro - Asa Norte (Brasília - Plano Piloto)",
      "Campus Faculdade de Ceilândia - FCE (Ceilândia - Saúde / Enfermagem)",
      "Campus Faculdade do Gama - FGA (Gama - Engenharias e Software)",
      "Campus Faculdade de Planaltina - FUP (Planaltina - Educação do Campo e Meio Ambiente)"
    ],
    websiteUrl: "https://www.unb.br",
    admissionFormats: ["PAS UnB", "SISU", "Vestibular Próprio UnB", "ENEM UnB"],
    description: "Universidade da capital da República, modelo pedagógico democrático concebido por Darcy Ribeiro e Anísio Teixeira.",
    highlights: ["Pedagogia na Faculdade de Educação (Darcy Ribeiro)", "Campus Ceilândia (Enfermagem, Fisioterapia, Saúde Coletiva)", "Campus Gama (Engenharia de Software e Aeroespacial)"]
  },
  {
    id: "ufpa",
    name: "Universidade Federal do Pará",
    shortName: "UFPA",
    type: "publica",
    category: "federal",
    region: "Norte",
    state: "PA",
    city: "Belém",
    campuses: [
      "Campus Universitário de Belém - Guamá (Belém - Capital)",
      "Campus Universitário de Abaetetuba (Interior do PA)",
      "Campus Universitário de Altamira (Interior do PA)",
      "Campus Universitário de Bragança (Interior do PA)",
      "Campus Universitário de Cametá (Interior do PA)",
      "Campus Universitário de Castanhal (Interior do PA)",
      "Campus Universitário de Marabá (Interior do PA)",
      "Campus Universitário de Santarém (Interior do PA)",
      "Campus Universitário de Tucuruí (Interior do PA)"
    ],
    websiteUrl: "https://www.ufpa.br",
    admissionFormats: ["PS UFPA (Nota do ENEM)", "Transferência"],
    description: "Maior universidade pública da Amazônia, com mais de 10 campi distribuídos por todo o estado do Pará.",
    highlights: ["Pedagogia em Belém, Abaetetuba, Altamira, Bragança, Cametá e Castanhal", "Medicina em Belém e Altamira", "Liderança mundial em estudos amazônicos"]
  },
  {
    id: "ufsc",
    name: "Universidade Federal de Santa Catarina",
    shortName: "UFSC",
    type: "publica",
    category: "federal",
    region: "Sul",
    state: "SC",
    city: "Florianópolis",
    campuses: [
      "Campus Universitário Reitor João David Ferreira Lima - Trindade (Florianópolis - Capital)",
      "Campus Araranguá (Sul Catarinense / Interior)",
      "Campus Blumenau (Vale do Itajaí / Interior)",
      "Campus Curitibanos (Planalto Catarinense / Interior)",
      "Campus Joinville (Norte Catarinense / Interior)"
    ],
    websiteUrl: "https://www.ufsc.br",
    admissionFormats: ["Vestibular Unificado UFSC/IFSC", "SISU"],
    description: "Destaque em qualidade de vida universitária, engenharias de ponta, sustentabilidade e inovação na capital e no interior de SC.",
    highlights: ["Pedagogia no Centro de Ciências da Educação em Florianópolis", "Medicina em Florianópolis e Araranguá", "Engenharias em Joinville e Blumenau"]
  },
  {
    id: "ufpr",
    name: "Universidade Federal do Paraná",
    shortName: "UFPR",
    type: "publica",
    category: "federal",
    region: "Sul",
    state: "PR",
    city: "Curitiba",
    campuses: [
      "Campus Santos Andrade / Centro Politécnico / Botânico (Curitiba - Capital)",
      "Campus Toledo (Oeste do Paraná / Medicina - Interior)",
      "Campus Palotina (Setor Palotina / Agrárias e Veterinária - Interior)",
      "Campus Litoral - Matinhos (Litoral Paranaense / Interior)",
      "Campus Jandaia do Sul (Norte do Paraná / Interior)"
    ],
    websiteUrl: "https://www.ufpr.br",
    admissionFormats: ["Vestibular NC-UFPR", "SISU"],
    description: "Primeira universidade criada no Brasil (1912), com tradição centenária e campi em Curitiba, Toledo, Palotina e no Litoral.",
    highlights: ["Pedagogia no Setor de Educação em Curitiba e Matinhos", "Medicina em Curitiba e Toledo", "Campus Litoral com cursos comunitários"]
  },
  {
    id: "puc-rio",
    name: "Pontifícia Universidade Católica do Rio de Janeiro",
    shortName: "PUC-Rio",
    type: "privada",
    category: "privada",
    region: "Sudeste",
    state: "RJ",
    city: "Rio de Janeiro",
    campuses: ["Campus Gávea (Rio de Janeiro - Capital)"],
    websiteUrl: "https://www.puc-rio.br",
    admissionFormats: ["Vestibular Próprio", "Nota do ENEM", "PROUNI", "FIES"],
    description: "Instituição comunitária filantrópica de renome internacional com bolsas de 100% via PROUNI.",
    highlights: ["Pedagogia e Educação na Gávea", "Instituto Gênesis", "Bolsas PROUNI integrais"]
  },
  {
    id: "puc-sp",
    name: "Pontifícia Universidade Católica de São Paulo",
    shortName: "PUC-SP",
    type: "privada",
    category: "privada",
    region: "Sudeste",
    state: "SP",
    city: "São Paulo",
    campuses: [
      "Campus Montecarmelo / Perdizes (São Paulo - Capital)",
      "Campus Consolação (São Paulo - Capital)",
      "Campus Sorocaba - Faculdade de Ciências Médicas e da Saúde (Sorocaba - Interior)"
    ],
    websiteUrl: "https://www.pucsp.br",
    admissionFormats: ["Vestibular Próprio", "Nota do ENEM", "PROUNI", "FIES"],
    description: "Referência histórica em Direitos Humanos, Direito, Psicologia, Pedagogia e Educação com campus em São Paulo e Sorocaba.",
    highlights: ["Pedagogia em Perdizes", "Medicina em Sorocaba", "Ampla concessão de bolsas PROUNI"]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { UNIVERSITIES_DATA };
}
