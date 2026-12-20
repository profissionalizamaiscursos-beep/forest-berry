// Estado do pedido e helpers de carrinho
window.ForestCart = (function () {
  const items = [];

  function money(value) {
    return Number(value).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function add(item) {
    items.push({
      nome: item.nome,
      preco: Number(item.preco),
      detalhe: item.detalhe || "",
    });
    return items.length;
  }

  function remove(index) {
    items.splice(Number(index), 1);
  }

  function clear() {
    items.length = 0;
  }

  function list() {
    return items.slice();
  }

  function total() {
    return items.reduce((sum, item) => sum + item.preco, 0);
  }

  function isEmpty() {
    return items.length === 0;
  }

  function buildWhatsAppMessage(extra) {
    const cfg = window.FOREST_CONFIG || {};
    const linhas = items
      .map((item, i) => i + 1 + ". " + item.nome + " - " + money(item.preco))
      .join("\n");
    const tot = total();
    const e = extra || {};

    let msg = "Olá! Quero fazer este pedido:\n\n";
    if (e.nome) msg += "Nome: " + e.nome + "\n";
    msg += linhas + "\n\nTotal: " + money(tot) + "\n";
    msg += "Tipo: " + (e.entrega || "Retirada") + "\n";
    msg += "Pagamento: " + (e.pagamento || "Pix");
    if (e.pagamento === "Pix") {
      msg += "\nChave Pix: " + (cfg.pixKey || "");
      msg += "\n(Já paguei / vou pagar e enviar o comprovante)";
    }
    if (e.pagamento === "Mercado Pago" && cfg.mpPaymentLink) {
      msg += "\nLink: " + cfg.mpPaymentLink;
    }
    if (e.obs) msg += "\n\nObservações: " + e.obs;
    return msg;
  }

  function whatsappUrl(text) {
    const phone = (window.FOREST_CONFIG && window.FOREST_CONFIG.whatsapp) || "";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
  }

  return {
    add,
    remove,
    clear,
    list,
    total,
    isEmpty,
    money,
    buildWhatsAppMessage,
    whatsappUrl,
  };
})();
