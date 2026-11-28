// IA Advisor → Redirecionado para Central de Dúvidas Frequentes & Guia do Vestibulando ILÊ ÈKÓ
// Mantido para compatibilidade total com referências de script anteriores.

if (typeof DuvidasFrequentes === 'undefined') {
  // Carrega dinamicamente caso duvidas_frequentes.js ainda não tenha sido carregado
  const script = document.createElement('script');
  script.src = 'js/modules/duvidas_frequentes.js';
  document.head.appendChild(script);
} else {
  window.IAAdvisor = {
    init: () => window.DuvidasFrequentes.init(),
    renderChat: () => window.DuvidasFrequentes.render(),
    updateStatusUI: () => {},
    openGeminiKeyModal: () => {},
    sendMessage: (q) => window.DuvidasFrequentes.setSearch(q)
  };
}
