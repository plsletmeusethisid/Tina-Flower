import type { Locale } from '@/lib/i18n';

// All interface and page copy, in both languages. Product copy lives in src/data/products.ts.

const ko = {
  meta: { title: 'Tina Flower · 티나 플라워', description: '꽃으로 전하는 가장 조용한 호사. 예식과 축하, 추모의 자리를 위한 플라워 스튜디오.' },
  notice: '미리보기 · 가격과 매장 정보는 임시 값입니다',
  nav: { shop: '숍', cart: '장바구니', language: 'English', home: '티나 플라워 홈' },
  hero: {
    eyebrow: '플라워 스튜디오',
    title: '꽃으로 전하는\n가장 조용한 호사',
    body: '아침에 들여온 꽃으로 한 점씩 짓고, 고르신 시간에 직접 전해 드립니다.',
    cta: '컬렉션 보기',
  },
  featured: { title: '이 계절의 작품', all: '전체 보기' },
  atelier: {
    eyebrow: '스튜디오에서',
    title: '한 점을 위한 빛',
    body: '보석을 고르듯 한 송이를 고릅니다. 색은 줄이고, 형태는 또렷하게. 받는 분의 자리에 놓였을 때 가장 아름답도록 짓습니다.',
  },
  occasions: {
    title: '마음을 전하는 자리',
    items: [
      { id: 'wedding', title: '웨딩', body: '예식 단상과 테이블, 포토존을 위한 장식' },
      { id: 'celebration', title: '축하', body: '개업 · 승진 · 취임을 위한 난과 화분' },
      { id: 'funeral', title: '근조', body: '조용하고 단정한 추모의 꽃' },
    ],
  },
  promise: [
    { title: '당일 아침의 꽃', body: '작품은 출고하는 날 아침에 짓습니다.' },
    { title: '시간 지정 배송', body: '날짜와 시간대를 고르시면 그때 전해 드립니다.' },
    { title: '손글씨 카드', body: '메시지 카드와 리본 문구를 대신 써 드립니다.' },
  ],
  shop: { title: '숍', all: '전체', empty: '이 카테고리의 작품은 촬영 중입니다. 곧 선보이겠습니다.' },
  product: {
    size: '사이즈',
    wrap: '포장',
    card: '메시지',
    message: '문구',
    messageHint: '카드 또는 리본에 들어갈 문구 (최대 100자)',
    date: '배송 날짜',
    time: '배송 시간',
    qty: '수량',
    add: '장바구니에 담기',
    added: '장바구니에 담았습니다',
    viewCart: '장바구니 보기',
    back: '숍으로 돌아가기',
    gallery: '사진',
  },
  cart: {
    title: '장바구니',
    empty: '장바구니가 비어 있습니다.',
    browse: '작품 둘러보기',
    remove: '삭제',
    total: '합계',
    checkout: '주문하기',
    checkoutNote: '결제는 다음 단계에서 연결됩니다.',
    delivery: '배송',
  },
  footer: { tagline: '꽃으로 전하는 가장 조용한 호사', contact: '문의', hours: '영업 시간', delivery: '배송 지역', rights: '모든 권리 보유' },
};

const en: typeof ko = {
  meta: { title: 'Tina Flower', description: 'The quietest luxury, in bloom. A flower studio for weddings, celebrations and remembrance.' },
  notice: 'Preview · prices and business details are placeholders',
  nav: { shop: 'Shop', cart: 'Cart', language: '한국어', home: 'Tina Flower home' },
  hero: {
    eyebrow: 'Flower studio',
    title: 'The quietest luxury,\nin bloom',
    body: 'Each piece is composed the morning it leaves the studio and delivered by hand at the hour you choose.',
    cta: 'View the collection',
  },
  featured: { title: 'Pieces of the season', all: 'View all' },
  atelier: {
    eyebrow: 'From the studio',
    title: 'One piece, one light',
    body: 'We choose a stem the way a jeweller chooses a stone. Fewer colours, clearer form. Every piece is composed for the place where it will finally stand.',
  },
  occasions: {
    title: 'For the moments that matter',
    items: [
      { id: 'wedding', title: 'Weddings', body: 'Ceremony pieces, table centerpieces and photo corners' },
      { id: 'celebration', title: 'Celebrations', body: 'Orchids and planters for openings, promotions and appointments' },
      { id: 'funeral', title: 'Funerals', body: 'Quiet, composed flowers of remembrance' },
    ],
  },
  promise: [
    { title: 'Flowers of the morning', body: 'Every piece is made on the day it leaves.' },
    { title: 'Delivery at your hour', body: 'Choose a date and a window and it arrives then.' },
    { title: 'Handwritten cards', body: 'We write your message card or ribbon for you.' },
  ],
  shop: { title: 'Shop', all: 'All', empty: 'Pieces in this category are being photographed. They will be here soon.' },
  product: {
    size: 'Size',
    wrap: 'Wrapping',
    card: 'Message',
    message: 'Your words',
    messageHint: 'Text for the card or ribbon (up to 100 characters)',
    date: 'Delivery date',
    time: 'Delivery time',
    qty: 'Quantity',
    add: 'Add to cart',
    added: 'Added to your cart',
    viewCart: 'View cart',
    back: 'Back to the shop',
    gallery: 'Photos',
  },
  cart: {
    title: 'Cart',
    empty: 'Your cart is empty.',
    browse: 'Browse the collection',
    remove: 'Remove',
    total: 'Total',
    checkout: 'Checkout',
    checkoutNote: 'Payment is connected in the next step.',
    delivery: 'Delivery',
  },
  footer: { tagline: 'The quietest luxury, in bloom', contact: 'Contact', hours: 'Hours', delivery: 'Delivery area', rights: 'All rights reserved' },
};

export const copy: Record<Locale, typeof ko> = { ko, en };
