export interface FleetVehicle {
  id: string;
  registration: string;
  model: string;
  fleetName: string;
  recordedCapacity: number;
  summary: string;
  imageUrl?: string;
  imageAlt?: string;
  photoLabel: string;
  galleryPhotos: {
    label: string;
    src?: string;
    alt: string;
  }[];
}

export interface RouteStop {
  order: number;
  name: string;
  role: 'Origin Terminal' | 'Intermediate Stop' | 'Border Terminal';
  summary: string;
}

export interface AdminContact {
  id: string;
  designation: string;
  name: string;
  localPhone: string;
  internationalDisplay: string;
  telHref: string;
  whatsappHref: string;
  whatsappNumber: string;
  responsibility: string;
}

export interface BookingOfficer {
  id: string;
  name: string;
  designation: string;
  localPhone: string;
  internationalDisplay: string;
  telHref: string;
  whatsappHref: string;
  whatsappNumber: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const OFFICIAL_APK = {
  appName: 'DONDO TRANSPORTER',
  version: '1.2.0',
  versionCode: 5,
  packageName: 'com.dondotransporter.app',
  minAndroid: 'Android 7.0 (API 24)',
  techStack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Supabase'],
  filename: 'DONDO_TRANSPORTER_v1.2.0_v5.apk',
  sizeLabel: '19.8 MB',
  downloadUrl:
    'https://github.com/silver-cyber-sds/dondo-transporter-downloads/releases/download/v1.2.0/DONDO_TRANSPORTER_v1.2.0_v5.apk',
} as const;

const PUBLIC_BASE = import.meta.env.BASE_URL;
const PUBLIC_SITE_URL = 'https:' + '//dondo-transporters-lira.github.io/dondo-web/';

export const OFFICIAL_LOGO = {
  src: `${PUBLIC_BASE}images/dondo-official-logo.webp`,
  alt: 'Official DONDO TRANSPORTERS Logo',
} as const;

export const OFFICIAL_SHARE_DATA = {
  title: 'DONDO TRANSPORTERS',
  text: 'Travel with DONDO TRANSPORTERS. We travel from Lira to Elegu and vice versa. Explore our services and book your journey today!',
  url: PUBLIC_SITE_URL
} as const;

export const UPLOADED_UA047CJ_FRONT_IMAGE =
  `${PUBLIC_BASE}assets/aistudio/file_0000000029908207ade8d12e6d14c68b_bfcf82ad.webp`;

export const UPLOADED_UA047CJ_REAR_IMAGE =
  `${PUBLIC_BASE}assets/aistudio/file_000000008e88821187e5310c78aa7b76_76550623.webp`;

export const UPLOADED_UA146EF_IMAGE =
  `${PUBLIC_BASE}assets/aistudio/file_0000000084e0821188cb2ed19332f1e2_ba716fbf.webp`;

export const UPLOADED_UBS141D_FRONT_IMAGE =
  `${PUBLIC_BASE}assets/aistudio/file_000000007c1c8211a78ba35ffd016583_c49fac39.webp`;

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'ua-047cj',
    registration: 'UA 047CJ',
    model: 'Toyota HiAce',
    fleetName: 'SHARK',
    recordedCapacity: 14,
    summary:
      'Active Toyota HiAce passenger coach serving the Lira–Elegu corridor with roof luggage rack capability and dedicated passenger cabin.',
    imageUrl: UPLOADED_UA047CJ_FRONT_IMAGE,
    imageAlt:
      'DONDO TRANSPORTERS Toyota HiAce Shark registration UA 047CJ front view with DONDO windshield banner',
    photoLabel: 'Official Front & Rear Photographs',
    galleryPhotos: [
      {
        label: 'FRONT VIEW',
        src: UPLOADED_UA047CJ_FRONT_IMAGE,
        alt: 'DONDO TRANSPORTERS Toyota HiAce Shark registration UA 047CJ front view',
      },
      {
        label: 'REAR VIEW',
        src: UPLOADED_UA047CJ_REAR_IMAGE,
        alt: 'DONDO TRANSPORTERS Toyota HiAce Shark registration UA 047CJ rear view showing Lira Elegu Boarder lettering',
      },
    ],
  },
  {
    id: 'ua-146ef',
    registration: 'UA 146EF',
    model: 'Toyota HiAce',
    fleetName: 'COMMUTER',
    recordedCapacity: 14,
    summary:
      'Flagship Toyota HiAce Commuter featuring official LIRA ELEGU BOARDER livery, rear ladder access, heavy-duty luggage carrier, and high-visibility markings.',
    imageUrl: UPLOADED_UA146EF_IMAGE,
    imageAlt:
      'DONDO TRANSPORTERS Toyota HiAce Commuter registration UA 146EF rear view showing Lira Elegu Boarder livery',
    photoLabel: 'Official Rear Photograph',
    galleryPhotos: [
      {
        label: 'REAR VIEW',
        src: UPLOADED_UA146EF_IMAGE,
        alt: 'DONDO TRANSPORTERS Toyota HiAce Commuter registration UA 146EF rear view',
      },
    ],
  },
  {
    id: 'ubs-141d',
    registration: 'UBS 141D',
    model: 'Toyota HiAce',
    fleetName: 'DRONE',
    recordedCapacity: 14,
    summary:
      'Dependable Toyota HiAce Drone operated across the Lira–Elegu corridor for passenger and intermediate destination travel.',
    imageUrl: UPLOADED_UBS141D_FRONT_IMAGE,
    imageAlt:
      'DONDO TRANSPORTERS Toyota HiAce Drone registration UBS 141D front view with DONDO windshield banner',
    photoLabel: 'Official Front Photograph',
    galleryPhotos: [
      {
        label: 'FRONT VIEW',
        src: UPLOADED_UBS141D_FRONT_IMAGE,
        alt: 'DONDO TRANSPORTERS Toyota HiAce Drone registration UBS 141D front view',
      },
      {
        label: 'REAR VIEW',
        alt: 'DONDO TRANSPORTERS Toyota HiAce Drone registration UBS 141D rear view',
      },
    ],
  },
];

export const ROUTE_STOPS: RouteStop[] = [
  {
    order: 1,
    name: 'Lira',
    role: 'Origin Terminal',
    summary: 'Southern corridor hub and starting point for northbound departures toward Elegu.',
  },
  {
    order: 2,
    name: 'Kamdini',
    role: 'Intermediate Stop',
    summary: 'Key highway junction serving passengers joining or disembarking along the corridor.',
  },
  {
    order: 3,
    name: 'Gulu',
    role: 'Intermediate Stop',
    summary: 'Major Northern Uganda city pickup and drop-off point along the route.',
  },
  {
    order: 4,
    name: 'Pabo',
    role: 'Intermediate Stop',
    summary: 'Intermediate passenger boarding and drop-off point north of Gulu.',
  },
  {
    order: 5,
    name: 'Atiak',
    role: 'Intermediate Stop',
    summary: 'Scheduled corridor stop connecting travelers heading toward Adjumani, Nimule, and Elegu.',
  },
  {
    order: 6,
    name: 'Adjumani',
    role: 'Intermediate Stop',
    summary: 'Corridor service point supporting regional passenger pickup and drop-off requests.',
  },
  {
    order: 7,
    name: 'Nimule',
    role: 'Intermediate Stop',
    summary: 'Final corridor approach stop ahead of the Elegu border terminal.',
  },
  {
    order: 8,
    name: 'Elegu',
    role: 'Border Terminal',
    summary: 'Northern terminus of the corridor for arrivals from Lira and southbound departures.',
  },
];

export const WHATSAPP_ADMIN_INTRO =
  'Hello DONDO TRANSPORTERS Administration. I am interested in your transport services. Please assist me.';

const buildAdminWhatsAppUrl = (whatsappNumber: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(WHATSAPP_ADMIN_INTRO)}`;

export const ADMIN_CONTACTS: AdminContact[] = [
  {
    id: 'director-okello-gabriel',
    designation: 'Director',
    name: 'Okello Gabriel',
    localPhone: '0774093933',
    internationalDisplay: '+256 774 093933',
    telHref: 'tel:+256774093933',
    whatsappHref: buildAdminWhatsAppUrl('256774093933'),
    whatsappNumber: '256774093933',
    responsibility: 'Executive operations, passenger inquiries, and route coordination.',
  },
  {
    id: 'assistant-director-ongom-daniel',
    designation: 'Assistant Director',
    name: 'Ongom Daniel',
    localPhone: '0774717962',
    internationalDisplay: '+256 774 717962',
    telHref: 'tel:+256774717962',
    whatsappHref: buildAdminWhatsAppUrl('256774717962'),
    whatsappNumber: '256774717962',
    responsibility: 'Fleet oversight, booking assistance, and corridor operations.',
  },
  {
    id: 'transport-officer-bagonza-silver',
    designation: 'Transport Officer',
    name: 'Bagonza Silver',
    localPhone: '0772875500',
    internationalDisplay: '+256 772 875500',
    telHref: 'tel:+256772875500',
    whatsappHref: buildAdminWhatsAppUrl('256772875500'),
    whatsappNumber: '256772875500',
    responsibility: 'Daily dispatch coordination, pickup/drop-off support, and passenger assistance.',
  },
];

export const BOOKING_OFFICERS: BookingOfficer[] = [
  {
    id: 'booking-okello-patrick',
    name: 'Okello Patrick',
    designation: 'Akia',
    localPhone: '0777194500',
    internationalDisplay: '+256 777 194500',
    telHref: 'tel:+256777194500',
    whatsappHref: 'https://wa.me/256777194500',
    whatsappNumber: '256777194500',
  },
  {
    id: 'booking-agong-jimmy',
    name: 'Agong Jimmy',
    designation: 'Manager',
    localPhone: '0772531214',
    internationalDisplay: '+256 772 531214',
    telHref: 'tel:+256772531214',
    whatsappHref: 'https://wa.me/256772531214',
    whatsappNumber: '256772531214',
  },
];

export const BUSINESS_EMAIL = 'silverdigitalsolutionslira@gmail.com';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'download-app',
    question: 'How do I download the DONDO TRANSPORTER Android application?',
    answer:
      'Tap any "DOWNLOAD ANDROID APP" button on this website to download the official installation file (DONDO_TRANSPORTER_v1.2.0_v5.apk) directly to your Android device from our verified release server.',
  },
  {
    id: 'install-apk',
    question: 'How do I install the APK outside Google Play?',
    answer:
      'Once DONDO_TRANSPORTER_v1.2.0_v5.apk finishes downloading, open your browser downloads or Android Files app and tap the file. When Android prompts for permission to "Install unknown apps", allow your browser or file manager to proceed, then tap Install. Only install the APK downloaded from this official website.',
  },
  {
    id: 'register',
    question: 'How do I register on the application?',
    answer:
      'Open DONDO TRANSPORTER (Android 7.0 or newer required) while connected to the internet, select the registration option, and create your customer account to access passenger booking and digital receipts.',
  },
  {
    id: 'book-passenger',
    question: 'How do I make a passenger booking?',
    answer:
      'Sign in to the DONDO TRANSPORTER app, specify your pickup and drop-off locations along the Lira–Elegu corridor (or another supported pickup/drop-off location), choose the passenger count, review the fare calculation, and submit your booking.',
  },
  {
    id: 'fares',
    question: 'How are fares calculated?',
    answer:
      'Fares are selected directly inside the DONDO TRANSPORTER Android application based on passenger numbers and trip details. The website does not publish fixed fare tables; always confirm current fares in-app or with DONDO administrators.',
  },
  {
    id: 'view-booking',
    question: 'How do I view my booking information and digital receipt?',
    answer:
      'Inside the DONDO TRANSPORTER app, customers can view their booking details, digital receipt previews, and current booking and payment status whenever connected to the internet.',
  },
  {
    id: 'contact-admins',
    question: 'How can I contact DONDO administrators and booking officers directly?',
    answer:
      'Use the Contact section or WHATSAPP US menu to reach Administration: Okello Gabriel – Director (0774093933), Ongom Daniel – Assistant Director (0774717962), and Bagonza Silver – Transport Officer (0772875500), or reach our Booking Officers: Okello Patrick – Akia (0777194500) and Agong Jimmy – Manager (0772531214). Email: silverdigitalsolutionslira@gmail.com.',
  },
  {
    id: 'internet-required',
    question: 'Why is internet connectivity required to use the Android app?',
    answer:
      'DONDO TRANSPORTER uses online customer authentication and cloud-backed booking operations via Supabase so your bookings, fare selections, payment statuses, and digital receipts stay accurate and up to date.',
  },
];
