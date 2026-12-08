/*
 * NGÂN NAILS — sample homepage settings.
 * Everything a client would change lives here. Values marked SAMPLE are
 * placeholders for the pitch, not verified business information.
 * Text comes in pairs: { vi, en }. Vietnamese is the page's default language.
 */
window.NGAN = {
  // Where every "Book appointment" button finally goes (Fresha, Chope, a form, WhatsApp, Zalo…).
  // Leave empty to keep the demo note instead of a real booking link.
  bookingUrl: '',

  // SAMPLE contact details, shown in the booking band and footer.
  address: { vi: 'Địa chỉ mẫu, Singapore', en: 'Sample address, Singapore' },
  hours: [
    [{ vi: 'Thứ 3 – Thứ 6', en: 'Tue – Fri' }, '11:00 – 20:00'],
    [{ vi: 'Thứ 7 – CN', en: 'Sat – Sun' }, '10:00 – 19:00'],
    [{ vi: 'Thứ 2', en: 'Mon' }, { vi: 'Nghỉ', en: 'Closed' }],
  ],
  phone: { vi: 'Số điện thoại', en: 'Phone number' },
  email: 'hello@example.com',

  // Footer buttons on phones and tablets. phoneTel: digits for the dialler, e.g. '+6561234567'.
  // mapsUrl: the salon's Google Maps link. Empty shows the demo note.
  phoneTel: '',
  mapsUrl: '',

  // Social profiles. Empty strings show the demo note when clicked.
  social: {
    Instagram: '',
    TikTok: '',
    Facebook: '',
  },
};
