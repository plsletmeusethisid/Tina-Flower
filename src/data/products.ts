import type { L10n } from '@/lib/i18n';

// HOW TO ADD A PRODUCT
// 1. Put its photo(s) in public/products/ (transparent background, WebP or PNG, about 1000px wide).
// 2. Copy one of the entries in `products` below, give it a new `slug` (lowercase-with-dashes, it becomes the URL)
//    and fill in both languages.
// 3. Save. The shop, its category page and its own product page appear on the next deploy.
// All prices below are GUESSES in whole won. Replace them.

export const categories = [
  { id: 'bouquets', label: { ko: '꽃다발', en: 'Bouquets' } },
  { id: 'baskets', label: { ko: '꽃바구니', en: 'Flower Baskets' } },
  { id: 'arrangements', label: { ko: '화병 · 어레인지먼트', en: 'Vases & Arrangements' } },
  { id: 'plants', label: { ko: '식물 · 화분', en: 'Plants & Potted Gifts' } },
  { id: 'wedding', label: { ko: '웨딩', en: 'Wedding' } },
  { id: 'celebration', label: { ko: '축하', en: 'Celebration' } },
  { id: 'funeral', label: { ko: '근조', en: 'Funeral' } },
] as const satisfies readonly { id: string; label: L10n }[];

export type CategoryId = (typeof categories)[number]['id'];

type Option = { id: string; label: L10n; add: number };

/** Choices offered on product pages. `add` is the surcharge in won (GUESS). */
export const options = {
  size: [
    { id: 'standard', label: { ko: '스탠다드', en: 'Standard' }, add: 0 },
    { id: 'deluxe', label: { ko: '디럭스', en: 'Deluxe' }, add: 50000 },
    { id: 'grand', label: { ko: '그랜드', en: 'Grand' }, add: 120000 },
  ],
  wrap: [
    { id: 'signature', label: { ko: '시그니처 블랙', en: 'Signature black' }, add: 0 },
    { id: 'ivory', label: { ko: '아이보리 실크', en: 'Ivory silk' }, add: 0 },
    { id: 'box', label: { ko: '기프트 박스', en: 'Gift box' }, add: 15000 },
  ],
  card: [
    { id: 'none', label: { ko: '없음', en: 'None' }, add: 0 },
    { id: 'card', label: { ko: '메시지 카드', en: 'Message card' }, add: 0 },
    { id: 'ribbon', label: { ko: '리본 문구', en: 'Ribbon message' }, add: 0 },
  ],
} as const satisfies Record<string, readonly Option[]>;

export type OptionKey = keyof typeof options;

export type Product = {
  slug: string;
  category: CategoryId;
  name: L10n;
  summary: L10n;
  description: L10n;
  /** Whole won, before options. */
  price: number;
  /** First image is the cutout shown in the shop. */
  images: string[];
  /** Which choices this product offers besides the message, which is always offered. */
  offers: ('size' | 'wrap')[];
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: 'phalaenopsis-garden',
    category: 'celebration',
    name: { ko: '호접란 가든, 핑크', en: 'Phalaenopsis Garden, Pink' },
    summary: { ko: '청록 도자 수반에 심은 진분홍과 연분홍 호접란', en: 'Magenta and blush orchids planted in a teal ceramic bowl' },
    description: {
      ko: '깊은 진분홍과 맑은 연분홍 호접란을 한 수반에 모아 심고, 흰 자갈과 이끼로 마무리했습니다. 개업과 승진, 취임을 축하하는 자리에 오래 머무는 선물입니다. 리본 문구를 함께 준비해 드립니다.',
      en: 'Deep magenta and pale blush phalaenopsis planted together in one glazed bowl, finished with white gravel and moss. A gift that stays in the room long after an opening, a promotion or an appointment. A ribbon message can be prepared with it.',
    },
    price: 280000,
    images: ['/products/phalaenopsis-garden.webp', '/generated/phalaenopsis-garden-styled.webp'],
    offers: ['size'],
    featured: true,
  },
  {
    slug: 'blush-pedestal',
    category: 'wedding',
    name: { ko: '블러쉬 페데스탈', en: 'Blush Pedestal Centerpiece' },
    summary: { ko: '황동 스탠드 위의 장미와 수국, 크리스털 드롭', en: 'Roses and hydrangea on a brass stand with crystal drops' },
    description: {
      ko: '블러쉬 장미와 분홍 수국, 유칼립투스를 둥글게 올리고 황동 스탠드 아래로 크리스털을 늘어뜨렸습니다. 예식 테이블과 포토존, 기념일 만찬을 위한 센터피스입니다. 수량과 색감은 문의해 주시면 공간에 맞추어 제안드립니다.',
      en: 'Blush roses, pink hydrangea and eucalyptus domed over a brass stand, with crystal strands falling beneath. A centerpiece for reception tables, photo corners and anniversary dinners. Tell us the room and the count and we will propose the palette.',
    },
    price: 350000,
    images: ['/products/blush-pedestal-1.webp', '/generated/blush-pedestal-styled.webp', '/products/blush-pedestal-2.webp', '/products/blush-pedestal-3.webp'],
    offers: ['size'],
    featured: true,
  },
  {
    slug: 'rose-topiary-urn',
    category: 'arrangements',
    name: { ko: '로즈 토피어리 언', en: 'Rose Topiary Urn' },
    summary: { ko: '앤티크 황동 화기에 세운 장미 토피어리', en: 'A rose topiary raised from an antique brass urn' },
    description: {
      ko: '더스티 핑크 장미와 흰 수국, 안개꽃을 한 그루의 나무처럼 올렸습니다. 이끼를 덮은 황동 화기에 새틴 리본과 카드 태그를 달아 드립니다.',
      en: 'Dusty pink roses, white hydrangea and gypsophila shaped like a small tree. The brass urn is dressed with moss, a satin ribbon and a card tag.',
    },
    price: 320000,
    images: ['/products/rose-topiary-urn.webp'],
    offers: ['size'],
    featured: true,
  },
  {
    slug: 'sunshine-basket',
    category: 'baskets',
    name: { ko: '선샤인 바스켓', en: 'Sunshine Basket' },
    summary: { ko: '해바라기와 오렌지 장미, 백합을 담은 라탄 바구니', en: 'Sunflowers, orange roses and lilies in a rattan basket' },
    description: {
      ko: '해바라기와 오렌지 장미, 자줏빛 소국, 흰 백합과 수국을 라탄 바구니에 담았습니다. 병문안과 생일, 감사의 마음을 전하는 날에 어울립니다.',
      en: 'Sunflowers, orange roses, burgundy chrysanthemums, white lilies and hydrangea gathered in a rattan basket. For get-well visits, birthdays and thank-yous.',
    },
    price: 120000,
    images: ['/products/sunshine-basket.webp'],
    offers: ['size', 'wrap'],
    featured: true,
  },
  {
    slug: 'driftwood-garden',
    category: 'plants',
    name: { ko: '유목 다육 정원', en: 'Driftwood Succulent Garden' },
    summary: { ko: '유목과 이끼, 다육식물로 지은 작은 풍경', en: 'A small landscape of driftwood, moss and succulents' },
    description: {
      ko: '유리 수반 위에 유목을 세우고 다육식물과 이끼, 강자갈을 올렸습니다. 물을 자주 주지 않아도 되어 책상과 응접실에 두기 좋습니다.',
      en: 'Driftwood set in a glass dish with succulents, moss and river pebbles. It asks for little water, which suits a desk or a reception room.',
    },
    price: 180000,
    images: ['/products/driftwood-garden.webp'],
    offers: [],
  },
  {
    slug: 'sansevieria-bromeliad',
    category: 'plants',
    name: { ko: '산세베리아 & 구즈마니아 플랜터', en: 'Sansevieria & Bromeliad Planter' },
    summary: { ko: '차콜 세라믹 화분에 심은 산세베리아와 붉은 구즈마니아', en: 'Snake plant and red guzmania in a ribbed charcoal pot' },
    description: {
      ko: '곧게 선 산세베리아 사이로 붉은 구즈마니아 한 송이를 세우고, 포도나무 가지와 이끼볼로 마무리했습니다. 개업과 이전 축하에 많이 찾으시는 화분입니다.',
      en: 'Upright sansevieria around a single red guzmania, finished with a grapevine branch and moss balls. A frequent choice for openings and office moves.',
    },
    price: 160000,
    images: ['/products/sansevieria-bromeliad.webp'],
    offers: [],
  },
  {
    slug: 'white-ceremony-set',
    category: 'wedding',
    name: { ko: '화이트 세레모니 세트', en: 'White Ceremony Set' },
    summary: { ko: '흰 수국과 장미, 푸른 델피늄의 예식 장식 다섯 점', en: 'Five ceremony pieces in white hydrangea, roses and blue delphinium' },
    description: {
      ko: '흰 수국과 장미, 스톡, 푸른 델피늄으로 지은 다섯 점의 세트입니다. 높낮이가 다른 유리 화기와 철제 스탠드로 단상과 입구를 채웁니다. 예식과 추모 예배 모두에 맞추어 구성해 드립니다.',
      en: 'A set of five pieces in white hydrangea, roses, stock and blue delphinium. Glass cylinders at different heights and an iron stand fill an altar or an entrance. Composed for weddings and for memorial services alike.',
    },
    price: 1200000,
    images: ['/products/white-ceremony-set.webp'],
    offers: [],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
