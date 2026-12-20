// Gera payload Pix (BR Code) estático com valor
window.ForestPix = (function () {
  function crc16(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
        crc &= 0xffff;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  function tlv(id, value) {
    const v = String(value);
    return id + String(v.length).padStart(2, "0") + v;
  }

  function sanitize(text, max) {
    return String(text || "")
      .substring(0, max)
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function generatePayload(amount) {
    const cfg = window.FOREST_CONFIG || {};
    const nome = sanitize(cfg.merchantName, 25) || "LOJA";
    const cidade = sanitize(cfg.merchantCity, 15) || "CIDADE";
    const chave = String(cfg.pixKey || "").trim();
    const valor = amount > 0 ? Number(amount).toFixed(2) : "";

    let payload = "";
    payload += tlv("00", "01");
    payload += tlv("26", tlv("00", "br.gov.bcb.pix") + tlv("01", chave));
    payload += tlv("52", "0000");
    payload += tlv("53", "986");
    if (valor) payload += tlv("54", valor);
    payload += tlv("58", "BR");
    payload += tlv("59", nome);
    payload += tlv("60", cidade);
    payload += tlv("62", tlv("05", "***"));
    payload += "6304";
    payload += crc16(payload);
    return payload;
  }

  function qrUrl(payload, size) {
    const s = size || 160;
    return (
      "https://api.qrserver.com/v1/create-qr-code/?size=" +
      s +
      "x" +
      s +
      "&data=" +
      encodeURIComponent(payload)
    );
  }

  return { generatePayload, qrUrl };
})();
