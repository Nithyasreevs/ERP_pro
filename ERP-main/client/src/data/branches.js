import { ACTIVE_BRAND } from '../config/brand';

/**
 * Verified Campus Directory.
 * Only branches with `enabled: true` render on the public Home page.
 * Unconfirmed additional branch slots stay disabled until verified by the client.
 */
export const BRANCHES = [
  {
    id: 'kovilpatti',
    code: 'MAIN',
    name: ACTIVE_BRAND.name,
    address: ACTIVE_BRAND.address,
    phone: ACTIVE_BRAND.phone,
    hours: ACTIVE_BRAND.openingHours, // Editable optional hours; leave blank unless confirmed
    directionsUrl: ACTIVE_BRAND.maps.directionsUrl,
    shareUrl: ACTIVE_BRAND.maps.shareUrl,
    enabled: true,
  },
  // Client to confirm: enable and fill address/phone/coordinates once additional campus listings are verified
  {
    id: 'branch-2',
    code: 'B2',
    name: 'Additional Campus 2',
    address: '',
    phone: '',
    hours: '',
    directionsUrl: '',
    shareUrl: '',
    enabled: false, // client to confirm
  },
  {
    id: 'branch-3',
    code: 'B3',
    name: 'Additional Campus 3',
    address: '',
    phone: '',
    hours: '',
    directionsUrl: '',
    shareUrl: '',
    enabled: false, // client to confirm
  },
  {
    id: 'branch-4',
    code: 'B4',
    name: 'Additional Campus 4',
    address: '',
    phone: '',
    hours: '',
    directionsUrl: '',
    shareUrl: '',
    enabled: false, // client to confirm
  },
];

export const ENABLED_BRANCHES = BRANCHES.filter((b) => b.enabled);
