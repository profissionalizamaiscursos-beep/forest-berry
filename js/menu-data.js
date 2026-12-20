// Cardápio — preços, descrições e imagens
// Coloque fotos reais em assets/ e troque o campo "img" (ex.: "assets/x-burguer.jpg")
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

  // [nome, preco, descricao, emoji, img opcional]
  lanches: [
    ["X Burguer", 9, "Hambúrguer, queijo, presunto, ketchup, maionese, batata palha e pão brioche.", "🍔", ""],
    ["X Salada", 13, "Hambúrguer, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🥗", ""],
    ["X Egg", 15, "Hambúrguer, ovo, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🍳", ""],
    ["X Calabresa", 17, "Hambúrguer, calabresa, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🌶️", ""],
    ["X Frango", 18, "Hambúrguer, frango, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🍗", ""],
    ["X Bacon", 18, "Hambúrguer, bacon, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🥓", ""],
    ["X Calabacon", 22, "Hambúrguer, bacon, calabresa, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🍔", ""],
    ["X Calafrango", 22, "Hambúrguer, calabresa, frango, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🍔", ""],
    ["X Frangobacon", 23, "Hambúrguer, bacon, frango, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "🍔", ""],
    ["X Tudo", 31, "2 hambúrgueres, bacon, frango, calabresa, ovo, queijo, presunto, milho, ketchup, maionese, alface, tomate, batata palha e pão brioche.", "👑", ""],
  ],

  extras: [
    ["Hambúrguer 56 g", 4, "Adicional", "🥩", ""],
    ["Hambúrguer 90 g", 7, "Adicional", "🥩", ""],
    ["Ovo", 3, "Adicional", "🥚", ""],
    ["Catupiry", 3, "Adicional", "🧀", ""],
    ["Cheddar", 2, "Adicional", "🧀", ""],
    ["Bacon", 5, "Adicional", "🥓", ""],
    ["Calabresa", 4, "Adicional", "🌶️", ""],
    ["Frango", 5, "Adicional", "🍗", ""],
    ["Refrigerante lata", 6, "Bebida", "🥤", ""],
    ["Fini Banana", 2, "Cobertura extra", "🍬", ""],
    ["Fini Beijos", 2, "Cobertura extra", "🍬", ""],
    ["Fini Dentadura", 2, "Cobertura extra", "🍬", ""],
  ],
};
