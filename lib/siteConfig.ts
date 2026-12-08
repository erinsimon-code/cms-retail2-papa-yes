// Single source of truth for brand, company info, domain and shared legal copy.
const BRAND_NAME = 'Papa Yes Shop';
const DOMAIN = 'lovepapayes-shop.com';
const LEGAL_ENTITY = 'Contract Management Solutions LLC';

const sampleMessages: string[] = [
  // 1-3: account / order notifications
  `${BRAND_NAME}: Thanks for signing up for ${BRAND_NAME} texts! Msg frequency varies. Msg & data rates may apply. Reply HELP for help. Reply STOP to opt out.`,
  `${BRAND_NAME}: We received your order #31847 and are getting it ready. We'll text you when it ships. Reply STOP to opt out.`,
  `${BRAND_NAME}: Good news! Order #31847 is on its way. Sign in for tracking at https://${DOMAIN}/login. Reply STOP to opt out.`,
  // 4-5: promotional
  `${BRAND_NAME}: Fresh picks just landed in Gaming, Audio and Smart Home. Take a look at https://${DOMAIN}/product. Reply STOP to opt out.`,
  `${BRAND_NAME}: This week's featured deals are live on TVs, tablets and kitchen essentials at https://${DOMAIN}/product. Reply STOP to opt out.`,
];

export const siteConfig = {
  brandName: BRAND_NAME,
  domain: DOMAIN,
  websiteUrl: `https://${DOMAIN}`,
  legalEntity: LEGAL_ENTITY,
  address: '390 NE 191st St STE 65151, Miami, FL 33179',
  addressLine1: '390 NE 191st St STE 65151',
  addressLine2: 'Miami, FL 33179',
  supportEmail: 'support@lovepapayes-shop.com',
  supportPhone: '(786) 209-1683',
  supportPhoneTel: 'tel:+17862091683',
  hours: 'We reply to messages within 2 business days.',
  lastUpdated: 'December 7, 2026',

  // Front-end only Subscriber Login accepted by the sign-up form
  demoSubscriberLogin: '1234',

  siteTitle: `${BRAND_NAME} | Everything new for home and play`,
  siteDescription: `${BRAND_NAME} is an online store operated by ${LEGAL_ENTITY} selling brand-new electronics, home and play essentials. Pay in full or choose from multiple convenient financing options at checkout.`,

  // No free-shipping claim is used.
  announcement: 'BRAND-NEW TECH, HOME AND PLAY \u00B7 MULTIPLE CONVENIENT FINANCING OPTIONS AT CHECKOUT',

  programName: `${BRAND_NAME} Order Updates & Deals`,

  // 1-3 = account/order notifications, 4-5 = promotional. None mention financing, credit, approval or payment plans.
  sampleMessages,
  accountMessages: sampleMessages.slice(0, 3),
  promotionalMessages: sampleMessages.slice(3),

  noSharingSentence:
    'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.',

  mobileSharingSentence:
    'Mobile numbers and SMS opt-in data are never shared with service providers or third parties for marketing purposes.',

  textsNeverLine: `${BRAND_NAME} will never text you asking for your password, payment card number, or other sensitive personal information.`,

  financingNote: `${BRAND_NAME} offers multiple convenient financing options at checkout through third-party financing partners, subject to each partner's approval and terms. ${BRAND_NAME} is not a lender and does not make credit decisions. Financing is always optional; you can pay in full anytime.`,

  disclaimer: `${BRAND_NAME} is an online retail store operated by ${LEGAL_ENTITY}. Multiple convenient financing options are available at checkout through third-party partners, subject to approval; financing is optional. Message frequency varies. Msg & data rates may apply. Consent to receive text messages is not a condition of purchase.`,

  copyright: `\u00A9 ${new Date().getFullYear()} ${LEGAL_ENTITY}. ${BRAND_NAME} is operated by ${LEGAL_ENTITY}.`,

  // SMS keyword responses (shown word for word on the SMS Policy page)
  keywordResponses: {
    start: 'Papa Yes Shop: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel',
    help: 'Papa Yes Shop: support@lovepapayes-shop.com for help. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel.',
    stop: 'Papa Yes Shop: You have successfully been unsubscribed & will not receive any more messages from this number. Reply START to resubscribe',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/product', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/product', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/login', label: 'Login' },
  { href: '/signup', label: 'Create Account' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/sms-policy', label: 'SMS Policy' },
];
