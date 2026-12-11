import oscarLogo from '../../Images/OSCAR ICON.jpg';

/**
 * Single source of truth for Institute Branding, Maps, Video & Rating Data.
 * Google Maps & rating values match the Kovilpatti listing for Oscar Institute of Science and Management
 * (checked 2026-12).
 */
const SHARED_DATA = {
  tamilName: 'ஆஸ்கர் இன்ஸ்டிடியூட் ஆப் சயின்ஸ் அண்ட் மேனேஜ்மென்ட்',
  trustName: 'Oscar Charitable Trust',
  logo: oscarLogo,
  phone: '+91 98422 27185',
  email: 'info@oscarinstitution.in',
  website: 'https://oscarinstitution.in/',
  address:
    'Suba Nagar Main Road, near New Bus Stand, New Town, Kovilpatti, Inam Maniyachi, Tamil Nadu 628502',
  shortAddress: 'Suba Nagar Main Road, near New Bus Stand, Kovilpatti 628502',
  lat: 9.1831148,
  lng: 77.8491247,
  googleRating: {
    value: 4.4,
    count: 62,
    checkedOn: '2026-12',
  },
  video: {
    id: 'soH_rqoVvFw',
    title: 'Oscar Institute of Science and Management - Campus Walkthrough Preview',
    watchUrl: 'https://youtu.be/soH_rqoVvFw',
  },
  maps: {
    shareUrl:
      'https://www.google.com/maps/place/Oscar+Institute+of+Science+and+Management/@9.1831148,77.8491247,17z/data=!3m1!4b1!4m6!3m5!1s0x3b06b23d5be84d11:0xcd3f383c5d2c839a!8m2!3d9.1831148!4d77.8491247!16s%2Fg%2F11c57y8f_6',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=9.1831148,77.8491247',
    // Labelled marker centred on the Kovilpatti pin at zoom 18.
    embedSrc:
      'https://www.google.com/maps?q=9.1831148,77.8491247(Oscar%20Institute%20of%20Science%20and%20Management)&ll=9.1831148,77.8491247&z=18&hl=en&output=embed',
    // Client note: paste the `src` URL from Google Maps -> Share -> Embed a map here.
    // When non-empty, the Branch Locator uses officialEmbedSrc instead of embedSrc,
    // which shows the full Google business card and exact pin inside the frame.
    officialEmbedSrc: '',
  },
  // Note: the internal ERP prototype assumes 4 branches; confirm active campus count with client before enabling more.
  campuses: [
    { id: 'kovilpatti', name: 'Kovilpatti Main Campus', enabled: true },
    { id: 'branch-2', name: 'Additional Branch 2', enabled: false },
    { id: 'branch-3', name: 'Additional Branch 3', enabled: false },
    { id: 'branch-4', name: 'Additional Branch 4', enabled: false },
  ],
  openingHours: '',
};

export const BRAND_OPTIONS = {
  oscar: {
    ...SHARED_DATA,
    key: 'oscar',
    name: 'Oscar Institute of Science and Management',
    shortName: 'Oscar Institute',
    tagline: 'We hope a brightful future',
    subTagline: 'Vocational Training & Skill Development in Catering, Hotel Management & Healthcare',
  },
  arrow: {
    ...SHARED_DATA,
    key: 'arrow',
    name: 'ARROW Institute of Hotel Management & Paramedical',
    shortName: 'ARROW Institute',
    tagline: 'Cultivating Youth Skills for Future Advancement',
    subTagline: 'Multi-Branch Hospitality & Healthcare Vocational Academy',
  },
};

export const ACTIVE_BRAND = BRAND_OPTIONS.oscar;
