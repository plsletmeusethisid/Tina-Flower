// Shop-wide settings. Everything marked GUESS is a placeholder for the owner to replace.

export const site = {
  name: 'Tina Flower',
  nameKo: '티나 플라워',
  /** Shows a thin "placeholders" bar on every page. Set to false once the GUESS values are real. */
  showPlaceholderNotice: true,
  currency: 'KRW', // GUESS: the business is US-registered, so this may need to be USD
  phone: '000-0000-0000', // GUESS
  email: 'hello@example.com', // GUESS
  address: { ko: '주소 미정', en: 'Address to be confirmed' }, // GUESS
  hours: { ko: '매일 09:00 – 19:00', en: 'Daily 9:00 – 19:00' }, // GUESS
  deliveryArea: { ko: '배송 지역 미정', en: 'Delivery area to be confirmed' }, // GUESS
  // GUESS: delivery windows offered on the product page
  deliveryWindows: ['09:00 – 12:00', '12:00 – 15:00', '15:00 – 18:00', '18:00 – 20:00'],
} as const;
