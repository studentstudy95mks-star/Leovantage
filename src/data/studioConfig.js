/**
 * Central Studio Contact & Prototype Defaults
 * Update the PROTOTYPE-marked values here when final production details are provided.
 */
export const STUDIO_CONTACT = {
  brandName: 'LeoVantage Web Studio',
  siteUrl: 'https://www.leovantagewebstudio.com',
  email: 'info@leovantagewebstudio.com',
  location: 'Durg, Chhattisgarh, India',
  primaryPhoneDisplay: '+91 95849 40595',
  primaryPhoneE164: '+919584940595',
  primaryWhatsAppDigits: '919584940595',
  primaryContactLabel: 'Gulesh Patel',
  secondaryPhoneDisplay: '+91 62659 46072',
  secondaryPhoneE164: '+916265946072',
  secondaryWhatsAppDigits: '916265946072',
  secondaryContactLabel: 'Nitin Sinha',
  whatsappOnly: true,
  showSecondaryWhatsAppOption: true
};

export function buildWhatsAppUrl(message, digits = STUDIO_CONTACT.primaryWhatsAppDigits) {
  const defaultMsg =
    'Hello LeoVantage Web Studio! I visited your website and would like to discuss a project.';
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export function buildProjectWhatsAppUrl(project) {
  const msg =
    project?.whatsappPrompt ||
    `Hi LeoVantage Web Studio! I saw the "${project?.title || 'your'}" case study on your website and would like to discuss a similar project.`;
  return buildWhatsAppUrl(msg);
}

export function buildTelUrl(e164 = STUDIO_CONTACT.primaryPhoneE164) {
  return `tel:${e164}`;
}
