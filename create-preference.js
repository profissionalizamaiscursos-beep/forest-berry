/**
 * Netlify Function — cria preferência Mercado Pago (Checkout Pro)
 *
 * Variável de ambiente:
 *   MP_ACCESS_TOKEN = Access Token (produção ou TEST-)
 *
 * Deploy: Netlify → Functions. URL: /.netlify/functions/create-preference
 * Em config.js use: mpApiUrl: "/.netlify/functions/create-preference"
 */
exports.handler = async function (event) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error:
          "MP_ACCESS_TOKEN não configurado. Defina em Site settings → Environment variables.",
      }),
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const items = Array.isArray(body.items) ? body.items : [];
    const total = Number(body.total) || 0;

    if (!items.length && total <= 0) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Itens ou total inválidos" }),
      };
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
      },
      external_reference: String(body.external_reference || body.reference || "").substring(0, 256),
      statement_descriptor: "FOREST BERRY",
      binary_mode: true,
    };

    if (body.payer && body.payer.email) preference.payer.email = body.payer.email;
    if (body.payer && body.payer.phone) {
      preference.payer.phone = {
        number: String(body.payer.phone).replace(/\D/g, ""),
      };
    }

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
      return {
        statusCode: mpRes.status,
        headers,
        body: JSON.stringify({
          error: (data && data.message) || "Erro Mercado Pago",
          details: data,
        }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        id: data.id,
        init_point: data.init_point,
        sandbox_init_point: data.sandbox_init_point,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message || "Erro interno" }),
    };
  }
};
