/**
 * ============================================================
 *  TODO O CONTEÚDO DA LANDING PAGE ESTÁ NESTE FICHEIRO
 * ============================================================
 * Para um novo imóvel:
 *  1. Altera os textos/valores abaixo.
 *  2. Troca as imagens em src/assets/ (mesmos nomes) ou muda os imports aqui.
 *
 * Dicas:
 *  - Texto a negrito: escreve entre **asteriscos duplos**  → "CPCV com **10%** de sinal"
 *  - Títulos: [linha normal, linha em itálico]
 *  - A tradução para inglês é automática (Google Translate), não é preciso traduzir nada.
 *  - Só o index.html (título do separador / partilha nas redes) é editado à parte.
 */
import {
  Car,
  Flower2,
  MapPin,
  Mountain,
  MoveVertical,
  Shield,
  ShoppingBag,
  Sun,
  TreePine,
  Waves,
  Wind,
} from "lucide-react";

/* ---------- Imagens e vídeo (ficheiros em src/assets/) ---------- */
import heroImage from "./assets/panoramica.jpg";
import emblem from "./assets/rvpt.png";
import galleryCover from "./assets/primeirapagina.jpg";
import sala1 from "./assets/sala1.jpg";
import g0 from "./assets/gallery/01-t1.jpg";
import g1 from "./assets/gallery/02-t1.jpg";
import g2 from "./assets/gallery/03-t1.jpg";
import g3 from "./assets/gallery/04-t1.jpg";
import g4 from "./assets/gallery/05-t1.jpg";
import g5 from "./assets/gallery/06-t1.jpg";
import g6 from "./assets/gallery/07-t1.jpg";
import g7 from "./assets/gallery/08-t1.jpg";
import g8 from "./assets/gallery/09-t1.jpg";
import g9 from "./assets/gallery/10-t1.jpg";
import g10 from "./assets/gallery/11-t1.jpg";
import g11 from "./assets/gallery/12-t1.jpg";
import g12 from "./assets/gallery/13-t1.jpg";
import g13 from "./assets/gallery/14-t3.jpg";
import g14 from "./assets/gallery/15-t3.jpg";
import g15 from "./assets/gallery/16-t3.jpg";
import g16 from "./assets/gallery/17-t3.jpg";
import g17 from "./assets/gallery/18-t3.jpg";
import g18 from "./assets/gallery/19-t3.jpg";
import g19 from "./assets/gallery/20-t3.jpg";
import g20 from "./assets/gallery/21-t3.jpg";
import g21 from "./assets/gallery/22-t3.jpg";
import g22 from "./assets/gallery/23-t3.jpg";
import g23 from "./assets/gallery/24-t3.jpg";
import g24 from "./assets/gallery/25-t3.jpg";
import g25 from "./assets/gallery/26-t3.jpg";
import g26 from "./assets/gallery/27-t3.jpg";
import g27 from "./assets/gallery/28-t3.jpg";
import g28 from "./assets/gallery/29-t3.jpg";
import cozinha2 from "./assets/cozinha2.jpg";
import is1 from "./assets/is1.jpg";
import sala8 from "./assets/sala8.jpg";
import quarto1 from "./assets/quarto1.jpg";
import consultantPhoto from "./assets/profile.png";
import aboutPhoto from "./assets/profile2.png";
import logoLeft from "./assets/logocb.png";
import logoRight from "./assets/logoTeam.png";
import salaPhoto from "./assets/sala.jpg";
import qr from "./assets/qr.png";
import view1 from "./assets/vistasala.jpeg";
import footerLogo from "./assets/footer.png";
import img_7reayt from "./assets/Planta_Projeto-removebg-preview.png";
import img_l9ii4x from "./assets/WhatsApp-Image-2026-11-26-at-10.01.33.jpeg";
import img_asvqgt from "./assets/WhatsApp-Image-2026-11-26-at-10.13.06.jpeg";
import img_q193yy from "./assets/WhatsApp-Image-2026-11-26-at-11.50.05.jpeg";

export const site = {
  /* ============ IMÓVEL ============ */
  property: {
    /** Título e subtítulo grandes no topo */
    heroTitle: "Duas moradias, uma oportunidade para criar o seu futuro!",
    heroSubtitle: "T1 + T3 | Marés, Abrigada | Alenquer",
    /** Morada mostrada junto aos preços (a 2ª parte aparece em itálico) */
    addressStreet: "Rua José Malhado, 3",
    addressHighlight: "Marés, Abrigada",
    /** Preço da opção Investimento / Habitação Própria */
    priceInvestment: "232.000 €",
    priceHousing: "299.000 €",
    /** Links dos anúncios (abrem ao clicar na imagem de cada opção) */
    listingInvestmentUrl: "https://carlos-barata.century21.pt/comprar/C0222-07203",
    listingHousingUrl: "https://carlos-barata.century21.pt/comprar/C0222-07202",
    /** Números do topo da página */
    specs: { rooms: "4", bathrooms: "3", area: "587 m²", parking: "1" },
  },

  /* ============ IMAGENS ============ */
  images: {
    hero: heroImage,
    heroAlt: "Fachada do imóvel",
    emblem, // logo/emblema por cima do título
    gallery: [
      { src: g0, alt: "Fachada 1 (T1)" },
      { src: g1, alt: "Atrio Principal (T1)" },
      { src: g2, alt: "Cozinha 1 (T1)" },
      { src: g3, alt: "Corredor 1 (T1)" },
      { src: g4, alt: "Quarto 1A (T1)" },
      { src: g5, alt: "Quarto 1B (T1)" },
      { src: g6, alt: "Quarto 2A (T1)" },
      { src: g7, alt: "Sala 1 (T1)" },
      { src: g8, alt: "Sala 2 (T1)" },
      { src: g9, alt: "Suite 1 (T1)" },
      { src: g10, alt: "Suite 2 (T1)" },
      { src: g11, alt: "Wc Suite 1 (T1)" },
      { src: g12, alt: "Wc Suite 2 (T1)" },
      { src: g13, alt: "Sala 1 (T3)" },
      { src: g14, alt: "Sala 2 (T3)" },
      { src: g15, alt: "Sala 3 (T3)" },
      { src: g16, alt: "Sala 4 (T3)" },
      { src: g17, alt: "Cozinha 1 (T3)" },
      { src: g18, alt: "Cozinha 2 (T3)" },
      { src: g19, alt: "Quarto 1 (T3)" },
      { src: g20, alt: "Quarto 2 (T3)" },
      { src: g21, alt: "Quarto 3 (T3)" },
      { src: g22, alt: "Quarto 4 (T3)" },
      { src: g23, alt: "Wc 1 (T3)" },
      { src: g24, alt: "Wc 2 (T3)" },
      { src: g25, alt: "Quintal 1 (T3)" },
      { src: g26, alt: "Telheiro 1 (T3)" },
      { src: g27, alt: "Garagem 1 (T3)" },
      { src: g28, alt: "Garagem 2 (T3)" },
    ],
    aboutPhoto,
    aboutLogos: [logoLeft, logoRight],
    investmentPhoto: salaPhoto,
    housingPhoto: img_l9ii4x,
    plan: img_7reayt, // planta
    qr,
    investmentView: view1, // imagem clicável (anúncio Investimento)
    housingView: img_asvqgt, // imagem clicável (anúncio Habitação)
    virtualTourPoster: sala1, // imagem do botão "Visita Virtual" no telemóvel
    map: img_q193yy,
    footerLogo,
    video: "https://pub-f132656b6b4347e1afb12b8a4181dffa.r2.dev/Video%20-%20Mares-27.mp4", // vídeo da secção 08
  },

  /* ============ SOBRE MIM ============ */
  about: {
    title: ["O que me proponho", "fazer por si..."],
    paragraphs: [
      "A minha abordagem assenta no rigor, transparência e na gestão de expectativas baseada em dados, pilares que entendo serem essenciais para a sua decisão. Com um percurso multidisciplinar em finanças, tecnologia e imobiliário, entendo a necessidade de processos eficientes, ágeis e sem ruído.",
      "O meu compromisso é gerir o seu imóvel com a mesma visão estratégica que aplicaria no seu negócio: foco total em resultados, otimização de tempo e proteção absoluta do seu investimento. Conte comigo e com a estrutura da NT Real Estate Team, bem como do nosso parceiro de eleição, a Century 21 Colombo, para uma mediação de alto nível, onde a sua prioridade é o meu único indicador de sucesso.",
    ],
  },

  /* ============ A RESIDÊNCIA (secção 02) ============ */
  residence: {
    title: ["A casa é o lugar onde vive", "O lugar é a forma como vive."],
    text: "A qualidade deste projeto começa na ideia de base: duas moradias com identidade própria, numa propriedade pensada para viver ao ar livre. \nA T1 e a T3 não são iguais, e isso é uma vantagem, porque cada uma responde a uma necessidade diferente. \nA T1 dá uma entrada simples e imediata. \nA T3, com três quartos, tem espaço para uma família crescer e para necessidades diferentes ao longo do tempo. Numa remodelação futura, a T3 permite fazer bem desde o início: repensar a distribuição, escolher materiais de qualidade e modernizar os acabamentos, sem as limitações de uma casa já terminada. Essa liberdade é rara e é o que permite criar uma casa com carácter próprio, em vez de uma casa igual a tantas outras. \nEm resumo, a propriedade junta uma localização residencial, duas moradias, espaço exterior e margem para o comprador a moldar, e dá a quem a escolhe a oportunidade de fazer diferente, passo a passo.",
    tagline: "Localização privilegiada – Tudo à distância de uma caminhada",
    slogan: "DUAS MORADIAS. \nUMA OPORTUNIDADE.",
    addressStreet: "Rua José Malhado, 3",
    addressHighlight: "Marés, Abrigada, Alenquer",
    price: "299.000 €",
    /** Link do anúncio (abre ao clicar na planta) – TROCAR */
    listingUrl: "https://carlos-barata.century21.pt/comprar/C0222-07447",
  },

  /* ============ INVESTIMENTO – DOSSIÊ (secção 03) ============ */
  dossier: {
    text: "Marés, Abrigada · Alenquer. Um conjunto T1 + T3 com 587 m² de terreno, adquirível por **299 000 €**, com margem de valorização por remodelação e três formas distintas de a capturar.",
    stats: [
      { value: "299 000 €", label: "Preço do conjunto" },
      { value: "T1 + T3", label: "86 m² + 113 m² de área bruta" },
      { value: "587 m²", label: "Terreno (152 + 435 m²)" },
      { value: "545 000 €", label: "Valor de venda após obras" },
    ],
    linkLabel: "Dossiê de Investimento",
    linkUrl: "https://drive.google.com/file/d/1XidxLilJxEE5lspEFtxZpcxuRFjaL6la/view?usp=drive_link",
    hypothesesTitle: "Resumo das hipóteses",
    hypotheses: [
      { tag: "Hipótese A", title: "Remodelar e vender em conjunto", value: "+11,1%", note: "retorno sobre o capital investido · ~12 meses", highlight: false },
      { tag: "Hipótese B · Maior retorno", title: "Separar, remodelar e vender em separado", value: "+15,0%", note: "retorno sobre o capital investido · ~12–15 meses", highlight: true },
      { tag: "Hipótese C", title: "Separar e arrendar as duas casas", value: "4,3%", note: "yield bruta anual + 100 mil € de valor criado", highlight: false },
    ],
  },

  /* ============ INVESTIMENTO ============ */
  investment: {
    title1: ["Nua Propriedade + Usufruto Vitalício", "Um investimento à sua medida"],
    title2: ["Duas moradias", "Três estratégias."],
    /** Texto do cartão "O Negócio" – um parágrafo por linha */
    business: [
      "Nas Marés, Abrigada, a compra não é de uma casa, é de duas. A T1 e a T3 estão na mesma propriedade, mas têm estados diferentes e permitem caminhos diferentes. Com a mesma aquisição, o comprador fica com mais metros, mais flexibilidade e mais liberdade para decidir como e quando avança.",
      "O primeiro caminho é mudar-se já para a T1, que reúne as condições mínimas de habitabilidade, e remodelar a T3 com calma. Obra e vida acontecem no mesmo sítio, sem rendas a pagar noutro lado e com o projeto sempre à vista. Dá para fazer a remodelação por fases, ao ritmo do orçamento, e a T3 passa a ser a casa definitiva da família quando estiver pronta.",
      "O segundo caminho é remodelar as duas antes de entrar. Quem quer partir de uma base totalmente sua pode modernizar a T1 e transformar a T3 de raiz, escolhendo acabamentos, distribuição dos espaços e estilo. Fica uma propriedade coerente do princípio ao fim, pensada à medida de quem a vai habitar.",
      "Há ainda um terceiro caminho: viver numa moradia e preparar a outra para acolher familiares ou para um projeto de investimento. A brochura indica que estas soluções estão sempre sujeitas à verificação das condições legais e urbanísticas aplicáveis, por isso convém confirmar esse ponto antes de decidir.",
    ],
    /** Texto do cartão "A Valorização" – um parágrafo por linha */
    valuation: [
      "Este projeto valoriza-se por dois lados: pelo que já tem e pelo que o comprador lhe pode acrescentar. Ter duas moradias na mesma propriedade, com espaços exteriores, é uma combinação pouco comum. Essa característica já pesa por si só, porque o imóvel serve vários perfis de comprador e várias formas de utilização.",
      "A margem de valorização mais clara está na T3. Ao comprar uma moradia que precisa de remodelação, quem investe fica com o valor criado pela obra. Repensar os espaços interiores, modernizar os acabamentos e adaptar a casa ao estilo de vida dos proprietários transforma um imóvel por remodelar numa casa de três quartos pronta a habitar. A T1 acompanha esse processo: pode ser habitada desde o primeiro dia e melhorada gradualmente, o que a valoriza sem obrigar a parar a vida.",
      "Os espaços exteriores contam muito neste conjunto. Quando são tratados, com zonas de estar, de refeições ao ar livre, jardim ou pátio, passam a ser uma extensão da casa e um argumento forte numa futura venda ou arrendamento. A localização, numa zona residencial de Alenquer e fora dos centros urbanos mais movimentados, junta-se a isto e dá a quem a procura espaço, tranquilidade e identidade própria.",
      "A flexibilidade de uso também valoriza. Duas moradias independentes permitem acolher a família, ter uma casa de apoio ou estudar uma solução de rendimento, sempre sujeito às condições legais e urbanísticas aplicáveis. Um imóvel que se adapta às várias",
    ],
  },

  /* ============ HABITAÇÃO PRÓPRIA ============ */
  housing: {
    title1: ["Duas moradias", "Uma oportunidade para criar o seu futuro!"],
    title2: "A sua propriedade",
    /** Títulos dos 3 cartões (2.ª linha opcional) */
    businessTitle: ["Moradia T1", "Uma casa para começar"],
    valuationTitle: ["Moradia T3", "Um projeto para transformar"],
    qualityTitle: ["A oportunidade", "de fazer diferente"],
    business: [
      "A moradia T1 apresenta condições mínimas de habitabilidade, permitindo a sua utilização imediata, sem prejuízo da possibilidade de realizar melhorias e modernizações futuras.",
      "É uma solução interessante para quem procura uma primeira habitação e pretende avançar gradualmente com a valorização do imóvel, adaptando os espaços ao seu gosto e às suas necessidades.",
    ],
    valuation: {
      marketIntro:
        "A moradia T3 necessita de obras de remodelação para poder ser habitada, representando uma oportunidade para repensar os espaços interiores, modernizar os acabamentos e criar uma casa ajustada ao estilo de vida dos futuros proprietários.\n\nCom três quartos, oferece potencial para desenvolver uma solução habitacional para uma família, com espaço para diferentes necessidades ao longo do tempo.",
      market: [

      ],
      scenarioIntro: "",
      scenario: [

      ],
    },
    quality: [
      "Nem todas as casas têm de estar prontas. Algumas oferecem a oportunidade de começar com o que é essencial e construir, passo a passo, aquilo que realmente procuramos. Aqui encontra duas moradias com características distintas: uma T1 com condições mínimas para habitar de imediato e uma T3 que aguarda uma remodelação para ganhar uma nova vida. Duas moradias. Diferentes possibilidades.",
      "Um projeto que pode começar consigo."
    ],
  },

  /* ============ DIFERENCIAIS (ícones: lucide-react) ============ */
  amenities: [
    { icon: TreePine, label: "Vista Campo" },
    { icon: Sun, label: "Duas frentes" },
    { icon: Shield, label: "Segurança" },
    { icon: Flower2, label: "Tranquilidade" },
    { icon: ShoppingBag, label: "Serviços na proximidade" },
    { icon: Mountain, label: "Próximo da montanha" },
    { icon: Car, label: "Garagem" },
    { icon: MapPin, label: "Alenquer a 12 minutos" },
  ],

  /* ============ GALERIA / VÍDEO / VIRTUAL TOUR ============ */
  gallery: { title: ["Duas moradias,", "uma só", "oportunidade"] }, // [antes, antes do itálico, itálico]
  video: { title: ["Conheça o imóvel", "em movimento"] },
  virtualTour: {
    title: ["Explore cada espaço", "como se lá estivesse"],
    tours: [
      { label: "Moradia T1", poster: g7, url: "https://virtualhome360.pt/app/viewer/Mares-2027-moradia-t1" },
      { label: "Moradia T3", poster: g13, url: "https://virtualhome360.pt/app/viewer/mares-2027-moradia-t3" },
    ],
  },

  /* ============ LOCALIZAÇÃO ============ */
  location: {
    title: ["Marés,", "Abrigada, Alenquer"],
    addressLines: ["Rua José Malhado, 3", "Marés, Abrigada, Alenquer - Portugal"],
    places: [
      { label: "Abrigada", dist: "3 min" },
      { label: "Serra de Montejunto", dist: "20 min" },
      { label: "Escolas", dist: "2 min" },
      { label: "Alenquer", dist: "15 min" },
    ],
    mapLabel: "Marés",
    mapUrl:
      "https://www.google.com/maps/place/Rua+Jos%C3%A9+Malhado+3,+2580-067+Abrigada/@39.1373621,-9.0009542,17z/data=!3m1!4b1!4m6!3m5!1s0xd18dab33d557523:0x3e9eddc969fb8a42!8m2!3d39.1373621!4d-8.9983793!16s%2Fg%2F11x6qsr557?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  },

  /* ============ CONTACTO / CONSULTOR ============ */
  contact: {
    title: ["Agende sua", "visita exclusiva"],
    text: "Estarei disponível para apresentar pessoalmente cada detalhe desta residência excepcional. Visitas com hora marcada, sete dias por semana.",
  },
  consultant: {
    name: "Carlos Barata",
    role: "Consultor imobiliário",
    photo: consultantPhoto,
    phoneDisplay: "(351) 924007954",
    phoneE164: "+351924007954",
    /** WhatsApp: só dígitos, com indicativo */
    whatsapp: "351924007954",
    email: "carlos.barata@century21.pt",
    social: {
      facebook: "https://www.facebook.com/carlos.barata.oficial",
      linkedin: "https://www.linkedin.com/in/carlos-barata-c21-oficial/",
      instagram: "https://www.instagram.com/carlos_barata_oficial",
      tiktok: "https://www.tiktok.com/@carlos_barata_ofi",
      youtube: "https://www.youtube.com/@carlosmbarata_oficial",
    },
  },

  /* ============ RODAPÉ ============ */
  footer: {
    licence: "Numodi - Mediação Imobiliária, Lda. | AMI 7002",
    copyright: "© 2026 Century 21 Imóveis de Luxo. Todos os direitos reservados.",
  },
};
