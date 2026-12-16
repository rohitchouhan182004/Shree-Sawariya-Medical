import storefrontPhoto from '../../photo.jpeg';
import ownerPortrait from '../../portrait.jpeg';

export interface MedicineCategory {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  note: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  tag: string;
}

export const STORE_INFO = {
  name: 'Shree Sawariya Medical Store',
  shortNameTop: 'SHREE SAWARIYA',
  shortNameBottom: 'MEDICAL STORE',
  owner: 'Jugal Kishore Bodiya',
  addressLine1: 'New Kaka Complex,',
  addressLine2: 'Near Kiran Beauty Parlour,',
  addressLine3: 'Pithampur, Madhya Pradesh, India.',
  fullAddress:
    'New Kaka Complex, Near Kiran Beauty Parlour, Pithampur, Madhya Pradesh, India.',
  city: 'Pithampur, MP',
  phoneDisplay: '+91 8982541432',
  phoneHref: 'tel:+918982541432',
  whatsappNumber: '918982541432',
  mapsHref: 'https://maps.app.goo.gl/R5QmVUwJCnBorNQS7?g_st=aw',
  instagramHref:
    'https://www.instagram.com/jugalkishorebodiyaoffical?cnvx=dHZzdmpyMTYxcWNi',
  storefrontImage: storefrontPhoto,
  ownerPortraitImage: ownerPortrait,
} as const;

export const DEVELOPER_INFO = {
  name: 'Rohit Chouhan',
  tagline: "Need a website for your business? Let's build something great.",
  whatsappDisplay: '+91 9617997254',
  whatsappHref: 'https://wa.me/919617997254',
  email: 'Rohitchouhan182004@gmail.com',
  emailHref: 'mailto:Rohitchouhan182004@gmail.com',
} as const;

export const MEDICINE_CATEGORIES: MedicineCategory[] = [
  {
    id: 'allopathic',
    index: '01',
    name: 'Allopathic',
    subtitle: 'Modern Clinical Medicines',
    description:
      'Everyday prescriptions, acute care formulations, and essential over-the-counter medicines.',
    note: 'Pharmacist verification required for prescription items',
  },
  {
    id: 'ayurvedic',
    index: '02',
    name: 'Ayurvedic',
    subtitle: 'Traditional Formulations',
    description:
      'Time-tested herbal preparations, classical churna, syrups, and daily wellness remedies.',
    note: 'Availability & pricing confirmed by store',
  },
  {
    id: 'homeopathic',
    index: '03',
    name: 'Homeopathic',
    subtitle: 'Gentle Dilutions & Remedies',
    description:
      'Homeopathic drops, dilutions, and mother tinctures sourced from trusted manufacturers.',
    note: 'Available in-store or ordered on request',
  },
  {
    id: 'bp-diabetes',
    index: '04',
    name: 'BP & Diabetes',
    subtitle: 'Chronic Care Essentials',
    description:
      'Regular blood pressure and blood sugar management medicines for ongoing monthly refills.',
    note: 'Pharmacist verification required for prescription refills',
  },
  {
    id: 'thyroid-care',
    index: '05',
    name: 'Thyroid Care',
    subtitle: 'Endocrine Support',
    description:
      'Daily thyroid management formulations and prescribed dosage strengths.',
    note: 'Confirm dosage strength with store before collection',
  },
  {
    id: 'skin-hair-care',
    index: '06',
    name: 'Skin & Hair Care',
    subtitle: 'Dermatology & Care Products',
    description:
      'Topical formulations, medicated cleansers, scalp care, and skin & hair treatment products.',
    note: 'In-store guidance & product availability',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Allopathic Medicines',
    description:
      'Prescription and general medicines dispensed after proper verification.',
    tag: 'PRESCRIPTION & OTC',
  },
  {
    index: '02',
    title: 'Ayurvedic Medicines',
    description:
      'Classical and proprietary Ayurvedic formulations for daily health.',
    tag: 'HERBAL',
  },
  {
    index: '03',
    title: 'Homeopathic Medicines',
    description:
      'Homeopathic remedies and dilutions available at affordable pricing.',
    tag: 'HOMEOPATHY',
  },
  {
    index: '04',
    title: 'BP & Diabetes Medicines',
    description:
      'Reliable monthly refills for blood pressure and blood sugar management.',
    tag: 'CHRONIC CARE',
  },
  {
    index: '05',
    title: 'Thyroid Medicines',
    description:
      'Consistent availability of prescribed thyroid care medications.',
    tag: 'DAILY CARE',
  },
  {
    index: '06',
    title: 'Skin & Hair Care',
    description:
      'Skin and hair care products along with skin and hair treatment services.',
    tag: 'CARE & SERVICES',
  },
  {
    index: '07',
    title: 'Medicine Ordering on Request',
    description:
      'Looking for something specific? We can help you enquire about medicines that are not currently available in-store.',
    tag: 'SPECIAL ORDER',
  },
];
