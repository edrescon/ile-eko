// Catálogo Oficial de Cursos de Graduação por Universidade
// Fonte: Microdados do Censo da Educação Superior (INEP / MEC)
// Dados oficiais das Instituições de Ensino Superior do Brasil

const INEP_COURSES_DATA = {
  "unb": [
    {
      "nome": "Abi - Artes Cênicas",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Design",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Educação Física",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Engenharia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - História",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Língua Portuguesa",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Francês",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Inglês",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Música",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Psicologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agronomia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas - Interpretação Teatral",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Aparecida de Goiânia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Brasiléia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Cruzeiro do Sul",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Rio Branco",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Barretos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Itapetininga",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Santos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Política",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Ambientais",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Naturais",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais - Antropologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais - Sociologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Computação",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Audiovisual",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Comunicação Organizacional",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Publicidade E Propaganda",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design - Programação Visual",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design - Projeto Do Produto",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Buritis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Barretos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Santo Antônio da Patrulha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Sarandi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Canelinha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Aeroespacial",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Automotiva",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Energia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Redes De Comunicação",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Software",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Eletrônica",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecatrônica - Controle E Automação",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Águas Lindas de Goiás",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Itapetininga",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geofisica",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Anápolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Santo Antônio do Descoberto",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Carinhanha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Cruzeiro do Sul",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Rio Branco",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Barretos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Itapetininga",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Ambiental",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Agronegócios",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Políticas Públicas",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Do Agronegócio",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua De Sinais Brasileira/Português Como Segunda Língua",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua E Literatura Japonesa",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Espanhola E Literatura Espanhola E Hispano-Americana",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Inglesa E Respectiva Literatura",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Inglesa E Respectiva Literatura",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "Anápolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "Cavalcante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "Santo Antônio do Descoberto",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "Cristalândia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa E Respectiva Literatura",
      "municipio": "Itapetininga",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português Do Brasil Como Segunda Língua",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Tradução Espanhol",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Tradução Francês",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Tradução Inglês",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Línguas Estrangeiras Aplicadas Ao Multilinguismo E À Sociedade Da Informação",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Museologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Alexânia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Alto Paraíso de Goiás",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Anápolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Goiás",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Posse",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Araras",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Itapetininga",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Santos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Canelinha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música - Composição",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Regência",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Alto Paraíso de Goiás",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Anápolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Cavalcante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Cezarina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Santo Antônio do Descoberto",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Carinhanha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Ipatinga",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Itapetininga",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Psicologia",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia - Psicólogo",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Tecnológica",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Saúde Coletiva",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Brasília",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Alto Paraíso de Goiás",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Cuiabá",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Vitória",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Araras",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teoria, Crítica E História Da Arte",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Brasília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "unicamp": [
    {
      "nome": "Abi - Física, Matemática/Matemática Aplicada E Computacional",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Análise E Desenvolvimento De Sistemas",
      "municipio": "Limeira",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Do Esporte",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Construção De Edifícios",
      "municipio": "Limeira",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Controle Ambiental",
      "municipio": "Limeira",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agrícola",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Manufatura",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Telecomunicações",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Transportes",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Física",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estudos Literários",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Linguística",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Programa De Formação Interdisciplinar Superior",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Campinas",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Tecnológica",
      "municipio": "Campinas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Limeira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Tecnologia Em Controle Ambiental",
      "municipio": "Limeira",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    }
  ],
  "usp": [
    {
      "nome": "Abi - Artes Cênicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Artes Visuais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciclo Básico Composição/Regência",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciclo Básico Materiais/Metalúrgica/Nuclear",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biomédicas",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Exatas",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Economia Empresarial E Controladoria",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Educação Física",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Educação Física E Esporte",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Engenharia Elétrica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática Aplicada",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática Aplicada E Computacional",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Música",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Música",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi Ciclo Básico Minas/Petróleo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas Com Habilitação Em Cenografia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas Com Habilitação Em Direção Teatral",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas Com Habilitação Em Interpretação Teatral",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas Com Habilitação Em Teoria Do Teatro",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais Com Habilitação Em Escultura",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais Com Habilitação Em Gravura",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais Com Habilitação Em Multimídia E Intermídia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais Com Habilitação Em Pintura",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Astronomia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia E Ciência Da Informação",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia E Ciência Da Informação",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência De Dados",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Agrárias",
      "municipio": "Piracicaba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Piracicaba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Ribeirão Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Ênfase Em Biologia Ambiental",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Ênfase Em Biologia Evolutiva",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Ênfase Em Biologia Molecular E Tecnológica",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biomédicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biomédicas - Ênfase Em Biotecnologia Em Saúde",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biomédicas - Ênfase Em Ciências Básicas Da Saúde",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Da Natureza",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências De Computação",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Dos Alimentos",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas Com Habilitação Em Física",
      "municipio": "São Carlos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas Com Habilitação Em Matemática",
      "municipio": "São Carlos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas Com Habilitação Em Química",
      "municipio": "São Carlos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Físicas E Biomoleculares",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Físicas E Biomoleculares - Ênfase Tecnológica",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Fundamentais Para A Saúde",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Moleculares",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social Com Habilitação Em Editoração",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social Com Habilitação Em Publicidade E Propaganda",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Economia Empresarial E Controladoria Com Habilitação Em Contabilidade",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Economia Empresarial E Controladoria Com Habilitação Em Economia",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Artística Com Habilitação Em Música",
      "municipio": "Ribeirão Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física Com Ênfase Em Treinamento E Gestão No Esporte",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física E Esporte - Ênfase Em Educação Física E Saúde",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física E Esporte - Ênfase Em Esporte",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física E Saúde",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educomunicação",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Ribeirão Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Aeronáutica",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agronômica",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Lorena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Bioquímica",
      "municipio": "Lorena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Pirassununga",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Biossistemas",
      "municipio": "Pirassununga",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação - Ênfase Sistemas Corporativos",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Lorena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais E Manufatura",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Minas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Petróleo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Lorena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica  - Ênfase Em Computação",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica - Ênfase Em Automação E Controle",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica - Ênfase Em Eletrônica",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica - Ênfase Em Eletrônica E Sistemas Computacionais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica - Ênfase Em Energia E Automação Elétricas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica - Ênfase Em Sistemas De Energia E Automação",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica - Ênfase Em Telecomunicações",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Física",
      "municipio": "Lorena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Industrial Química",
      "municipio": "Lorena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica - Ênfase Em Mecânica Plena",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecatrônica",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecatrônica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Naval",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Nuclear",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Lorena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Esporte",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística E Ciência De Dados",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia E Bioquímica",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Finanças E Negócios",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Com Habilitação Em Óptica E Fotônica",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Com Habilitação Teórico - Experimental",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Computacional",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Médica",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Médica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geociências E Educação Ambiental",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geofisica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gerontologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Ambiental",
      "municipio": "Piracicaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Ambiental",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Políticas Públicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Informática Biomédica",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Lazer E Turismo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Alemão",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Árabe",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Armênio",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Chinês",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Coreano",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Grego",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Hebraico",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Japonês",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Latim",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Russo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras: Linguística",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Marketing",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São Carlos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada A Negócios",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada Com Habilitação Em Ciências Biológicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada Com Habilitação Em Controle E Automação",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada Com Habilitação Em Métodos Matemáticos",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada Com Habilitação Em Sistemas E Controle",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computação Científica",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Atuária",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Ciências Biológicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Comunicação Científica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Estatística Econômica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Fisiologia E Biofísica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Mecatrônica E Sistemas Mecânicos",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Métodos Matemáticos",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Saúde Animal",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Saúde Pública",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada E Computacional Com Habilitação Em Sistemas E Controle",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Pirassununga",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Meteorologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Flauta",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Percussão",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Piano",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Viola Caipira",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Violão",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Violoncelo",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Canto E Arte Lírica",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Canto E Arte Lírica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Composição",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Cordas - Ênfase Em Viola",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Cordas - Ênfase Em Violino",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Cordas - Ênfase Em Violoncelo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Cordas Dedilhadas - Ênfase Em Violão",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Clarinete",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Fagote",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Flauta",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Oboé",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Trombone",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Trompa",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Trompete",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Sopro - Ênfase Em Tuba",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Teclado - Ênfase Em Órgão",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento De Teclado - Ênfase Em Piano",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Instrumento Percussão",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música Com Habilitação Em Regência",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição E Metabolismo",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Obstetrícia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Ribeirão Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia - Formação De Psicólogo",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia - Formação De Psicólogo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Ribeirão Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química - Habilitação Fundamental",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química - Habilitação Tecnológica - Ênfase Ambiental",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química - Habilitação Tecnológica - Ênfase Em Alimentos",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química - Habilitação Tecnológica - Ênfase Em Materiais",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química - Habilitação Tecnológica - Ênfase Gestão De Qualidade",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Com Ênfase Em Bioquímica E Biologia Molecular",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Com Ênfase Em Biotecnologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Com Ênfase Em Química Ambiental",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Com Ênfase Química Tecnológica",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Com Habilitação Em Química Ambiental",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Com Habilitação Em Química Forense",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Com Habilitação Em Química Tecnológica, Biotecnologia E Agroindustria",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Públicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Saúde Pública",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "São Carlos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Superior Do Audiovisual",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Ribeirão Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Têxtil E Moda",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Pirassununga",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "unesp": [
    {
      "nome": "Abi - Artes Visuais",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Artes Visuais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Assis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Ilha Solteira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Jaboticabal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Design",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Educação Física",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Educação Física",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "Guaratinguetá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Ourinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - História",
      "municipio": "Franca",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras",
      "municipio": "Assis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Jaboticabal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Tupã",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Bauru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Assis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Bauru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Botucatu",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Ilha Solteira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Ilha Solteira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Jaboticabal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Jaboticabal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio Claro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "São Vicente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "São Vicente",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biomédicas",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Da Computação",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Araraquara",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Marília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação: Rádio, Televisão E Internet",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design De Produto",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design Gráfico",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Franca",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ecologia",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Bauru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Presidente Prudente",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Rio Claro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Aeronáutica",
      "municipio": "São João da Boa Vista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agronômica",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agronômica",
      "municipio": "Dracena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agronômica",
      "municipio": "Ilha Solteira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agronômica",
      "municipio": "Jaboticabal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agronômica",
      "municipio": "Registro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Sorocaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Cartográfica E De Agrimensura",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Guaratinguetá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Ilha Solteira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Bioprocessos E Biotecnologia",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Bioprocessos E Biotecnologia",
      "municipio": "Assis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Bioprocessos E Biotecnologia",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Biossistemas",
      "municipio": "Tupã",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Sorocaba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Energia",
      "municipio": "Rosana",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Guaratinguetá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Pesca",
      "municipio": "Registro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Guaratinguetá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Itapeva",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Guaratinguetá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Ilha Solteira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Eletrônica E De Telecomunicações",
      "municipio": "São João da Boa Vista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Industrial - Madeira",
      "municipio": "Itapeva",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Guaratinguetá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Ilha Solteira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Marília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Bauru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Guaratinguetá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Guaratinguetá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Ilha Solteira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Presidente Prudente",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Rio Claro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Biológica",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Computacional",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física De Materiais",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física Médica",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Ourinhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Ourinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Presidente Prudente",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Presidente Prudente",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Rio Claro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Franca",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Franca",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "Araraquara",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Alemão",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Japonês",
      "municipio": "Assis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Tradução",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Bauru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Guaratinguetá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Ilha Solteira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Presidente Prudente",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio Claro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio Claro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Araçatuba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Jaboticabal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Meteorologia",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Composição E Regência",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Cordas",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Percussão",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Sopros",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Teclado",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Violão",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Araçatuba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Araraquara",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Bauru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Marília",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Presidente Prudente",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Rio Claro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Psicologia",
      "municipio": "Assis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Araraquara",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Bauru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Presidente Prudente",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "São José do Rio Preto",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Ambiental",
      "municipio": "São José do Rio Preto",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Tecnológica",
      "municipio": "Araraquara",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Tecnológica",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Franca",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Públicas",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Franca",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistema De Informação",
      "municipio": "Bauru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Marília",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Rosana",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Botucatu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Dracena",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Ilha Solteira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Jaboticabal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "uerj": [
    {
      "nome": "Administração",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Análise E Desenvolvimento De Sistemas",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arqueologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Petrópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Econômica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Ambientais",
      "municipio": "Cabo Frio",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Belford Roxo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Magé",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Nova Friburgo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Paracambi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Resende",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Biotecnologia E Produção",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Gestão Ambiental",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Construção Naval",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Desenho Industrial",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental E Sanitária",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Cartográfica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Resende",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Resende",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Resende",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Barra do Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Cabo Frio",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Mesquita",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Miracema",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Natividade",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Nova Friburgo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Paracambi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Teresópolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Três Rios",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Japonês",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Japonês",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Alemão",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Alemão",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Grego",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Grego",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Inglês",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Latim",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Latim",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Cabo Frio",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Angra dos Reis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Belford Roxo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Itaguaí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Magé",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Nova Friburgo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Paracambi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Petrópolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Resende",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "São Pedro da Aldeia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Teresópolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Três Rios",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Polímeros",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Processos Metalúrgicos",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Públicas",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufpa": [
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Agroecologia",
      "municipio": "Abaetetuba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agronomia",
      "municipio": "Altamira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agronomia",
      "municipio": "Cametá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Altamira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Bragança",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Soure",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Naturais",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Naturais",
      "municipio": "Bragança",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Naturais",
      "municipio": "Breves",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Naturais",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cinema E Audiovisual",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Jornalismo",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Publicidade E Propaganda",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Conservação E Restauro",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Desenvolvimento Rural",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Economia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo",
      "municipio": "Abaetetuba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo",
      "municipio": "Altamira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Especial Inclusiva",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Castanhal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Biomédica",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Tucuruí",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Costeira E Oceânica",
      "municipio": "Salinópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Da Computação",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Bioprocessos",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Castanhal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Tucuruí",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Energia",
      "municipio": "Ananindeua",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Exploração E Produção De Petróleo",
      "municipio": "Salinópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Ananindeua",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Pesca",
      "municipio": "Bragança",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Abaetetuba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Telecomunicações",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Tucuruí",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ferroviária E Logística",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Altamira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Tucuruí",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Naval",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Sanitaria E Ambiental",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Sanitária E Ambiental",
      "municipio": "Tucuruí",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Etnodesenvolvimento",
      "municipio": "Altamira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Abaetetuba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Ananindeua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Salinópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Tucuruí",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geofisica",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Altamira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Ananindeua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geoprocessamento",
      "municipio": "Ananindeua",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Ananindeua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Bragança",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Ciência E Tecnologia",
      "municipio": "Ananindeua",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Alemão",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Abaetetuba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Castanhal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Altamira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Bragança",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Soure",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Abaetetuba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Altamira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Bragança",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Breves",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Castanhal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Soure",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Licenciatura Integrada Em Ciências, Matemática E Linguagens",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Licenciatura Integrada Em Ciências, Matemática E Linguagens",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Licenciatura Intercultural Indígena",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Abaetetuba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Bragança",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Breves",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Castanhal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Salinópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Altamira",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Castanhal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Meteorologia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Museologia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Abaetetuba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Altamira",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Bragança",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Breves",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Cametá",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Castanhal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Produção Cênica",
      "municipio": "Belém",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Produção Multimídia",
      "municipio": "Belém",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Ananindeua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Industrial",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Breves",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistema De Informação",
      "municipio": "Castanhal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Cametá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Belém",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Belém",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufrn": [
    {
      "nome": "Administração",
      "municipio": "Currais Novos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Caicó",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Caraúbas",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Lajes",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Macaíba",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Martins",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Nova Cruz",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Análise E Desenvolvimento De Sistemas",
      "municipio": "Macaíba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Guamaré",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Macau",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Parnamirim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Caicó",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Audiovisual",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Publicidade E Propaganda",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Radialismo",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Caicó",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ecologia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Especial Inclusiva",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Especial Inclusiva",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Especial Inclusiva",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Guamaré",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Lajes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Macau",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Marcelino Vieira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Martins",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Intercultural Indígena",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Santa Cruz",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agronômica",
      "municipio": "Macaíba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Biomédica",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Da Computação",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Aquicultura",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Petróleo",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Currais Novos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Software",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Telecomunicações",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Macaíba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecatrônica",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Têxtil",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Lajes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Martins",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Santa Cruz",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geofisica",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Caicó",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Lajes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Macau",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Marcelino Vieira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Martins",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geologia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Cooperativas",
      "municipio": "Natal",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Políticas Públicas",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Hospitalar",
      "municipio": "Natal",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Caicó",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Caraúbas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Lajes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Parnamirim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Interdisciplinar Em Ciência E Tecnologia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Humanidades",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Caraúbas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Macau",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Marcelino Vieira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Parnamirim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa E Libras",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Inglês",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Lajes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Macau",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Martins",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Medicina",
      "municipio": "Caicó",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Meteorologia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Santa Cruz",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Guamaré",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Lajes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Luís Gomes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Macau",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Marcelino Vieira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Martins",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Psicologia",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Santa Cruz",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Caicó",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Currais Novos",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Guamaré",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Macau",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Macaíba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Nova Cruz",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Parnamirim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química Do Petróleo",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Saúde Coletiva",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Caicó",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Natal",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Tecnologia Da Informação",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Currais Novos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Natal",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Macaíba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufpr": [
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Exatas",
      "municipio": "Jandaia do Sul",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Exatas",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Exatas",
      "municipio": "Pontal do Paraná",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Educação Física",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Enfermagem",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - História",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Matinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agroecologia",
      "municipio": "Matinhos",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agronomia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agronomia",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Análise E Desenvolvimento De Sistemas",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes",
      "municipio": "Matinhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "Palotina",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências",
      "municipio": "Matinhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Ambientais",
      "municipio": "Matinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Palotina",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Física",
      "municipio": "Jandaia do Sul",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Física",
      "municipio": "Palotina",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Física",
      "municipio": "Pontal do Paraná",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Matemática",
      "municipio": "Jandaia do Sul",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Matemática",
      "municipio": "Palotina",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Matemática",
      "municipio": "Pontal do Paraná",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Química",
      "municipio": "Jandaia do Sul",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Química",
      "municipio": "Palotina",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Exatas - Química",
      "municipio": "Pontal do Paraná",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Computação",
      "municipio": "Jandaia do Sul",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Computação",
      "municipio": "Palotina",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Institucional",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Jornalismo",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Publicidade E Propaganda",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Relações Públicas",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design De Produto",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design Gráfico",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo - Ciências Da Natureza",
      "municipio": "Matinhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Especial E Inclusiva",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Especial E Inclusiva",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Matinhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agrícola",
      "municipio": "Jandaia do Sul",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental E Sanitária",
      "municipio": "Pontal do Paraná",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Cartográfica E De Agrimensura",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Pontal do Paraná",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Jandaia do Sul",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Aquicultura",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Aquicultura",
      "municipio": "Pontal do Paraná",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Bioprocessos E Biotecnologia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Bioprocessos E Biotecnologia",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Energia",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Jandaia do Sul",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Industrial Madeireira",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística E Ciência De Dados",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Expressão Gráfica",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Matinhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Ambiental",
      "municipio": "Matinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Cultural",
      "municipio": "",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão Cultural",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão Da Informação",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Da Qualidade",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Negócios Imobiliários",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Turismo",
      "municipio": "Matinhos",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão E Empreendedorismo",
      "municipio": "Matinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Imobiliária",
      "municipio": "Matinhos",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Pública",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História - Memória E Imagem",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Informática Biomédica",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Japonês",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Polonês",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Alemão",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol Ou Alemão Ou Grego Ou Latim",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Japonês",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Polonês",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Linguagem E Comunicação",
      "municipio": "Matinhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Luteria",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Industrial",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Toledo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Palotina",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Pontal do Paraná",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Produção Cênica",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Produção Cultural",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Publicidade E Propaganda",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Curitiba",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Públicas",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Saúde Coletiva",
      "municipio": "Matinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Secretariado",
      "municipio": "Curitiba",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Matinhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Curitiba",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "uff": [
    {
      "nome": "Administração",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Belford Roxo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Bom Jesus do Itabapoana",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Itaocara",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Nova Iguaçu",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Paracambi",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Três Rios",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Antropologia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Angra dos Reis",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Paracambi",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Rio Bonito",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "São Gonçalo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia E Documentação",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Ambiental",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Rio das Ostras",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Bom Jardim",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Bom Jesus do Itabapoana",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Pinheiral",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "São Francisco de Itabapoana",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Campos dos Goytacazes",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Naturais",
      "municipio": "Santo Antônio de Pádua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Campos dos Goytacazes",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Campos dos Goytacazes",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cinema E Audiovisual",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cinema E Audiovisual",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Computação",
      "municipio": "Santo Antônio de Pádua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Publicidade E Propaganda",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Desenho Industrial",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Rio das Ostras",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agrícola E Ambiental",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Agronegócios",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Petróleo",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Angra dos Reis",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Cantagalo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Paracambi",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Petrópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Rio das Ostras",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "São Gonçalo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Recursos Hídricos E Do Meio Ambiente",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Telecomunicações",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estudos De Mídia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Santo Antônio de Pádua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geofisica",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Angra dos Reis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Campos dos Goytacazes",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Campos dos Goytacazes",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Campos dos Goytacazes",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Campos dos Goytacazes",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Hotelaria",
      "municipio": "Niterói",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Educação Do Campo",
      "municipio": "Santo Antônio de Pádua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras",
      "municipio": "Itaperuna",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras",
      "municipio": "Nova Friburgo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras",
      "municipio": "Paracambi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras",
      "municipio": "Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras",
      "municipio": "São Francisco de Itabapoana",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Alemão",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Alemão",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Grego",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Grego",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Latim",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Angra dos Reis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Bom Jesus do Itabapoana",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Cantagalo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Itaocara",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Itaperuna",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Macaé",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Paracambi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Resende",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio Bonito",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Santo Antônio de Pádua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Santo Antônio de Pádua",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Saquarema",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "São Fidélis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "São Francisco de Itabapoana",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "São Pedro da Aldeia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Volta Redonda",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Medicina",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Angra dos Reis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Santo Antônio de Pádua",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Políticas Públicas",
      "municipio": "Angra dos Reis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Processos Gerenciais",
      "municipio": "Niterói",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Produção Cultural",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Produção Cultural",
      "municipio": "Rio das Ostras",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Campos dos Goytacazes",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Rio das Ostras",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Volta Redonda",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Volta Redonda",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Industrial",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Angra dos Reis",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Barra do Piraí",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Belford Roxo",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Itaperuna",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Niterói",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Nova Friburgo",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Petrópolis",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Resende",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Rio Bonito",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "São Gonçalo",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "Três Rios",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Campos dos Goytacazes",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Rio das Ostras",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Angra dos Reis",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Barra do Piraí",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Belford Roxo",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Cantagalo",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Duque de Caxias",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Itaguaí",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Itaocara",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Itaperuna",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Niterói",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Nova Iguaçu",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Piraí",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Rio Bonito",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Rio das Flores",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Saquarema",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "São Fidélis",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "São Gonçalo",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Três Rios",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Computação",
      "municipio": "Volta Redonda",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sociologia",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Niterói",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufmg": [
    {
      "nome": "Abi - Artes Visuais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - História",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Música",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Teatro",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Montes Claros",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agronomia",
      "municipio": "Montes Claros",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Antropologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Antropologia E Arqueologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Aquacultura",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arqueologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência De Dados",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Contagem",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Do Estado",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Socioambientais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cinema De Animação E Artes Digitais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Conservação E Restauração De Bens Culturais Móveis",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Controladoria E Finanças",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design De Moda",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Bilíngue De Surdos",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Aeroespacial",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Agrícola E Ambiental",
      "municipio": "Montes Claros",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Montes Claros",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Minas",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Sistemas",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Montes Claros",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica E Engenharia De Materiais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Formação Intercultural Para Educadores Indígenas",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Serviços De Saúde",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Pública",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Computacional",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Museologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia Intercultural Indígena",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Publicidade E Propaganda",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Contagem",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Governador Valadares",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química Tecnológica",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Radiologia",
      "municipio": "Belo Horizonte",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Econômicas Internacionais",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Públicas",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Belo Horizonte",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Belo Horizonte",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Montes Claros",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufba": [
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Dança",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Física",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - História",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Vernáculas",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Vernáculas E Língua Estrangeira Moderna",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Língua Estrangeira Moderna Ou Clássica",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Matemática",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Ipupiara",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Itaberaba",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Rio Real",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública E Gestão Social",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Ilhéus",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Juazeiro",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Santo Amaro",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia E Documentação",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Canto Lírico",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Naturais",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Composição E Regência",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Computação",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação - Produção Em Comunicação E Cultura",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Barreiras",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Brumado",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Camaçari",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Esplanada",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Feira de Santana",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Itabuna",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Juazeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Seabra",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Teixeira de Freitas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Dança",
      "municipio": "Valença",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Desenho E Plástica",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design De Interiores",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Da Computação",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Agrimensura E Cartográfica",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação De Processos",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Minas",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Petróleo",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Camaçari",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Sanitaria E Ambiental",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estudo De Gênero E Diversidade",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gastronomia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geofisica",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Do Turismo E Desenvolvimento Sustentável",
      "municipio": "",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão Do Turismo E Desenvolvimento Sustentável",
      "municipio": "Camaçari",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão Do Turismo E Desenvolvimento Sustentável",
      "municipio": "Itaberaba",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão Do Turismo E Desenvolvimento Sustentável",
      "municipio": "Juazeiro",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão Do Turismo E Desenvolvimento Sustentável",
      "municipio": "Salvador",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão Do Turismo E Desenvolvimento Sustentável",
      "municipio": "Valença",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Instrumento",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Artes",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Ciência E Tecnologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Ciência, Tecnologia E Inovação",
      "municipio": "Camaçari",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Humanidades",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Saúde",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Estrangeira",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Estrangeira",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras Vernáculas",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras Vernáculas",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras Vernáculas - Língua Estrangeira",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras Vernáculas -Português - Língua Estrangeira",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Licenciatura Intercultural Indígena",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Brumado",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Ibotirama",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Ipirá",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Irecê",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Itaberaba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Juazeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Santo Amaro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Santo Estêvão",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Serrinha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Vitória da Conquista",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Medicina",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Museologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Amargosa",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Barreiras",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Paulo Afonso",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Serrinha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música",
      "municipio": "Vitória da Conquista",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Música Popular",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Barreiras",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Euclides da Cunha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Guanambi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Ipirá",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Ipupiara",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Itaberaba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Itapicuru",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Jacobina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Santo Amaro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Sapeaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Vitória da Conquista",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Psicologia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Vitória da Conquista",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Saúde Coletiva",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Secretariado Executivo",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Segurança Pública",
      "municipio": "",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Alagoinhas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Feira de Santana",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Irecê",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Juazeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Salvador",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Valença",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Teatro",
      "municipio": "Vitória da Conquista",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Transporte Terrestre",
      "municipio": "Salvador",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Salvador",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufpe": [
    {
      "nome": "Abi - Engenharia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arqueologia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Política",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Jaboatão dos Guararapes",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Limoeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Santa Cruz do Capibaribe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Surubim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Vitória de Santo Antão",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Ênfase Em Ciências Ambientais",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Carpina",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Limoeiro",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Ouricuri",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Palmares",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Pesqueira",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Petrolina",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Salgueiro",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Santa Cruz do Capibaribe",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Surubim",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cinema E Audiovisual",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Carpina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Limoeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Palmares",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Santa Cruz do Capibaribe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Tabira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Educação Física",
      "municipio": "Vitória de Santo Antão",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Vitória de Santo Antão",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Vitória de Santo Antão",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Biomédica",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Cartográfica E De Agrimensura",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Da Computação",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Energia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Minas",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Telecomunicações",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Eletrônica",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Naval",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estudos De Mídia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Expressão Gráfica",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Afrânio",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Ouricuri",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Petrolina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Salgueiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geografia",
      "municipio": "Tabira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Geologia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Da Informação",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Salgueiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Hotelaria",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Intercultural Indígena",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Ciência E Tecnologia",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Carpina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Limoeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Pesqueira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Petrolina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Santa Cruz do Capibaribe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Surubim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Lingua Espanhola",
      "municipio": "Tabira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Limoeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Palmares",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Pesqueira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Petrolina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Santa Cruz do Capibaribe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Trindade",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Vitória de Santo Antão",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Carpina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Pesqueira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Petrolina",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Surubim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Tabira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Medicina",
      "municipio": "Caruaru",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Museologia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Canto",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Instrumento",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Vitória de Santo Antão",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Publicidade E Propaganda",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Caruaru",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Industrial",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Saúde Coletiva",
      "municipio": "Vitória de Santo Antão",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Secretariado Executivo",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Recife",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Recife",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufc": [
    {
      "nome": "Administração",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Beberibe",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Camocim",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Caucaia",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Maranguape",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Quixadá",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Russas",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Tauá",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Agronomia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Análise E Desenvolvimento De Sistemas",
      "municipio": "Itapajé",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Crateús",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Quixadá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Russas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência De Dados",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência De Dados",
      "municipio": "Itapajé",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Ambientais",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cinema E Audiovisual",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Publicidade E Propaganda",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design - Moda",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design Digital",
      "municipio": "Quixadá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Economia Ecológica",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental E Sanitária",
      "municipio": "Crateús",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental E Sanitária",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Crateús",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Russas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Quixadá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Energias Renováveis",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Minas",
      "municipio": "Crateús",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Pesca",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Petróleo",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Russas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Software",
      "municipio": "Quixadá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Software",
      "municipio": "Russas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Telecomunicações",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Teleinformática",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Russas",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Finanças",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Finanças",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Aracoiaba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Beberibe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Campos Sales",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Caucaia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Piquet Carneiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Quixeramobim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Russas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gastronomia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Da Qualidade",
      "municipio": "Fortaleza",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Políticas Públicas",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Educação Do Campo",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Camocim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Caucaia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Itapipoca",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Maranguape",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Quixeramobim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Beberibe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Caucaia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Itapipoca",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Meruoca",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Quixeramobim",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Russas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Aracoiaba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Beberibe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Brejo Santo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Caucaia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Itapipoca",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Limoeiro do Norte",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Maranguape",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Meruoca",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Russas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "São Gonçalo do Amarante",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português E Alemão",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Inglês",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Italiano",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Licenciatura Intercultural Indígena",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Aracoiaba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Beberibe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Brejo Santo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Caucaia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Maranguape",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Russas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Medicina",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Psicologia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Sobral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Aracoiaba",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Caucaia",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Jaguaribe",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Russas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Sobral",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Redes De Computadores",
      "municipio": "Quixadá",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Secretariado Executivo",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Segurança Da Informação",
      "municipio": "Itapajé",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Crateús",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Quixadá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas E Mídias Digitais",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufsc": [
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - História",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Alemão",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Espanhol",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Francês",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Inglês",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Italiano",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Língua Portuguesa",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Química",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração Pública",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Canelinha",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Criciúma",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Itapema",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Laguna",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Administração Pública",
      "municipio": "Palhoça",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Agronomia",
      "municipio": "Curitibanos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Agronomia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Animação",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Antropologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Informação",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência E Tecnologia",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência E Tecnologia De Alimentos",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Pato Branco",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Araranguá",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Balneário Piçarras",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Canoinhas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Itaiópolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Itapema",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Tubarão",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cinema",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design De Produto",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Do Campo",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Aeroespacial",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Automotiva",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil De Infraestrutura",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Aquicultura",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Araranguá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Blumenau",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Energia",
      "municipio": "Araranguá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Blumenau",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção Civil",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção Elétrica",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção Mecânica",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Transporte E Logística",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Eletrônica",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ferroviária E Metroviária",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Florestal",
      "municipio": "Curitibanos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecatrônica",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Naval",
      "municipio": "Joinville",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Sanitaria E Ambiental",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Têxtil",
      "municipio": "Blumenau",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Filosofia",
      "municipio": "Criciúma",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Filosofia",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Indaial",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Filosofia",
      "municipio": "Joinville",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Filosofia",
      "municipio": "Lages",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Filosofia",
      "municipio": "Videira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Araranguá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Alemão",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Alemão",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Espanhol",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Francês",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Inglês",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Italiano",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Fortaleza",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Fortaleza",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Marabá",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Marabá",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Ribeirão das Neves",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Santo André",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Santo André",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Araranguá",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Braço do Norte",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Canoinhas",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Indaial",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Joinville",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Palhoça",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Ponte Serrada",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Praia Grande",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Licenciatura Intercultural Indígena",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Blumenau",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Canelinha",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Joinville",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Laguna",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Otacílio Costa",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Videira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Medicina",
      "municipio": "Araranguá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina Veterinária",
      "municipio": "Curitibanos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Meteorologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Museologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Blumenau",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Blumenau",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Florianópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Tecnológica",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Secretariado Executivo",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Tecnologias Da Informação E Comunicação",
      "municipio": "Araranguá",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Zootecnia",
      "municipio": "Florianópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "ufrj": [
    {
      "nome": "Abi - Ciências Biológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Comunicação Social",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Engenharia",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Arabe",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Espanhol",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Frances",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Hebraico",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Ingles",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Italiano",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Latim",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Russo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Português - Alemão",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Literaturas De Língua Portuguesa",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquitetura E Urbanismo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas - Cenografia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas - Direção Teatral",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Cênicas - Indumentária",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais - Escultura",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Artes Visuais - Gravura",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Astronomia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia E Gestão De Unidades De Informação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Angra dos Reis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Macaé",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Três Rios",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Volta Redonda",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Biológicas - Biologia Marinha",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Biologia Vegetal",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Ecologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Genética",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas - Zoologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas: Biofísica",
      "municipio": "Duque de Caxias",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas: Biofísica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas: Biotecnologia",
      "municipio": "Duque de Caxias",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas: Microbiologia E Imunologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas: Modalidade Médica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Belford Roxo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Miracema",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Paracambi",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Resende",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "São Gonçalo",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Matemáticas E Da Terra",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Matemáticas E Da Terra - Analista De Suporte À Decisão",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Matemáticas E Da Terra - Ciências Da Terra E Patrimônio Natural",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Matemáticas E Da Terra - Sensoriamento Remoto E Geoprocessamento",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social  - Radialismo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Produção Editorial",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Social - Publicidade E Propaganda",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Comunicação Visual Design",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Conservação E Restauração",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Dança",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Defesa E Gestão Estratégica Internacional",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design De Interiores",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design Industrial",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Bioprocessos",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação E Informação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Petróleo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Eletrônica E De Computação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Matemática",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Naval E Oceânica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Nuclear",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estatística",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Expressão Gráfica",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Angra dos Reis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Itaperuna",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Macaé",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Paracambi",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Três Rios",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física",
      "municipio": "Volta Redonda",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Física Médica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gastronomia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Pública Para O Desenvolvimento Econômico E Social",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História Da Arte",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jornalismo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Libras",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Alemão",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Alemão",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Árabe",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Árabe",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Grego",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Grego",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Hebraico",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Hebraico",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Inglês",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Inglês",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Italiano",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Italiano",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Japonês",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Japonês",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Latim",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Latim",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Literaturas De Língua Portuguesa",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Literaturas De Língua Portuguesa",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Russo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Russo",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Aplicada",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Meteorologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Bandolim",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Canto",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Cavaquinho",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Clarineta",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Composição",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Contrabaixo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Cravo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Fagote",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Flauta",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Harpa",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Instrumento De Percussão",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Oboé",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Órgão",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Piano",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Regência Coral",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Regência De Banda",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Regência Orquestral",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Saxofone",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Trombone",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Trompa",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Trompete",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Tuba",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Viola",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Violão",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Violino",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Violoncelo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Musicoterapia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nanotecnologia",
      "municipio": "Duque de Caxias",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nanotecnologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Odontologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Paisagismo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pintura",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Angra dos Reis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Macaé",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Macaé",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Nova Iguaçu",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Química - Atribuiçôes Tecnológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Industrial",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Saúde Coletiva",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teoria Da Dança",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "unifesp": [
    {
      "nome": "Abi - Ciências Sociais",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Filosofia",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Geografia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - História",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Espanhol",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Frances",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras - Português - Ingles",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Abi - Letras Português",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Osasco",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biotecnologia",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências",
      "municipio": "Diadema",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Ambientais",
      "municipio": "Diadema",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Atuariais",
      "municipio": "Osasco",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Diadema",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Contábeis",
      "municipio": "Osasco",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Econômicas",
      "municipio": "Osasco",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Design Educacional",
      "municipio": "",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Design Educacional",
      "municipio": "São Paulo",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Direito",
      "municipio": "Osasco",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Educação Física",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Biomédica",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Materiais",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Petróleo",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Diadema",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Diadema",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fonoaudiologia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Geografia",
      "municipio": "São Paulo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História Da Arte",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Informática Em Saúde",
      "municipio": "São Paulo",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Ciência E Tecnologia",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Interdisciplinar Em Ciência E Tecnologia Do Mar - Bi/Li",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Espanhol",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Francês",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Inglês",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Português E Inglês",
      "municipio": "Guarulhos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Licenciatura Intercultural Indígena",
      "municipio": "Santos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática Computacional",
      "municipio": "São José dos Campos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Medicina",
      "municipio": "São Paulo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oceanografia",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Oftálmica",
      "municipio": "São Paulo",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Guarulhos",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Psicologia",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Diadema",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química Industrial",
      "municipio": "Diadema",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Radiologia",
      "municipio": "São Paulo",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Relações Internacionais",
      "municipio": "Osasco",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Santos",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "cefet-rj": [
    {
      "nome": "Administração",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Administração",
      "municipio": "Valença",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Da Computação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Ambiental",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Civil",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Alimentos",
      "municipio": "Valença",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Computação",
      "municipio": "Petrópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Nova Iguaçu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Controle E Automação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Itaguaí",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Nova Iguaçu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Telecomunicações",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Angra dos Reis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Elétrica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Eletrônica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Angra dos Reis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Itaguaí",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Nova Iguaçu",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Metalúrgica",
      "municipio": "Angra dos Reis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Nova Friburgo",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Petrópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Ambiental",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Turismo",
      "municipio": "",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Gestão De Turismo",
      "municipio": "Nova Friburgo",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão De Turismo",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "EaD"
    },
    {
      "nome": "Línguas Estrangeiras Aplicadas Às Negociações Internacionais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Petrópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Nova Friburgo",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas Para Internet",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Petrópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ],
  "unirio": [
    {
      "nome": "Administração Pública",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Arquivologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Atuação Cênica",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Bom Jesus do Itabapoana",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Miguel Pereira",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Piraí",
      "grau": "Bacharelado",
      "modalidade": "EaD"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biblioteconomia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biologia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Biomedicina",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Cenografia E Indumentária",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciência Política",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Ambientais",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Da Natureza",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Sociais",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direção",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Direito",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Enfermagem",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia De Produção",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Estética E Teoria Do Teatro",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Filosofia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Cantagalo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Miguel Pereira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Resende",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "História",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "História",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Letras - Língua Portuguesa",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Magé",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Miguel Pereira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Petrópolis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "São Gonçalo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Matemática",
      "municipio": "Três Rios",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Medicina",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Museologia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Canto",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Composição",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Instrumento",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Música Popular Brasileira",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Música - Regência",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Nutrição",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Barra do Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Bom Jesus do Itabapoana",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Cantagalo",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Itaocara",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Macaé",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Miguel Pereira",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Natividade",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Niterói",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Piraí",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Rio Bonito",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Rio das Flores",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Santa Maria Madalena",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Saquarema",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "São Fidélis",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "São Francisco de Itabapoana",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Três Rios",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Pedagogia",
      "municipio": "Volta Redonda",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Serviço Social",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Sistemas De Informação",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Teatro",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Turismo",
      "municipio": "Macaé",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Turismo",
      "municipio": "Rio Bonito",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    },
    {
      "nome": "Turismo",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Turismo",
      "municipio": "Rio de Janeiro",
      "grau": "Licenciatura",
      "modalidade": "EaD"
    }
  ],
  "ifrj": [
    {
      "nome": "Agronomia",
      "municipio": "Pinheiral",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Pinheiral",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Ciências Biológicas",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Computação",
      "municipio": "Pinheiral",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Mecânica",
      "municipio": "Paracambi",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Engenharia Química",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Farmácia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Nilópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Física",
      "municipio": "Volta Redonda",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Fisioterapia",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Ambiental",
      "municipio": "Arraial do Cabo",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Ambiental",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Gestão Da Produção Industrial",
      "municipio": "Nilópolis",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Jogos Digitais",
      "municipio": "Engenheiro Paulo de Frontin",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Nilópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Paracambi",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Matemática",
      "municipio": "Volta Redonda",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Processos Químicos",
      "municipio": "Rio de Janeiro",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Produção Cultural",
      "municipio": "Nilópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Duque de Caxias",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Duque de Caxias",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Nilópolis",
      "grau": "Licenciatura",
      "modalidade": "Presencial"
    },
    {
      "nome": "Química",
      "municipio": "Nilópolis",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    },
    {
      "nome": "Redes De Computadores",
      "municipio": "Arraial do Cabo",
      "grau": "Tecnológico",
      "modalidade": "Presencial"
    },
    {
      "nome": "Terapia Ocupacional",
      "municipio": "Rio de Janeiro",
      "grau": "Bacharelado",
      "modalidade": "Presencial"
    }
  ]
};

if (typeof window !== "undefined") window.INEP_COURSES_DATA = INEP_COURSES_DATA;
