// Mercado Pago — Checkout Pro (preferência via API serverless)
window.ForestMP = (function () {
  function getCfg() {
    return window.FOREST_CONFIG || {};
  }

  function isConfigured() {
    const cfg = getCfg();
    return Boolean(cfg.mpPublicKey && cfg.mpApiUrl);
  }

  function hasFallbackLink() {
    return Boolean(getCfg().mpPaymentLink);
  }

  /**
   * Cria preferência no backend e redireciona ao Checkout Pro
   * items: [{ title, quantity, unit_price }]
   * payer: { name, email?, phone? }
   */
  async function checkout(order) {
    const cfg = getCfg();
    if (!cfg.mpApiUrl) {
      throw new Error("mpApiUrl não configurada");
    }

    const res = await fetch(cfg.mpApiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: order.items,
        total: order.total,
        payer: order.payer || {},
        external_reference: order.reference || "",
        description: order.description || "Pedido Forest Berry",
      }),
    });

    const data = await res.json().catch(function () {
      return {};
    });

    if (!res.ok) {
      throw new Error(data.error || data.message || "Erro ao criar pagamento");
    }

    const url = data.init_point || data.sandbox_init_point;
    if (!url) {
      throw new Error("Preferência criada sem link de pagamento");
    }

    window.open(url, "_blank", "noopener,noreferrer");
    return data;
  }

  function openFallback() {
    const link = getCfg().mpPaymentLink;
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      return true;
    }
    return false;
  }

  return {
    isConfigured: isConfigured,
    hasFallbackLink: hasFallbackLink,
    checkout: checkout,
    openFallback: openFallback,
  };
})();
