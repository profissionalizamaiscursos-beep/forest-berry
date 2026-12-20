(function () {
  const menu = window.FOREST_MENU;
  const cart = window.ForestCart;
  const pix = window.ForestPix;
  const cfg = window.FOREST_CONFIG;

  let tamanhoAtual = menu.acaiSizes[0];

  const el = {
    listaLanches: document.getElementById("lista-lanches"),
    listaExtras: document.getElementById("lista-extras"),
    itensPedido: document.getElementById("itens-pedido"),
    total: document.getElementById("total"),
    subtotal: document.getElementById("subtotal"),
    taxaEntrega: document.getElementById("taxa-entrega"),
    linhaTaxa: document.getElementById("linha-taxa"),
    observacoes: document.getElementById("observacoes"),
    status: document.getElementById("status"),
    nome: document.getElementById("nome-cliente"),
    entrega: document.getElementById("tipo-entrega"),
    enderecoBox: document.getElementById("endereco-box"),
    enderecoRua: document.getElementById("endereco-rua"),
    enderecoComplemento: document.getElementById("endereco-complemento"),
    enderecoCidade: document.getElementById("endereco-cidade"),
    enderecoTelefone: document.getElementById("endereco-telefone"),
    pagoPix: document.getElementById("pago-pix"),
    pagoBox: document.getElementById("pago-box"),
    acaiResumo: document.getElementById("acai-resumo"),
    acaiTotal: document.getElementById("acai-total"),
    limiteAcomp: document.getElementById("limite-acomp"),
    limiteFrutas: document.getElementById("limite-frutas"),
    limiteCob: document.getElementById("limite-cob"),
    sizeSelect: document.getElementById("size-select"),
    pixBox: document.getElementById("pix-box"),
    mpBox: document.getElementById("mp-box"),
    mpLink: document.getElementById("mp-link"),
    mpHelp: document.getElementById("mp-help"),
    mpStatus: document.getElementById("mp-status"),
    pixKey: document.getElementById("pix-chave-exibida"),
    pixCode: document.getElementById("pix-copia-cola"),
    pixQr: document.getElementById("pix-qr"),
    cartBadge: document.getElementById("cart-badge"),
    cartFloat: document.getElementById("cart-float"),
    toast: document.getElementById("toast"),
  };

  function isDelivery() {
    return el.entrega && el.entrega.value === "Entrega";
  }

  function toggleEndereco() {
    const delivery = isDelivery();
    if (el.enderecoBox) el.enderecoBox.hidden = !delivery;
  }

  function status(msg) {
    if (el.status) el.status.textContent = msg;
  }

  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.toast.classList.remove("show");
    }, 2200);
  }

  function updateCartBadge() {
    const n = cart.count();
    if (el.cartBadge) {
      el.cartBadge.textContent = String(n);
      var fc = document.getElementById("cart-float-count");
      if (fc) fc.textContent = String(n);
      el.cartBadge.hidden = n === 0;
    }
    if (el.cartFloat) {
      el.cartFloat.classList.toggle("has-items", n > 0);
      const totalEl = el.cartFloat.querySelector(".cart-float-total");
      if (totalEl) totalEl.textContent = cart.money(cart.total(isDelivery()));
    }
  }

  function ajustarAbas() {
    const nav = document.querySelector(".site-nav");
    const tabs = document.querySelector(".main-tabs");
    if (nav && tabs) tabs.style.top = nav.offsetHeight + "px";
  }
  window.addEventListener("resize", ajustarAbas);
  window.addEventListener("load", ajustarAbas);

  function mostrarView(view, scroll) {
    if (view !== "pagamento") view = "cardapio";
    document.querySelectorAll("[data-view]").forEach(function (v) {
      const on = v.dataset.view === view;
      v.hidden = !on;
      v.classList.toggle("active", on);
    });
    document.querySelectorAll("[data-view-tab]").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.dataset.viewTab === view));
    });
    document.body.dataset.currentView = view;
    if (scroll !== false) window.scrollTo({ top: 0, behavior: "auto" });
  }

  function viewDoHash() {
    return location.hash === "#pagamento" || location.hash === "#pedido"
      ? "pagamento"
      : "cardapio";
  }

  function irPara(view) {
    mostrarView(view);
    if (location.hash !== "#" + view) history.pushState(null, "", "#" + view);
  }

  window.addEventListener("popstate", function () {
    mostrarView(viewDoHash(), false);
  ajustarAbas();
  });
  window.addEventListener("hashchange", function () {
    var h = location.hash;
    if (h === "#cardapio" || h === "#pagamento" || h === "#pedido") {
      mostrarView(viewDoHash());
    }
  });

  document.querySelectorAll("[data-view-tab]").forEach(function (b) {
    b.addEventListener("click", function () {
      irPara(b.dataset.viewTab);
    });
  });
  document.querySelectorAll("[data-go]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      irPara(a.dataset.go);
    });
  });

  function ativarCategoria(cat) {
    document.querySelectorAll("[data-tab]").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.dataset.tab === cat));
    });
    document.querySelectorAll("[data-panel]").forEach(function (p) {
      p.classList.toggle("active", p.dataset.panel === cat);
    });
  }

  function criarCard(nome, preco, descricao, emoji, img) {
    const artigo = document.createElement("article");
    artigo.className = "card product";

    const media = document.createElement("div");
    media.className = "product-media";
    if (img) {
      const image = document.createElement("img");
      image.src = img;
      image.alt = nome;
      image.loading = "lazy";
      image.onerror = function () {
        media.innerHTML = "";
        const span = document.createElement("span");
        span.className = "product-emoji";
        span.textContent = emoji || "🍔";
        media.appendChild(span);
      };
      media.appendChild(image);
    } else {
      const span = document.createElement("span");
      span.className = "product-emoji";
      span.textContent = emoji || "🍔";
      media.appendChild(span);
    }

    const body = document.createElement("div");
    body.className = "product-body";

    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const texto = document.createElement("p");
    texto.textContent = descricao;

    const foot = document.createElement("div");
    foot.className = "product-foot";

    const valor = document.createElement("span");
    valor.className = "price";
    valor.textContent = cart.money(preco);

    const botao = document.createElement("button");
    botao.className = "primary add";
    botao.type = "button";
    botao.dataset.item = nome;
    botao.dataset.price = String(preco);
    botao.dataset.emoji = emoji || "";
    if (img) botao.dataset.img = img;
    botao.textContent = "Adicionar";

    foot.append(valor, botao);
    body.append(titulo, texto, foot);
    artigo.append(media, body);
    return artigo;
  }

  function carregarCardapio() {
    if (el.listaLanches) {
      el.listaLanches.replaceChildren(
        ...menu.lanches.map(function (row) {
          return criarCard(row[0], row[1], row[2], row[3], row[4]);
        })
      );
    }
    if (el.listaExtras) {
      el.listaExtras.replaceChildren(
        ...menu.extras.map(function (row) {
          return criarCard(row[0], row[1], row[2], row[3], row[4]);
        })
      );
    }
  }

  function getChecked(name) {
    return Array.from(
      document.querySelectorAll('input[name="' + name + '"]:checked')
    );
  }

  function aplicarLimites(grupo, max) {
    const checks = document.querySelectorAll('input[name="' + grupo + '"]');
    const selecionados = getChecked(grupo);
    checks.forEach(function (c) {
      c.disabled = !c.checked && selecionados.length >= max;
    });
  }

  function calcularAcai() {
    let total = tamanhoAtual.price;
    const acomp = getChecked("acomp").map(function (i) {
      return i.value;
    });
    const frutas = getChecked("fruta").map(function (i) {
      return i.value;
    });
    const cob = getChecked("cob").map(function (i) {
      return i.value;
    });
    const premium = getChecked("premium").map(function (i) {
      return i.value;
    });

    getChecked("fruta").forEach(function (inp) {
      total += Number(inp.dataset.extra || 0);
    });
    getChecked("premium").forEach(function (inp) {
      total += Number(inp.dataset.extra || 0);
    });

    const label =
      tamanhoAtual.size === "1000" ? "1 litro" : tamanhoAtual.size + " ml";
    const partes = ["Açaí " + label];
    if (acomp.length) partes.push("Acomp: " + acomp.join(", "));
    if (frutas.length) partes.push("Frutas: " + frutas.join(", "));
    if (cob.length) partes.push("Cob: " + cob.join(", "));
    if (premium.length) partes.push("Premium: " + premium.join(", "));

    if (el.acaiResumo) el.acaiResumo.textContent = partes.join(" · ");
    if (el.acaiTotal) el.acaiTotal.textContent = cart.money(total);

    return {
      nome: "Açaí " + label,
      preco: total,
      detalhe: partes.slice(1).join(" · "),
      emoji: "🍇",
    };
  }

  function onBuilderChange() {
    aplicarLimites("acomp", tamanhoAtual.acomp);
    aplicarLimites("fruta", tamanhoAtual.frutas);
    aplicarLimites("cob", tamanhoAtual.cob);
    calcularAcai();
  }

  function atualizarLimites() {
    if (el.limiteAcomp)
      el.limiteAcomp.textContent = "Escolha até " + tamanhoAtual.acomp;
    if (el.limiteFrutas)
      el.limiteFrutas.textContent =
        "Escolha até " + tamanhoAtual.frutas + " (morango + R$ 3)";
    if (el.limiteCob)
      el.limiteCob.textContent = "Escolha até " + tamanhoAtual.cob;
  }

  function montarBuilderUI() {
    if (el.sizeSelect) {
      el.sizeSelect.innerHTML = "";
      menu.acaiSizes.forEach(function (s, i) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.size = s.size;
        btn.dataset.price = s.price;
        btn.dataset.acomp = s.acomp;
        btn.dataset.frutas = s.frutas;
        btn.dataset.cob = s.cob;
        btn.textContent =
          s.label + " — " + cart.money(s.price).replace(/\u00a0/g, " ");
        if (i === 0) btn.classList.add("active");
        el.sizeSelect.appendChild(btn);
      });
    }

    function fillChecks(containerId, items, name, withExtra) {
      const box = document.getElementById(containerId);
      if (!box) return;
      box.innerHTML = "";
      items.forEach(function (item) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "checkbox";
        input.name = name;
        if (withExtra) {
          input.value = item.name;
          input.dataset.extra = String(item.extra || 0);
          label.appendChild(input);
          label.appendChild(document.createTextNode(" " + item.name + " "));
          if (item.extra) {
            const span = document.createElement("span");
            span.className = "extra-price";
            span.textContent = "+ " + cart.money(item.extra);
            label.appendChild(span);
          }
        } else {
          input.value = item;
          label.appendChild(input);
          label.appendChild(document.createTextNode(" " + item));
        }
        box.appendChild(label);
      });
    }

    fillChecks("checks-acomp", menu.acompanhamentos, "acomp", false);
    fillChecks("checks-frutas", menu.frutas, "fruta", true);
    fillChecks("checks-cob", menu.coberturas, "cob", false);
    fillChecks("checks-premium", menu.premium, "premium", true);
  }

  function getPagamento() {
    const sel = document.querySelector('input[name="pagamento"]:checked');
    return sel ? sel.value : "Pix";
  }

  function atualizarPixUI() {
    const tot = cart.total(isDelivery());
    const payload = pix.generatePayload(tot);
    if (el.pixKey) el.pixKey.textContent = cfg.pixKey || "—";
    if (el.pixCode) el.pixCode.value = payload;
    if (el.pixQr) {
      el.pixQr.src = pix.qrUrl(payload, 160);
      el.pixQr.alt = "QR Code Pix — " + cart.money(tot);
    }
  }

  function mostrarMetodoPagamento() {
    const pag = getPagamento();
    if (el.pixBox) el.pixBox.classList.toggle("visible", pag === "Pix");
    if (el.mpBox) el.mpBox.classList.toggle("visible", pag === "Mercado Pago");
    if (el.pagoBox) el.pagoBox.hidden = pag !== "Pix" && pag !== "Mercado Pago";
    if (pag === "Pix") atualizarPixUI();
    if (pag === "Mercado Pago") {
      const mp = window.ForestMP;
      const hasApi = mp && mp.isConfigured();
      const hasLink = mp && mp.hasFallbackLink();
      if (el.mpHelp) {
        if (hasApi) {
          el.mpHelp.textContent =
            "Clique em “Pagar agora” para abrir o checkout do Mercado Pago com o valor exato do pedido (cartão ou Pix). Depois marque “já paguei” e envie no WhatsApp.";
        } else if (hasLink) {
          el.mpHelp.textContent =
            "Clique em “Pagar agora” para abrir o link do Mercado Pago da Forest Berry. Informe o valor total do pedido (" + cart.money(cart.total(isDelivery())) + ") ao pagar. Depois marque “já paguei” e envie no WhatsApp.";
        } else {
          el.mpHelp.textContent =
            "Configure mpPublicKey e faça o deploy da API (Vercel/Netlify) ou use mpPaymentLink em js/config.js. Enquanto isso, use Pix.";
        }
      }
      if (el.mpLink) {
        if (hasLink) {
          el.mpLink.href = cfg.mpPaymentLink;
          el.mpLink.hidden = false;
        } else {
          el.mpLink.hidden = true;
        }
      }
    }
  }

  function atualizarTotais() {
    const delivery = isDelivery();
    const sub = cart.subtotal();
    const fee = cart.deliveryFee(delivery);
    const tot = sub + fee;

    if (el.subtotal) el.subtotal.textContent = cart.money(sub);
    if (el.taxaEntrega) el.taxaEntrega.textContent = cart.money(fee);
    if (el.linhaTaxa) el.linhaTaxa.hidden = !delivery;
    if (el.total) el.total.textContent = cart.money(tot);
    atualizarPixUI();
    updateCartBadge();
  }

  function atualizarPedido() {
    if (!el.itensPedido) return;
    el.itensPedido.replaceChildren();

    if (cart.isEmpty()) {
      const vazio = document.createElement("p");
      vazio.className = "empty";
      vazio.textContent =
        "Seu carrinho está vazio. Escolha açaí, lanches ou extras.";
      el.itensPedido.append(vazio);
    } else {
      cart.list().forEach(function (item, indice) {
        const linha = document.createElement("div");
        linha.className = "order-line";

        const left = document.createElement("div");
        left.className = "order-left";

        const thumb = document.createElement("div");
        thumb.className = "order-thumb";
        if (item.imagem) {
          const img = document.createElement("img");
          img.src = item.imagem;
          img.alt = item.nome;
          img.onerror = function () {
            thumb.textContent = item.emoji || "🛒";
          };
          thumb.appendChild(img);
        } else {
          thumb.textContent = item.emoji || "🛒";
        }

        const info = document.createElement("div");
        info.className = "item-name";
        const nome = document.createElement("div");
        nome.textContent = item.nome;
        info.append(nome);
        if (item.detalhe) {
          const det = document.createElement("div");
          det.className = "item-detail";
          det.textContent = item.detalhe;
          info.append(det);
        }

        left.append(thumb, info);

        const direita = document.createElement("div");
        direita.className = "order-right";

        const qtyBox = document.createElement("div");
        qtyBox.className = "qty-box";

        const btnMinus = document.createElement("button");
        btnMinus.type = "button";
        btnMinus.dataset.qty = String(indice);
        btnMinus.dataset.delta = "-1";
        btnMinus.setAttribute("aria-label", "Diminuir");
        btnMinus.textContent = "−";

        const qty = document.createElement("span");
        qty.textContent = String(item.qty);

        const btnPlus = document.createElement("button");
        btnPlus.type = "button";
        btnPlus.dataset.qty = String(indice);
        btnPlus.dataset.delta = "1";
        btnPlus.setAttribute("aria-label", "Aumentar");
        btnPlus.textContent = "+";

        qtyBox.append(btnMinus, qty, btnPlus);

        const preco = document.createElement("span");
        preco.className = "order-price";
        preco.textContent = cart.money(item.preco * item.qty);

        const remover = document.createElement("button");
        remover.type = "button";
        remover.className = "order-remove";
        remover.dataset.remove = String(indice);
        remover.setAttribute("aria-label", "Remover " + item.nome);
        remover.textContent = "×";

        direita.append(qtyBox, preco, remover);
        linha.append(left, direita);
        el.itensPedido.append(linha);
      });
    }

    atualizarTotais();
  }

  function coletarExtras() {
    const maps = window.ForestMaps;
    const place = maps && maps.getPlace ? maps.getPlace() : null;
    let mapsLink = "";
    if (place && place.lat != null && place.lng != null) {
      mapsLink =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(place.lat + "," + place.lng);
    } else if (place && place.placeId) {
      mapsLink =
        "https://www.google.com/maps/search/?api=1&query_place_id=" +
        encodeURIComponent(place.placeId);
    }
    return {
      nome: el.nome ? el.nome.value.trim() : "",
      entrega: el.entrega ? el.entrega.value : "Retirada",
      endereco: el.enderecoRua ? el.enderecoRua.value.trim() : "",
      complemento: el.enderecoComplemento
        ? el.enderecoComplemento.value.trim()
        : "",
      cidade: el.enderecoCidade ? el.enderecoCidade.value.trim() : "",
      telefone: el.enderecoTelefone ? el.enderecoTelefone.value.trim() : "",
      pagamento: getPagamento(),
      pago: el.pagoPix ? el.pagoPix.checked : false,
      obs: el.observacoes ? el.observacoes.value.trim() : "",
      mapsValidado: maps && maps.isEnabled() ? maps.isValidated() : false,
      mapsLink: mapsLink,
    };
  }

  function validarPedido() {
    if (cart.isEmpty()) {
      status("Adicione pelo menos um item antes de enviar.");
      return false;
    }
    if (isDelivery()) {
      const rua = el.enderecoRua ? el.enderecoRua.value.trim() : "";
      const cidade = el.enderecoCidade ? el.enderecoCidade.value.trim() : "";
      if (!rua || rua.length < 5) {
        status("Informe o endereço de entrega (rua, número e bairro).");
        if (el.enderecoRua) el.enderecoRua.focus();
        return false;
      }
      if (!cidade || cidade.length < 2) {
        status("Informe a cidade de entrega.");
        if (el.enderecoCidade) el.enderecoCidade.focus();
        return false;
      }
      // Validação leve e gratuita (sem API): só formato básico de telefone, se preenchido
      const tel = el.enderecoTelefone ? el.enderecoTelefone.value.trim() : "";
      if (tel) {
        const digits = tel.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 13) {
          status("Telefone parece incompleto. Use DDD + número (ex.: 13999999999).");
          if (el.enderecoTelefone) el.enderecoTelefone.focus();
          return false;
        }
      }
      // Google Maps é opcional — se a chave existir e o usuário escolher da lista, ok;
      // mas o pedido NÃO é bloqueado sem validação Google (100% grátis).
    }
    return true;
  }

  async function pagarMercadoPago() {
    const mpStatus = el.mpStatus;
    function setMp(msg) {
      if (mpStatus) mpStatus.textContent = msg;
      status(msg);
    }
    if (cart.isEmpty()) {
      setMp("Adicione itens ao carrinho antes de pagar.");
      return;
    }
    if (!validarPedido()) return;

    const mp = window.ForestMP;
    if (!mp) {
      setMp("Módulo Mercado Pago não carregado.");
      return;
    }

    const extras = coletarExtras();
    const tot = cart.total(isDelivery());
    const items = cart.list().map(function (it) {
      return {
        title: it.nome + (it.detalhe ? " (" + it.detalhe + ")" : ""),
        quantity: it.qty,
        unit_price: it.preco,
      };
    });
    if (isDelivery() && cart.deliveryFee(true) > 0) {
      items.push({
        title: "Taxa de entrega",
        quantity: 1,
        unit_price: cart.deliveryFee(true),
      });
    }

    if (mp.isConfigured()) {
      setMp("Abrindo checkout Mercado Pago…");
      try {
        await mp.checkout({
          items: items,
          total: tot,
          payer: {
            name: extras.nome,
            phone: extras.telefone,
          },
          reference: "FB-" + Date.now(),
          description: "Pedido Forest Berry",
        });
        setMp(
          "Checkout aberto. Após pagar, marque “já paguei” e envie pelo WhatsApp."
        );
        if (el.pagoPix) el.pagoPix.focus();
      } catch (err) {
        setMp(
          "Não foi possível abrir o checkout: " +
            (err.message || "erro") +
            ". Tente o link alternativo ou Pix."
        );
        if (mp.hasFallbackLink()) mp.openFallback();
      }
      return;
    }

    if (mp.hasFallbackLink()) {
      mp.openFallback();
      setMp(
        "Link de pagamento aberto. Após pagar, marque “já paguei” e envie o pedido."
      );
      return;
    }

    setMp(
      "Configure Mercado Pago em js/config.js (mpPublicKey + API) ou mpPaymentLink."
    );
  }

  function adicionarAoCarrinho(item) {
    cart.add(item);
    atualizarPedido();
    showToast(item.nome + " adicionado ao carrinho");
    status(item.nome + " adicionado ao carrinho.");
  }

  document.addEventListener("click", function (e) {
    const add = e.target.closest("[data-item]");
    const rem = e.target.closest("[data-remove]");
    const qtyBtn = e.target.closest("[data-qty]");

    if (add) {
      e.preventDefault();
      adicionarAoCarrinho({
        nome: add.dataset.item,
        preco: Number(add.dataset.price),
        emoji: add.dataset.emoji || "🍔",
        imagem: add.dataset.img || "",
        detalhe: "",
      });
    }

    if (rem) {
      cart.remove(rem.dataset.remove);
      atualizarPedido();
      status("Item removido do carrinho.");
    }

    if (qtyBtn) {
      cart.changeQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta));
      atualizarPedido();
    }
  });

  if (el.sizeSelect) {
    el.sizeSelect.addEventListener("click", function (e) {
      const btn = e.target.closest("button[data-size]");
      if (!btn) return;
      el.sizeSelect.querySelectorAll("button").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      tamanhoAtual = {
        size: btn.dataset.size,
        price: Number(btn.dataset.price),
        acomp: Number(btn.dataset.acomp),
        frutas: Number(btn.dataset.frutas),
        cob: Number(btn.dataset.cob),
      };
      ["acomp", "fruta", "cob"].forEach(function (name) {
        const max =
          name === "acomp"
            ? tamanhoAtual.acomp
            : name === "fruta"
              ? tamanhoAtual.frutas
              : tamanhoAtual.cob;
        const checked = getChecked(name);
        if (checked.length > max) {
          checked.slice(max).forEach(function (c) {
            c.checked = false;
          });
        }
      });
      atualizarLimites();
      onBuilderChange();
    });
  }

  document.querySelectorAll("#montagem-acai").forEach(function (root) {
    root.addEventListener("change", function (e) {
      if (e.target.matches('input[type="checkbox"]')) onBuilderChange();
    });
  });

  const addAcai = document.getElementById("add-acai");
  if (addAcai) {
    addAcai.addEventListener("click", function () {
      adicionarAoCarrinho(calcularAcai());
    });
  }

  const resetAcai = document.getElementById("reset-acai");
  if (resetAcai) {
    resetAcai.addEventListener("click", function () {
      document
        .querySelectorAll('#montagem-acai input[type="checkbox"]')
        .forEach(function (c) {
          c.checked = false;
          c.disabled = false;
        });
      calcularAcai();
      status("Montagem do açaí limpa.");
    });
  }

  const limpar = document.getElementById("limpar");
  if (limpar) {
    limpar.addEventListener("click", function () {
      cart.clear();
      atualizarPedido();
      status("Carrinho limpo.");
    });
  }

  const copiar = document.getElementById("copiar");
  if (copiar) {
    copiar.addEventListener("click", async function () {
      if (!validarPedido()) return;
      try {
        await navigator.clipboard.writeText(
          cart.buildWhatsAppMessage(coletarExtras())
        );
        status("Pedido copiado para a área de transferência.");
      } catch (err) {
        status("Não foi possível copiar. Tente enviar pelo WhatsApp.");
      }
    });
  }

  const enviar = document.getElementById("enviar-whatsapp");
  if (enviar) {
    enviar.addEventListener("click", function () {
      if (!validarPedido()) return;
      const msg = cart.buildWhatsAppMessage(coletarExtras());
      window.open(cart.whatsappUrl(msg), "_blank", "noopener,noreferrer");
      status("WhatsApp aberto. Confira o pedido antes de enviar.");
    });
  }

  const copiarPixBtn = document.getElementById("copiar-pix");
  if (copiarPixBtn) {
    copiarPixBtn.addEventListener("click", async function () {
      if (!el.pixCode || !el.pixCode.value) {
        status("Adicione itens ao carrinho para gerar o Pix.");
        return;
      }
      try {
        await navigator.clipboard.writeText(el.pixCode.value);
        status("Código Pix copiado. Cole no app do banco.");
      } catch (err) {
        el.pixCode.select();
        status("Selecione e copie o código manualmente (Ctrl+C).");
      }
    });
  }

  document.querySelectorAll('input[name="pagamento"]').forEach(function (r) {
    r.addEventListener("change", mostrarMetodoPagamento);
  });

  if (el.entrega) {
    el.entrega.addEventListener("change", function () {
      toggleEndereco();
      atualizarTotais();
    });
  }

  const btnMp = document.getElementById("btn-mp-pagar");
  if (btnMp) {
    btnMp.addEventListener("click", function () {
      pagarMercadoPago();
    });
  }

  document.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () {
      ativarCategoria(b.dataset.tab);
    });
  });

  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + (cfg.whatsapp || "");
  });

  montarBuilderUI();
  carregarCardapio();
  atualizarLimites();
  calcularAcai();
  atualizarPedido();
  mostrarMetodoPagamento();
  toggleEndereco();
  ativarCategoria("acai");
  mostrarView(viewDoHash(), false);
  ajustarAbas();

  if (window.ForestMaps) {
    window.ForestMaps.setup();
  }
})();
