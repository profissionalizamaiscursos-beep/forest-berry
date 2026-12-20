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
    observacoes: document.getElementById("observacoes"),
    status: document.getElementById("status"),
    nome: document.getElementById("nome-cliente"),
    entrega: document.getElementById("tipo-entrega"),
    acaiResumo: document.getElementById("acai-resumo"),
    acaiTotal: document.getElementById("acai-total"),
    limiteAcomp: document.getElementById("limite-acomp"),
    limiteFrutas: document.getElementById("limite-frutas"),
    limiteCob: document.getElementById("limite-cob"),
    sizeSelect: document.getElementById("size-select"),
    pixBox: document.getElementById("pix-box"),
    mpBox: document.getElementById("mp-box"),
    pixKey: document.getElementById("pix-chave-exibida"),
    pixCode: document.getElementById("pix-copia-cola"),
    pixQr: document.getElementById("pix-qr"),
  };

  function status(msg) {
    if (el.status) el.status.textContent = msg;
  }

  // ——— Tabs ———
  function ativarCategoria(cat) {
    document.querySelectorAll("[data-tab]").forEach((b) => {
      b.setAttribute("aria-selected", String(b.dataset.tab === cat));
    });
    document.querySelectorAll("[data-panel]").forEach((p) => {
      p.classList.toggle("active", p.dataset.panel === cat);
    });
  }

  // ——— Cards de lanches/extras ———
  function criarCard(nome, preco, descricao) {
    const artigo = document.createElement("article");
    artigo.className = "card product";

    const detalhes = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = nome;
    const texto = document.createElement("p");
    texto.textContent = descricao;
    detalhes.append(titulo, texto);

    const valor = document.createElement("span");
    valor.className = "price";
    valor.textContent = cart.money(preco);

    const botao = document.createElement("button");
    botao.className = "primary add";
    botao.type = "button";
    botao.dataset.item = nome;
    botao.dataset.price = String(preco);
    botao.textContent = "Adicionar";

    artigo.append(detalhes, valor, botao);
    return artigo;
  }

  function carregarCardapio() {
    if (el.listaLanches) {
      el.listaLanches.replaceChildren(
        ...menu.lanches.map(([n, p, d]) => criarCard(n, p, d))
      );
    }
    if (el.listaExtras) {
      el.listaExtras.replaceChildren(
        ...menu.extras.map(([n, p, d]) => criarCard(n, p, d))
      );
    }
  }

  // ——— Montagem do açaí ———
  function getChecked(name) {
    return Array.from(document.querySelectorAll('input[name="' + name + '"]:checked'));
  }

  function aplicarLimites(grupo, max) {
    const checks = document.querySelectorAll('input[name="' + grupo + '"]');
    const selecionados = getChecked(grupo);
    checks.forEach((c) => {
      c.disabled = !c.checked && selecionados.length >= max;
    });
  }

  function calcularAcai() {
    let total = tamanhoAtual.price;
    const acomp = getChecked("acomp").map((i) => i.value);
    const frutas = getChecked("fruta").map((i) => i.value);
    const cob = getChecked("cob").map((i) => i.value);
    const premium = getChecked("premium").map((i) => i.value);

    getChecked("fruta").forEach((inp) => {
      total += Number(inp.dataset.extra || 0);
    });
    getChecked("premium").forEach((inp) => {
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
      nome: partes.join(" | "),
      preco: total,
      detalhe: partes.slice(1).join(" · "),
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
    // tamanhos
    if (el.sizeSelect) {
      el.sizeSelect.innerHTML = "";
      menu.acaiSizes.forEach((s, i) => {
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
      items.forEach((item) => {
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

  // ——— Pedido / Pix ———
  function getPagamento() {
    const sel = document.querySelector('input[name="pagamento"]:checked');
    return sel ? sel.value : "Pix";
  }

  function atualizarPixUI() {
    const total = cart.total();
    const payload = pix.generatePayload(total);
    if (el.pixKey) el.pixKey.textContent = cfg.pixKey || "—";
    if (el.pixCode) el.pixCode.value = payload;
    if (el.pixQr) {
      el.pixQr.src = pix.qrUrl(payload, 160);
      el.pixQr.alt = "QR Code Pix — " + cart.money(total);
    }
  }

  function mostrarMetodoPagamento() {
    const pag = getPagamento();
    if (el.pixBox) el.pixBox.classList.toggle("visible", pag === "Pix");
    if (el.mpBox) el.mpBox.classList.toggle("visible", pag === "Mercado Pago");
    if (pag === "Pix") atualizarPixUI();
  }

  function atualizarPedido() {
    if (!el.itensPedido) return;
    el.itensPedido.replaceChildren();

    if (cart.isEmpty()) {
      const vazio = document.createElement("p");
      vazio.className = "empty";
      vazio.textContent = "Seu pedido está vazio. Escolha um item acima.";
      el.itensPedido.append(vazio);
    } else {
      cart.list().forEach((item, indice) => {
        const linha = document.createElement("div");
        linha.className = "order-line";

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

        const direita = document.createElement("span");
        direita.append(document.createTextNode(cart.money(item.preco) + " "));
        const remover = document.createElement("button");
        remover.type = "button";
        remover.dataset.remove = String(indice);
        remover.setAttribute("aria-label", "Remover " + item.nome);
        remover.textContent = "×";
        direita.append(remover);

        linha.append(info, direita);
        el.itensPedido.append(linha);
      });
    }

    if (el.total) el.total.textContent = cart.money(cart.total());
    atualizarPixUI();
  }

  function coletarExtras() {
    return {
      nome: el.nome ? el.nome.value.trim() : "",
      entrega: el.entrega ? el.entrega.value : "Retirada",
      pagamento: getPagamento(),
      obs: el.observacoes ? el.observacoes.value.trim() : "",
    };
  }

  // ——— Eventos ———
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-item]");
    const rem = e.target.closest("[data-remove]");
    if (add) {
      cart.add({
        nome: add.dataset.item,
        preco: Number(add.dataset.price),
      });
      atualizarPedido();
      status(add.dataset.item + " adicionado ao pedido.");
    }
    if (rem) {
      cart.remove(rem.dataset.remove);
      atualizarPedido();
      status("Item removido do pedido.");
    }
  });

  if (el.sizeSelect) {
    el.sizeSelect.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-size]");
      if (!btn) return;
      el.sizeSelect.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      tamanhoAtual = {
        size: btn.dataset.size,
        price: Number(btn.dataset.price),
        acomp: Number(btn.dataset.acomp),
        frutas: Number(btn.dataset.frutas),
        cob: Number(btn.dataset.cob),
      };
      ["acomp", "fruta", "cob"].forEach((name) => {
        const max =
          name === "acomp"
            ? tamanhoAtual.acomp
            : name === "fruta"
              ? tamanhoAtual.frutas
              : tamanhoAtual.cob;
        const checked = getChecked(name);
        if (checked.length > max) {
          checked.slice(max).forEach((c) => {
            c.checked = false;
          });
        }
      });
      atualizarLimites();
      onBuilderChange();
    });
  }

  document.querySelectorAll("#montagem-acai").forEach((root) => {
    root.addEventListener("change", (e) => {
      if (e.target.matches('input[type="checkbox"]')) onBuilderChange();
    });
  });

  const addAcai = document.getElementById("add-acai");
  if (addAcai) {
    addAcai.addEventListener("click", () => {
      const item = calcularAcai();
      cart.add(item);
      atualizarPedido();
      status("Açaí adicionado ao pedido.");
      const pedidoSec = document.getElementById("pedido");
      if (pedidoSec) pedidoSec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const resetAcai = document.getElementById("reset-acai");
  if (resetAcai) {
    resetAcai.addEventListener("click", () => {
      document.querySelectorAll('#montagem-acai input[type="checkbox"]').forEach((c) => {
        c.checked = false;
        c.disabled = false;
      });
      calcularAcai();
      status("Montagem do açaí limpa.");
    });
  }

  const limpar = document.getElementById("limpar");
  if (limpar) {
    limpar.addEventListener("click", () => {
      cart.clear();
      atualizarPedido();
      status("Pedido limpo.");
    });
  }

  const copiar = document.getElementById("copiar");
  if (copiar) {
    copiar.addEventListener("click", async () => {
      if (cart.isEmpty()) {
        status("Adicione pelo menos um item antes de copiar.");
        return;
      }
      try {
        await navigator.clipboard.writeText(
          cart.buildWhatsAppMessage(coletarExtras())
        );
        status("Pedido copiado para a área de transferência.");
      } catch {
        status("Não foi possível copiar. Tente enviar pelo WhatsApp.");
      }
    });
  }

  const enviar = document.getElementById("enviar-whatsapp");
  if (enviar) {
    enviar.addEventListener("click", () => {
      if (cart.isEmpty()) {
        status("Adicione pelo menos um item antes de enviar.");
        return;
      }
      const msg = cart.buildWhatsAppMessage(coletarExtras());
      window.open(cart.whatsappUrl(msg), "_blank", "noopener,noreferrer");
      status("WhatsApp aberto. Confira o pedido antes de enviar.");
    });
  }

  const copiarPix = document.getElementById("copiar-pix");
  if (copiarPix) {
    copiarPix.addEventListener("click", async () => {
      if (!el.pixCode || !el.pixCode.value) {
        status("Adicione itens ao pedido para gerar o Pix.");
        return;
      }
      try {
        await navigator.clipboard.writeText(el.pixCode.value);
        status("Código Pix copiado. Cole no app do banco.");
      } catch {
        el.pixCode.select();
        status("Selecione e copie o código manualmente (Ctrl+C).");
      }
    });
  }

  document.querySelectorAll('input[name="pagamento"]').forEach((r) => {
    r.addEventListener("change", mostrarMetodoPagamento);
  });

  document.querySelectorAll("[data-tab]").forEach((b) => {
    b.addEventListener("click", () => ativarCategoria(b.dataset.tab));
  });

  // Links WhatsApp dinâmicos
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = "https://wa.me/" + (cfg.whatsapp || "");
  });

  // Init
  montarBuilderUI();
  carregarCardapio();
  atualizarLimites();
  calcularAcai();
  atualizarPedido();
  mostrarMetodoPagamento();
  ativarCategoria("acai");
})();
