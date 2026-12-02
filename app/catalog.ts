export const colors = {
  "Preto": "#222222",
  "Areia": "#e5dac1",
  "Cinza": "#90908d",
  "Laranja": "#ff5029",
  "Verde ácido": "#d8fa36",
} as const;

export type Color = keyof typeof colors;
export type Product = {
  id: string; name: string; category: string; shape: string;
  price: number; colors: Color[]; sizes: string[]; print: string; description: string;
};

const grades = ["P", "M", "G", "GG"];
export const products: Product[] = [
  { id: "01", name: "Camiseta Concreto", category: "Camisetas", shape: "tee", price: 12990, colors: ["Preto", "Cinza"], sizes: grades, print: "RUA 85", description: "Modelagem ampla e assinatura de peito inspirada nas placas da cidade." },
  { id: "02", name: "Camiseta Manifesto", category: "Camisetas", shape: "tee", price: 14990, colors: ["Areia", "Preto"], sizes: grades, print: "SEM LICENÇA", description: "Uma frase de cartaz em uma camiseta de algodão com gola firme." },
  { id: "03", name: "Camiseta Origem", category: "Camisetas", shape: "tee", price: 13990, colors: ["Laranja", "Areia"], sizes: grades, print: "ORIGEM 85", description: "Estampa tipográfica que leva o DDD de Fortaleza para a rua." },
  { id: "04", name: "Moletom Asfalto", category: "Moletons", shape: "hoodie", price: 25990, colors: ["Preto", "Cinza"], sizes: grades, print: "RUA 85", description: "Capuz amplo, bolso canguru e um corte pensado para sobreposições." },
  { id: "05", name: "Boné 85", category: "Acessórios", shape: "cap", price: 8990, colors: ["Preto", "Verde ácido"], sizes: [], print: "85", description: "Seis painéis, aba curva e fecho ajustável." },
  { id: "06", name: "Tote Bag Território", category: "Acessórios", shape: "tote", price: 7990, colors: ["Areia", "Preto"], sizes: [], print: "TERRITÓRIO", description: "Bolsa de lona com alças longas e estampa inspirada nos lambe-lambes." },
];

export const looks = [
  { src: "/editorial-01.webp", caption: "Sob o viaduto", alt: "Modelo de camiseta preta sob um viaduto de concreto" },
  { src: "/editorial-02.webp", caption: "Sol na parede", alt: "Modelo de camiseta clara junto a um muro ao sol" },
  { src: "/editorial-03.webp", caption: "Ponto de encontro", alt: "Dois modelos diante de um portão metálico" },
  { src: "/editorial-04.webp", caption: "A marca no tecido", alt: "Detalhe da malha preta e da estampa da RUA 85" },
];

export const money = (cents: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
