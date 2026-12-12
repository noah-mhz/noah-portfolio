/*
 * NGÂN NAILS — sample homepage settings.
 * Everything a client would change lives here. Values marked SAMPLE are
 * placeholders for the pitch, not verified business information.
 * Text comes in pairs: { vi, en }. Vietnamese is the page's default language.
 */
window.NGAN = {
  // Booking form (js/booking.js). With a WhatsApp number here, e.g. '+6581234567', a request opens
  // WhatsApp with the booking written out for the client to send. Empty: the form shows a confirmation
  // and nothing leaves the page (sample mode).
  bookingWhatsApp: '',

  // SAMPLE opening times the form offers slots in, by day: 0 = Sunday … 6 = Saturday; null = closed.
  // Keep in step with the hours shown below.
  schedule: {
    0: ['10:00', '19:00'],
    1: null,
    2: ['11:00', '20:00'],
    3: ['11:00', '20:00'],
    4: ['11:00', '20:00'],
    5: ['11:00', '20:00'],
    6: ['10:00', '19:00'],
  },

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
