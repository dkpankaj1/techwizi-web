/* ------------------------------------------------------------------
 * Site configuration - single source of truth for business contact data
 * (TASK-016, REQ-117). Placeholder values per OQ-05; replace with the
 * real NAP, email and social URLs before production (TASK-022).
 *
 * Pages declare hooks (data-site / data-site-social) and main.js fills
 * them from this object, so an update here changes every page.
 * ------------------------------------------------------------------ */
window.wiziConfig = {
  brand: 'Wizi',
  address: {
    line1: '123 Business Avenue, Suite 100',
    line2: 'Your City, 00000',
  },
  phone: {
    display: '+1 (555) 010-2030',
    href: 'tel:+15550102030',
  },
  email: {
    display: 'hello@wizi.example',
    href: 'mailto:hello@wizi.example',
  },
  hours: 'Mon-Fri, 9:00-18:00',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=123+Business+Avenue+Suite+100+Your+City',
  socials: {
    facebook: { name: 'Facebook', url: 'https://www.facebook.com/' },
    instagram: { name: 'Instagram', url: 'https://www.instagram.com/' },
    linkedin: { name: 'LinkedIn', url: 'https://www.linkedin.com/' },
  },
};
