# Forest Berry — site de pedidos

Site de pedidos para açaí e lanches: montagem de açaí, carrinho, **Pix**, **Mercado Pago (Checkout Pro)** e envio pelo WhatsApp.

**Endereço:** modo manual gratuito por padrão (sem Google Maps / sem API paga). Validação leve: rua + cidade obrigatórios na entrega; telefone opcional com checagem básica de formato.

## Estrutura

```
forest-berry/
├── index.html          ← Cardápio
├── pagamento.html      ← Carrinho, endereço e pagamento
├── css/styles.css
├── js/
│   ├── config.js       ← edite WhatsApp, Pix, Mercado Pago (Google opcional)
│   ├── menu-data.js    ← cardápio e preços
│   ├── maps.js         ← Google Places opcional; sem chave = manual
│   ├── mercadopago.js  ← checkout automático
│   ├── pix.js
│   ├── cart.js
│   └── app.js
├── api/
│   └── create-preference.js   ← função Vercel
├── netlify/functions/
│   └── create-preference.js   ← função Netlify
└── assets/
    └── logo-forest-berry.png  ← logo oficial
```

## Páginas

O site tem **duas páginas reais**: `index.html` (cardápio) e `pagamento.html` (carrinho, endereço, Pix/Mercado Pago, WhatsApp). A navegação é feita por links comuns e o carrinho é salvo automaticamente ao trocar de página. Mantenha os dois arquivos na mesma pasta.

## 1) Configurar `js/config.js`

```js
whatsapp: "5513988647645",
pixKey: "sua-chave-pix",
merchantName: "Forest Berry",
merchantCity: "SAO PAULO",
deliveryFee: 8,

// Google Maps — OPCIONAL. Deixe "" para endereço 100% grátis
googleMapsApiKey: "",

// Mercado Pago
mpPublicKey: "APP_USR-...",
mpApiUrl: "/api/create-preference",
mpPaymentLink: "https://link.mercadopago.com.br/forestberry",
```

## 2) Endereço (manual / grátis)

Por padrão **não há Google Maps**. O cliente digita:

- Rua, número e bairro (obrigatório na entrega)
- Cidade (obrigatório)
- Complemento e telefone (opcionais)

Validação leve no navegador (sem API):

- Rua com pelo menos 5 caracteres
- Cidade preenchida
- Se informar telefone, checa quantidade de dígitos (10–13)

Se quiser autocomplete do Google no futuro, preencha `googleMapsApiKey` (Maps JavaScript API + Places API). O pedido **não** fica bloqueado sem validação Google.

## 3) Mercado Pago — checkout automático

O **Access Token nunca vai no frontend**. Ele fica só no servidor (Vercel/Netlify).

### Credenciais

1. https://www.mercadopago.com.br/developers/panel/app
2. Crie uma aplicação
3. Public Key → `mpPublicKey` no `config.js`
4. Access Token → variável de ambiente `MP_ACCESS_TOKEN`

### Deploy

- **Vercel:** `mpApiUrl: "/api/create-preference"`
- **Netlify:** `mpApiUrl: "/.netlify/functions/create-preference"`

### Fluxo

1. Monta o pedido  
2. **Pagar agora no Mercado Pago** (ou Pix / dinheiro / cartão)  
3. Marca **Já realizei o pagamento** se aplicável  
4. **Enviar pelo WhatsApp**

## 4) GitHub Pages

GitHub Pages **não roda** função serverless. Use Pix ou `mpPaymentLink`.  
Para checkout com valor automático, publique na **Vercel** ou **Netlify**.

## 5) Testar local

```bash
python -m http.server 8080
```

Abra http://localhost:8080

## Visual

Identidade inspirada no logo oficial:

- Fundo creme `#fef9e7`
- Roxo açaí `#4a1c6b` / `#5c2a7e`
- Verde folha `#2d5a3a`
- Tipografia script (Great Vibes) no nome + Georgia nos títulos
- Decoração de folhas nos cantos do hero
