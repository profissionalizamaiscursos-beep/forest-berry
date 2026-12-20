# Forest Berry — site de pedidos

Site de pedidos para açaí e lanches: montagem de açaí, carrinho, Pix (QR + copia e cola) e envio pelo WhatsApp.

Feito para publicar de graça no **GitHub Pages**, **Netlify** ou **Cloudflare Pages**.

## Estrutura

```
forest-berry/
├── index.html          # Página principal
├── css/
│   └── styles.css
├── js/
│   ├── config.js       # WhatsApp, Pix, nome da loja (edite aqui)
│   ├── menu-data.js    # Cardápio e preços
│   ├── pix.js          # Gera código Pix
│   ├── cart.js         # Carrinho
│   └── app.js          # Interface e eventos
├── assets/             # Logo e fotos do cardápio (opcional)
└── README.md
```

## Configurar antes de publicar

Edite `js/config.js`:

```js
whatsapp: "5513988647645",   // DDI + DDD + número
pixKey: "sua-chave-pix",     // telefone, CPF, e-mail ou chave aleatória
merchantName: "Forest Berry",
merchantCity: "SAO PAULO",   // sem acento, máx. 15 caracteres
```

Preços e itens: `js/menu-data.js`.

Imagens opcionais em `assets/`:

- `logo-forest-berry.png`
- `cardapio-acai.jpg`
- `cardapio-lanches.jpg`

## Publicar de graça

### 1) GitHub Pages (mais simples)

1. Crie um repositório no GitHub (ex.: `forest-berry`).
2. Envie esta pasta para o repositório.
3. Em **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: `main` (ou `master`), pasta `/ (root)`
4. Aguarde 1–2 minutos. O site fica em:
   `https://SEU-USUARIO.github.io/forest-berry/`

Se o repositório se chamar `SEU-USUARIO.github.io`, o site fica na raiz do domínio.

### 2) Netlify (arrastar e soltar)

1. Acesse [netlify.com](https://www.netlify.com) e entre com GitHub (ou e-mail).
2. **Add new site → Deploy manually** e arraste a pasta do projeto.
3. Ou conecte o repositório GitHub e deixe o build vazio (site estático).
4. Domínio gratuito: `alguma-coisa.netlify.app` (pode personalizar).

### 3) Cloudflare Pages

1. [pages.cloudflare.com](https://pages.cloudflare.com)
2. Conecte o GitHub e escolha o repositório.
3. Build command: deixe vazio. Output directory: `/`
4. Deploy. Domínio: `projeto.pages.dev`

## Testar no computador

Abra o `index.html` no navegador **ou** sirva a pasta:

```bash
# Python
python -m http.server 8080

# Node (se tiver)
npx serve .
```

Depois acesse `http://localhost:8080`.

## Pagamentos

| Forma | Situação |
|--------|----------|
| **Pix** | Funciona no site (QR + copia e cola com valor do pedido). Configure `pixKey`. |
| **Dinheiro / Cartão na entrega** | Cliente informa no pedido e confirma no WhatsApp. |
| **Mercado Pago completo** | Precisa de backend (Access Token no servidor). O frontend já tem espaço reservado. |

## Próximos passos (opcional)

- Trocar a chave Pix e o WhatsApp no `config.js`
- Subir no GitHub Pages
- (Depois) Backend Node/Vercel para Checkout Pro do Mercado Pago
