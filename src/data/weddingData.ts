export interface CouplePortrait {
  id: string;
  src: string;
  alt: string;
  title: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
}

export interface WishEntry {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export const WEDDING_INFO = {
  brideName: 'Farah',
  groomName: 'Ahmed',
  coupleDisplay: 'Farah & Ahmed',
  monogram: 'F & A',
  eventDateISO: '2027-05-14T19:00:00+02:00',
  dateEnglish: 'Friday, May 14, 2027',
  timeEnglish: '7:00 PM',
  venueName: 'The Royal Lotus Ballroom',
  hotelName: 'The Nile Ritz-Carlton, Cairo',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Nile+Ritz-Carlton+Cairo',
  primaryPortrait: '/assets/aistudio/image_2d85ccbd.png',
  secondaryPortrait: '/assets/aistudio/image_892d7ed4.png',
};

export const PORTRAIT_GALLERY: CouplePortrait[] = [
  {
    id: 'oval-keepsake',
    src: '/assets/aistudio/image_2d85ccbd.png',
    alt: 'Illustrated vintage oval portrait of Farah and Ahmed',
    title: 'Farah & Ahmed',
  },
  {
    id: 'storybook-postcard',
    src: '/assets/aistudio/image_892d7ed4.png',
    alt: 'Illustrated scalloped botanical portrait of Farah and Ahmed',
    title: 'May 14, 2027',
  },
];

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  { time: '7:00 PM', title: 'Welcome & Photos' },
  { time: '8:00 PM', title: 'Grand Entrance' },
  { time: '9:30 PM', title: 'Dinner' },
  { time: '11:00 PM', title: 'Cake & Celebration' },
];

// Kept in Arabic as requested
export const INITIAL_WISHES: WishEntry[] = [
  {
    id: 'w-1',
    name: 'د. سلمى محمود',
    message: 'ألف مبروك يا أحلى فرح وأحمد، ربنا يبارك لكما ويجمع بينكما في خير وسعادة دائمة.',
    createdAt: 'منذ يومين',
  },
  {
    id: 'w-2',
    name: 'م. كريم وندى الشريف',
    message: 'متحمسون جداً لمشاركتكما هذه الليلة السعيدة في قاعة اللوتس، بداية حياة مليئة بالود والرحمة.',
    createdAt: 'منذ ٣ أيام',
  },
  {
    id: 'w-3',
    name: 'الحاجة هدى عبد الرحمن',
    message: 'بارك الله لكما وبارك عليكما، أسأل الله أن يرزقكما الطمأنينة والفرح في كل أيامكما القادمة.',
    createdAt: 'منذ ٥ أيام',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@mvite59?_r=1&_t=ZS-9C4M2yWWo9B',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/mmvite4?knvt=NnFobm15YjAxcHBh',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1CmopU8c9v/?mibextid=wwXIfr',
  },
] as const;
