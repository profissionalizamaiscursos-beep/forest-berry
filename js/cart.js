// Carrinho de compras — vários itens, quantidades e total
window.ForestCart = (function () {
  const items = []; // { id, nome, preco, detalhe, qty, imagem }

  function money(value) {
    return Number(value).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function makeId(nome, detalhe) {
    return String(nome) + "||" + String(detalhe || "");
  }

  function add(item) {
    const id = makeId(item.nome, item.detalhe);
    const existing = items.find((i) => i.id === id);
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      items.push({
        id: id,
        nome: item.nome,
        preco: Number(item.preco),
        detalhe: item.detalhe || "",
        qty: item.qty || 1,
        imagem: item.imagem || "",
      });
    }
    return count();
  }

  function setQty(index, qty) {
    const i = Number(index);
    if (!items[i]) return;
    const q = Math.max(0, Number(qty) || 0);
    if (q === 0) {
      items.splice(i, 1);
    } else {
      items[i].qty = q;
    }
  }

  function changeQty(index, delta) {
    const i = Number(index);
    if (!items[i]) return;
    setQty(i, items[i].qty + delta);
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

  function count() {
    return items.reduce((s, i) => s + i.qty, 0);
  }

  function total() {
    return items.reduce((s, i) => s + i.preco * i.qty, 0);
  }

  function isEmpty() {
    return items.length === 0;
  }

  function buildWhatsAppMessage(extra) {
    const cfg = window.FOREST_CONFIG || {};
    const linhas = items
      .map(function (item, i) {
        const q = item.qty > 1 ? item.qty + "x " : "";
        const det = item.detalhe ? " (" + item.detalhe + ")" : "";
        return (
          i +
          1 +
          ". " +
          q +
          item.nome +
          det +
          " - " +
          money(item.preco * item.qty)
        );
      })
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
    add: add,
    remove: remove,
    setQty: setQty,
    changeQty: changeQty,
    clear: clear,
    list: list,
    count: count,
    total: total,
    isEmpty: isEmpty,
    money: money,
    buildWhatsAppMessage: buildWhatsAppMessage,
    whatsappUrl: whatsappUrl,
  };
})();
