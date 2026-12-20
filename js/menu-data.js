// Cardápio — preços, descrições e imagens
// Coloque fotos reais em assets/ e troque o campo "img"
// (ex.: "assets/x-burguer.jpg"). URLs externas também funcionam.
window.FOREST_MENU = {
  acaiSizes: [
    { size: "400", label: "400 ml", price: 18, acomp: 3, frutas: 2, cob: 2 },
    { size: "500", label: "500 ml", price: 20, acomp: 4, frutas: 2, cob: 2 },
    { size: "700", label: "700 ml", price: 28, acomp: 4, frutas: 2, cob: 2 },
    { size: "1000", label: "1 litro", price: 38, acomp: 5, frutas: 2, cob: 2 },
  ],

  acompanhamentos: [
    "Paçoca",
    "Leite em pó",
    "Confete",
    "Canudo wafer",
    "Sucrilhos",
    "Bis",
    "Nescau cereal",
    "Marshmallow",
    "Granola",
  ],

  frutas: [
    { name: "Banana", extra: 0 },
    { name: "Manga", extra: 0 },
    { name: "Uva", extra: 0 },
    { name: "Morango", extra: 3 },
  ],

  coberturas: [
    "Chocolate",
    "Caramelo",
    "Morango",
    "Leite condensado",
    "Tutti-frutti",
    "Groselha azul",
  ],

  premium: [
    { name: "Nutella", extra: 5 },
    { name: "Ovomaltine", extra: 3 },
    { name: "Creme de Kinder", extra: 5 },
  ],

  // [nome, preco, descricao, emoji, img]
  // Imagens de exemplo (Unsplash). Substitua por fotos reais em assets/
  lanches: [
    [
      "X Burguer",
      9,
      "Hambúrguer, queijo, presunto, ketchup, maionese, batata palha e pão brioche.",
      "🍔",
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    ],
    [
      "X Salada",
      13,
      "Hambúrguer, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🥗",
      "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
    ],
    [
      "X Egg",
      15,
      "Hambúrguer, ovo, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🍳",
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop",
    ],
    [
      "X Calabresa",
      17,
      "Hambúrguer, calabresa, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🌶️",
      "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop",
    ],
    [
      "X Frango",
      18,
      "Hambúrguer, frango, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🍗",
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop",
    ],
    [
      "X Bacon",
      18,
      "Hambúrguer, bacon, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🥓",
      "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
    ],
    [
      "X Calabacon",
      22,
      "Hambúrguer, bacon, calabresa, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🍔",
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop",
    ],
    [
      "X Calafrango",
      22,
      "Hambúrguer, calabresa, frango, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🍔",
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
    ],
    [
      "X Frangobacon",
      23,
      "Hambúrguer, bacon, frango, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "🍔",
      "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop",
    ],
    [
      "X Tudo",
      31,
      "2 hambúrgueres, bacon, frango, calabresa, ovo, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.",
      "👑",
      "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop",
    ],
  ],

  extras: [
    [
      "Hambúrguer 56 g",
      4,
      "Adicional",
      "🥩",
      "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&h=300&fit=crop",
    ],
    [
      "Hambúrguer 90 g",
      7,
      "Adicional",
      "🥩",
      "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&h=300&fit=crop",
    ],
    ["Ovo", 3, "Adicional", "🥚", ""],
    ["Catupiry", 3, "Adicional", "🧀", ""],
    ["Cheddar", 2, "Adicional", "🧀", ""],
    [
      "Bacon",
      5,
      "Adicional",
      "🥓",
      "https://images.unsplash.com/photo-1528607929212-72d5e6b6b0b0?w=400&h=300&fit=crop",
    ],
    ["Calabresa", 4, "Adicional", "🌶️", ""],
    ["Frango", 5, "Adicional", "🍗", ""],
    [
      "Refrigerante lata",
      6,
      "Bebida",
      "🥤",
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop",
    ],
    ["Fini Banana", 2, "Cobertura extra", "🍬", ""],
    ["Fini Beijos", 2, "Cobertura extra", "🍬", ""],
    ["Fini Dentadura", 2, "Cobertura extra", "🍬", ""],
  ],
};
