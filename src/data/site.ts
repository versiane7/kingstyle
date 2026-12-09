/**
 * Dados da marca — extraídos do Instagram @king_style038.
 * Bio original: "KING STYLE | Moda Masculina · Um novo conceito em moda
 * masculina · Arinos • MG · Vista-se como um Rei!"
 */
export const SITE = {
  name: "King Style",
  tagline: "Vista-se como um Rei",
  description: "Um novo conceito em moda masculina.",
  city: "Arinos",
  state: "MG",
  instagram: "king_style038",
  instagramUrl: "https://www.instagram.com/king_style038/",
  /** Direct do Instagram — abre a conversa com a loja. */
  directUrl: "https://ig.me/m/king_style038",
  /** Grupo de novidades no WhatsApp (link público da bio). */
  whatsappGroup: "https://chat.whatsapp.com/Dcf6ZtRoLLGJi02EE1nPT3",
  /**
   * Número do WhatsApp da loja, só dígitos com DDI + DDD (ex.: "5538999999999").
   * Enquanto estiver vazio, os pedidos abrem o Direct do Instagram.
   */
  whatsapp: "",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=King+Style+Moda+Masculina+Arinos+MG",
} as const;

/** Link de contato com mensagem pronta: WhatsApp quando houver número, senão Direct. */
export function contactHref(message: string): string {
  if (SITE.whatsapp) {
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  }
  return SITE.directUrl;
}

export const NAV = [
  { label: "Coleção", href: "#colecao" },
  { label: "Calçados", href: "#calcados" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "A Loja", href: "#loja" },
] as const;

export const SIZES = ["P", "M", "G", "GG", "XG"] as const;

export const STYLES = [
  { id: "casual", label: "Casual", image: "/images/photos/polo-black.webp", pos: "50% 30%" },
  { id: "social", label: "Social", image: "/images/photos/look-suit.webp", pos: "50% 25%" },
  { id: "street", label: "Street", image: "/images/photos/look-leather.webp", pos: "60% 40%" },
  { id: "tenis", label: "Tênis", image: "/images/photos/sneaker-af1.webp", pos: "50% 50%" },
] as const;

export type StyleId = (typeof STYLES)[number]["id"];

export const CATEGORIES = [
  { n: "01", name: "Camisetas", tags: "Básicas · Estampadas · Premium", image: "/images/photos/tee-concrete.webp" },
  { n: "02", name: "Polos", tags: "Piquet · Listradas · Grifes", image: "/images/photos/polo-black.webp" },
  { n: "03", name: "Bermudas", tags: "Sarja · Tactel · Jeans", image: "/images/ig/p01.webp" },
  { n: "04", name: "Jaquetas", tags: "Couro · Bomber · Corta-vento", image: "/images/photos/look-brown.webp" },
  { n: "05", name: "Social", tags: "Camisas · Blazers · Calças", image: "/images/photos/look-suit.webp" },
  { n: "06", name: "Calçados", tags: "Tênis · Casual · Sapatênis", image: "/images/photos/sneaker-af1.webp" },
  { n: "07", name: "Acessórios", tags: "Bonés · Cintos · Kits", image: "/images/ig/p09.webp" },
] as const;

export const SNEAKERS = [
  { title: "Cano alto", text: "Presença do tornozelo para cima.", image: "/images/photos/sneakers-red.webp", w: 1800, h: 1013, pos: "50% 50%" },
  { title: "Branco absoluto", text: "O tênis que combina com tudo do armário.", image: "/images/photos/sneakers-float.webp", w: 1800, h: 2700, pos: "50% 45%" },
  { title: "Noite", text: "Tons escuros para quando o rolê começa tarde.", image: "/images/photos/sneakers-dark.webp", w: 1800, h: 1805, pos: "50% 60%" },
  { title: "A parede", text: "Do casual ao esportivo, para o dia inteiro.", image: "/images/photos/sneaker-wall.webp", w: 1400, h: 2096, pos: "50% 50%" },
] as const;

export const LOOKS = [
  { n: "I", name: "Cidade", note: "Alfaiataria preta, passo firme.", image: "/images/photos/look-walk.webp", pos: "50% 30%" },
  { n: "II", name: "Inverno", note: "Sobretudo cinza e cachecol.", image: "/images/photos/look-coat.webp", pos: "50% 30%" },
  { n: "III", name: "Couro", note: "Jaqueta caramelo, textura que se sente.", image: "/images/photos/look-brown.webp", pos: "50% 40%" },
  { n: "IV", name: "Noite", note: "Terno escuro para fechar o dia.", image: "/images/photos/look-suit.webp", pos: "50% 25%" },
] as const;

export const STANDARD = [
  {
    title: "Curadoria",
    text: "Cada peça passa pelas nossas mãos antes da arara. Só fica o que a gente vestiria.",
    image: "/images/photos/polos-stack.webp",
    pos: "50% 40%",
  },
  {
    title: "Caimento",
    text: "Modelagens que vestem bem de verdade — do slim ao confort, sem sobra e sem aperto.",
    image: "/images/photos/rack-colors.webp",
    pos: "40% 50%",
  },
  {
    title: "Detalhe",
    text: "Gola que não deforma, costura reforçada, etiqueta certa. O detalhe é o que separa.",
    image: "/images/photos/polos-fold.webp",
    pos: "50% 50%",
  },
] as const;

/** Posts reais do @king_style038. */
export const FEED = [
  { src: "/images/ig/p03.webp", alt: "Conjunto camiseta e bermuda azul-marinho montado na loja" },
  { src: "/images/ig/p02.webp", alt: "Fachada da King Style com o letreiro dourado" },
  { src: "/images/ig/p06.webp", alt: "Polos dobradas nas cores branco, vermelho e amarelo" },
  { src: "/images/ig/p12.webp", alt: "Camiseta branca com a frase “Falar com todos, andar com poucos e confiar só em Deus”" },
  { src: "/images/ig/p05.webp", alt: "Polo branca estampada com bermuda jeans" },
  { src: "/images/ig/p08.webp", alt: "Araras com camisas e polos coloridas dentro da loja" },
  { src: "/images/ig/p01.webp", alt: "Polo vermelha e bermuda branca" },
  { src: "/images/ig/p09.webp", alt: "Boné branco do kit disponível na loja" },
] as const;
