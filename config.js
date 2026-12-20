// ============================================
// Forest Berry — Configuração da loja
// Edite estes valores antes de publicar
// ============================================
window.FOREST_CONFIG = {
  // WhatsApp (somente números, com DDI 55)
  whatsapp: "5513988647645",

  // Pix — chave real da conta que recebe
  pixKey: "11999999999",
  // Nome que aparece no app do banco (máx. 25, sem acento se possível)
  merchantName: "Forest Berry",
  // Cidade do recebedor (máx. 15, sem acento)
  merchantCity: "SAO PAULO",

  // Taxa de entrega padrão (R$)
  deliveryFee: 8,

  // —— Google Maps (OPCIONAL) ——
  // Deixe vazio = endereço 100% manual e gratuito (recomendado).
  // Se preencher a chave, ativa autocomplete do Google Places.
  // Crie em: https://console.cloud.google.com/ (Maps JS + Places API)
  googleMapsApiKey: "",

  // Região prioritária do autocomplete (só se a chave estiver preenchida)
  mapsCountry: "br",
  mapsBounds: {
    // Centro aproximado de Santos-SP
    lat: -23.9618,
    lng: -46.3322,
    radiusKm: 25,
  },

  // —— Mercado Pago (checkout automático) ——
  // Public Key fica no frontend (pode expor)
  // Access Token NÃO vai no frontend — use variável de ambiente no servidor
  // Dashboard: https://www.mercadopago.com.br/developers/panel/app
  mpPublicKey: "",
  // URL da função que cria a preferência (após deploy)
  // Vercel: "/api/create-preference"
  // Netlify: "/.netlify/functions/create-preference"
  mpApiUrl: "/api/create-preference",
  // Link estático de fallback (se a API não estiver configurada)
  mpPaymentLink: "https://link.mercadopago.com.br/forestberry",

  // Textos da loja
  storeName: "Forest Berry",
  tagline: "Açaí, sobremesas e lanches",
  hours: "Delivery de segunda a domingo",
};
