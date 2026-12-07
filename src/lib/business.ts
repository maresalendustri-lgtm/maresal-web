/**
 * Centralized business info for SEO and Google Business Profile connection.
 * Update these values to match your Google Business Profile exactly.
 *
 * Google Business setup:
 * 1. Go to https://business.google.com and add/claim your business
 * 2. Add your website URL (maresalendustri.com)
 * 3. Get verification code: Business Profile → Business info → Website → Verify
 * 4. Add NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to .env.local
 * 5. Copy your Google Maps URL and add NEXT_PUBLIC_GOOGLE_MAPS_URL to .env.local
 * 6. Ensure NAP (Name, Address, Phone) matches exactly on website and Google Business
 */
export const BUSINESS = {
  /** Display name */
  name: "Mareşal",
  /** Full legal company name (matches Google Business) */
  legalName:
    "Mareşal Mühendislik Danışmanlık Yazılım İthalat Ve İhracat Sanayi Ticaret Limited Şirketi",
  /** Website URL */
  url: "https://maresalendustri.com",
  /** Primary email */
  email: "info@maresalendustri.com",
  /** Short tagline shown under the logo */
  tagline: "Endüstri",
  /** Business lines (same as the business card) */
  lines: ["Mühendislik", "Alüminyum", "Geri Dönüşüm", "Yazılım"],
  /** Primary phone (E.164 format for tel: links) */
  phone: "+905075987993",
  /** Display phone */
  phoneDisplay: "+90 507 598 79 93",
  /** Contact person */
  contactPerson: "Kubilay Mirza",
  contactRole: "Genel Koordinatör · Makine Mühendisi",
  /** Address as shown on the site */
  addressDisplay: "İvedik OSB, 2259. Sokak No: 18, Yenimahalle / Ankara",
  /** Full address - must match Google Business exactly */
  address: {
    streetAddress: "İvedik OSB, 2259. Sokak No: 18",
    addressLocality: "Yenimahalle",
    addressRegion: "Ankara",
    postalCode: "",
    addressCountry: "TR",
  },
  /** Google Business Profile / Google Maps URL - add when verified */
  googleMapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "",
  /** Google site verification code (from Search Console / Business) */
  googleVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  /** Social / business profile URLs for sameAs */
  sameAs: [] as string[],
  /** Ana hizmet - navbar'da ayrı gösterilir */
  mainService: {
    slug: "yuksek-teknoloji-aluminyum-m5-serisi",
    label: "Yüksek Teknoloji",
  },
} as const;
