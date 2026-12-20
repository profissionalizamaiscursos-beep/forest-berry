/**
 * Vercel Serverless Function — cria preferência Mercado Pago (Checkout Pro)
 *
 * Variável de ambiente obrigatória:
 *   MP_ACCESS_TOKEN = Access Token de produção (ou TEST-... para sandbox)
 *
 * Deploy: publique a pasta do site na Vercel. Esta função fica em /api/create-preference
 */
module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) {
    return res.status(500).json({
      error:
        "MP_ACCESS_TOKEN não configurado. Defina no painel da Vercel (Environment Variables).",
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const items = Array.isArray(body.items) ? body.items : [];
    const total = Number(body.total) || 0;

    if (!items.length && total <= 0) {
      return res.status(400).json({ error: "Itens ou total inválidos" });
    }

    const mpItems =
      items.length > 0
        ? items.map(function (it) {
            return {
              title: String(it.title || "Item").substring(0, 100),
              quantity: Math.max(1, Number(it.quantity) || 1),
              unit_price: Number(Number(it.unit_price).toFixed(2)),
              currency_id: "BRL",
            };
          })
        : [
            {
              title: String(body.description || "Pedido Forest Berry").substring(0, 100),
              quantity: 1,
              unit_price: Number(total.toFixed(2)),
              currency_id: "BRL",
            },
          ];

    const preference = {
      items: mpItems,
      payer: {
        name: (body.payer && body.payer.name) || "",
        email: (body.payer && body.payer.email) || undefined,
        phone: body.payer && body.payer.phone
          ? { number: String(body.payer.phone).replace(/\D/g, "") }
          : undefined,
      },
      external_reference: String(body.external_reference || body.reference || "").substring(0, 256),
      statement_descriptor: "FOREST BERRY",
      binary_mode: true,
      // Ajuste as URLs após publicar o site
      back_urls: {
        success: body.success_url || undefined,
        failure: body.failure_url || undefined,
        pending: body.pending_url || undefined,
      },
      auto_return: body.success_url ? "approved" : undefined,
    };

    // Remove campos undefined aninhados
    if (!preference.payer.email) delete preference.payer.email;
    if (!preference.payer.phone) delete preference.payer.phone;
    if (!preference.back_urls.success) delete preference.back_urls;

    const mpRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(preference),
    });

    const data = await mpRes.json();
    if (!mpRes.ok) {
      return res.status(mpRes.status).json({
        error: (data && data.message) || "Erro Mercado Pago",
        details: data,
      });
    }

    return res.status(200).json({
      id: data.id,
      init_point: data.init_point,
      sandbox_init_point: data.sandbox_init_point,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Erro interno" });
  }
};
