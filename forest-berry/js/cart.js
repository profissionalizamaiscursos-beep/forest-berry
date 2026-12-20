// Carrinho de compras — vários itens, quantidades, taxa de entrega e total
window.ForestCart = (function () {
  const items = []; // { id, nome, preco, detalhe, qty, imagem, emoji }
  const KEY = "forestberry_cart_v1";
  const WN = "FBCART:";

  // Persistência entre páginas (index.html <-> pagamento.html).
  // 1) localStorage; 2) window.name como reserva (funciona mesmo abrindo
  // os arquivos direto do computador, onde alguns navegadores isolam o storage).
  function save() {
    const json = JSON.stringify(items);
    try {
      localStorage.setItem(KEY, json);
    } catch (e) {}
    try {
      if (!window.name || window.name.indexOf(WN) === 0) {
        window.name = WN + json;
      }
    } catch (e) {}
  }

  function load() {
    let raw = null;
    try {
      raw = localStorage.getItem(KEY);
    } catch (e) {}
    if (!raw) {
      try {
        if (window.name && window.name.indexOf(WN) === 0) {
          raw = window.name.slice(WN.length);
        }
      } catch (e) {}
    }
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      if (Array.isArray(data)) {
        data.forEach(function (i) {
          if (i && i.nome && Number(i.preco) >= 0 && Number(i.qty) > 0) {
            items.push({
              id: String(i.id || makeId(i.nome, i.detalhe)),
              nome: String(i.nome),
              preco: Number(i.preco),
              detalhe: String(i.detalhe || ""),
              qty: Number(i.qty),
              imagem: String(i.imagem || ""),
              emoji: String(i.emoji || ""),
            });
          }
        });
      }
    } catch (e) {}
  }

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
        emoji: item.emoji || "",
      });
    }
    save();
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
    save();
  }

  function changeQty(index, delta) {
    const i = Number(index);
    if (!items[i]) return;
    setQty(i, items[i].qty + delta);
  }

  function remove(index) {
    items.splice(Number(index), 1);
    save();
  }

  function clear() {
    items.length = 0;
    save();
  }

  function list() {
    return items.slice();
  }

  function count() {
    return items.reduce((s, i) => s + i.qty, 0);
  }

  function subtotal() {
    return items.reduce((s, i) => s + i.preco * i.qty, 0);
  }

  function deliveryFee(isDelivery) {
    if (!isDelivery) return 0;
    const cfg = window.FOREST_CONFIG || {};
    return Number(cfg.deliveryFee) || 0;
  }

  function total(isDelivery) {
    return subtotal() + deliveryFee(isDelivery);
  }

  function isEmpty() {
    return items.length === 0;
  }

  /**
   * Monta a mensagem do pedido para WhatsApp
   * extra: { nome, entrega, endereco, complemento, cidade, telefone, pagamento, pago, obs }
   */
  function buildWhatsAppMessage(extra) {
    const cfg = window.FOREST_CONFIG || {};
    const e = extra || {};
    const isDelivery = e.entrega === "Entrega";
    const fee = deliveryFee(isDelivery);
    const sub = subtotal();
    const tot = sub + fee;

    const linhas = items
      .map(function (item, i) {
        const q = item.qty > 1 ? item.qty + "x " : "";
        const det = item.detalhe ? "\n   " + item.detalhe : "";
        return (
          i +
          1 +
          ". " +
          q +
          item.nome +
          det +
          " — " +
          money(item.preco * item.qty)
        );
      })
      .join("\n");

    let msg = "🛒 *NOVO PEDIDO — Forest Berry*\n\n";

    if (e.nome) msg += "👤 *Nome:* " + e.nome + "\n";
    if (e.telefone) msg += "📞 *Telefone:* " + e.telefone + "\n";
    msg += "📦 *Tipo:* " + (e.entrega || "Retirada") + "\n";

    if (isDelivery) {
      msg += "📍 *Endereço:* " + (e.endereco || "—") + "\n";
      if (e.complemento) msg += "   Complemento: " + e.complemento + "\n";
      if (e.cidade) msg += "   Cidade: " + e.cidade + "\n";
      if (e.mapsValidado) {
        msg += "   ✓ Validado no Google Maps\n";
        if (e.mapsLink) msg += "   Mapa: " + e.mapsLink + "\n";
      }
      msg += "🚚 *Taxa de entrega:* " + money(fee) + "\n";
    }

    msg += "\n*Itens do pedido:*\n" + linhas + "\n";

    msg += "\n───────────────\n";
    msg += "Subtotal: " + money(sub) + "\n";
    if (isDelivery) {
      msg += "Taxa de entrega: " + money(fee) + "\n";
    }
    msg += "*TOTAL: " + money(tot) + "*\n";
    msg += "───────────────\n\n";

    const pag = e.pagamento || "Pix";
    msg += "💳 *Pagamento:* " + pag + "\n";

    // Status de pagamento
    if (pag === "Pix") {
      if (e.pago) {
        msg += "✅ *Status: JÁ PAGO via Pix*\n";
        msg += "Chave Pix usada: " + (cfg.pixKey || "") + "\n";
        msg += "Valor pago: " + money(tot) + "\n";
        msg += "(Cliente confirma que pagou. Conferir comprovante.)\n";
      } else {
        msg += "⏳ *Status: A PAGAR via Pix*\n";
        msg += "Chave Pix: " + (cfg.pixKey || "") + "\n";
        msg += "Valor a pagar: " + money(tot) + "\n";
        msg += "(Cliente ainda não pagou / enviará comprovante.)\n";
      }
    } else if (pag === "Dinheiro" || pag === "Cartão na entrega") {
      msg += "⏳ *Status: A PAGAR NA ENTREGA/RETIRADA*\n";
      msg += "Valor a receber: " + money(tot) + "\n";
    } else if (pag === "Mercado Pago") {
      if (e.pago) {
        msg += "✅ *Status: JÁ PAGO via Mercado Pago*\n";
        msg += "Valor pago: " + money(tot) + "\n";
      } else {
        msg += "⏳ *Status: A PAGAR via Mercado Pago*\n";
        if (cfg.mpPaymentLink) {
          msg += "Link: " + cfg.mpPaymentLink + "\n";
        }
        msg += "Valor: " + money(tot) + "\n";
      }
    } else {
      msg += "Status: " + (e.pago ? "✅ PAGO" : "⏳ A PAGAR") + "\n";
      msg += "Valor: " + money(tot) + "\n";
    }

    if (e.obs) {
      msg += "\n📝 *Observações:* " + e.obs + "\n";
    }

    msg += "\n— Pedido gerado pelo site Forest Berry";
    return msg;
  }

  function whatsappUrl(text) {
    const phone = (window.FOREST_CONFIG && window.FOREST_CONFIG.whatsapp) || "";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
  }

  load();

  return {
    add: add,
    remove: remove,
    setQty: setQty,
    changeQty: changeQty,
    clear: clear,
    list: list,
    count: count,
    subtotal: subtotal,
    deliveryFee: deliveryFee,
    total: total,
    isEmpty: isEmpty,
    money: money,
    buildWhatsAppMessage: buildWhatsAppMessage,
    whatsappUrl: whatsappUrl,
  };
})();
