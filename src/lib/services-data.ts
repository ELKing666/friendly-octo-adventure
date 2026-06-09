import { Briefcase, Calendar, Camera, GraduationCap, MapPin, Users, Wifi, Coffee, Printer, Lock, Car, type LucideIcon } from "lucide-react";

export type PriceRow = { label: string; price: string };

export type SpaceVariant = {
  name: string;
  bestFor?: string;
  description: string;
  capacity?: string;
  features?: string[];
  prices: PriceRow[];
};

export type ServiceItem = {
  slug: "coworking" | "meeting" | "shooting" | "incubation" | "domiciliation" | "events";
  icon: LucideIcon;
  titleKey: string;
  descKey: string;
  sectionTitle: string;
  sectionIntro?: string;
  tagline: string;
  tags: string[];
  variants: SpaceVariant[];
  ctaLabel?: string;
  ctaTo?: string;
  standalone?: boolean;
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "coworking",
    icon: Users,
    titleKey: "services.coworking.title",
    descKey: "services.coworking.desc",
    sectionTitle: "Our Spaces",
    sectionIntro: "Focused, flexible work in a community setting — pick the setup that fits your day.",
    tagline: "Open-plan • Private rooms • Premium suite",
    tags: ["Fiber Wi-Fi", "Ergonomic seating", "Natural light"],
    variants: [
      {
        name: "Shared Workspace",
        bestFor: "Focused, flexible work in a community setting",
        description:
          "A calm open-plan area flooded with natural light and ergonomic seating. Ideal for those who thrive in a professional, social atmosphere.",
        prices: [
          { label: "Hourly", price: "200 DA" },
          { label: "Daily", price: "900 DA" },
          { label: "Monthly", price: "11 900 DA" },
        ],
      },
      {
        name: "Private Room",
        bestFor: "Deep focus and small consultations (up to 2 people)",
        description:
          "Your own all-in-one executive suite. Standing desk, storage, air conditioning, and a comfortable sofa for breaks.",
        prices: [
          { label: "Half Day", price: "1 500 DA" },
          { label: "Full Day", price: "2 500 DA" },
        ],
      },
      {
        name: "Premium Private Suite",
        bestFor: "Content creators and small teams (up to 6 people)",
        description:
          "An elevated, high-end private environment with extra services. Perfect for high-stakes meetings or collaborative team sprints.",
        prices: [{ label: "Hourly", price: "3 000 DA" }],
      },
    ],
  },
  {
    slug: "meeting",
    icon: Calendar,
    titleKey: "services.meeting.title",
    descKey: "services.meeting.desc",
    sectionTitle: "Meetings & Training Rooms",
    sectionIntro: "Three rooms scaling from intimate meetings to large seminars.",
    tagline: "10 to 50 people • HD screens • Pro layout",
    tags: ["HD screen", "High-speed Wi-Fi", "Flexible layout"],
    variants: [
      {
        name: "Small Meeting Room",
        capacity: "Up to 10 people",
        description:
          "High-definition screen, high-speed Wi-Fi, and a professional layout for presentations.",
        features: ["HD screen", "High-speed Wi-Fi", "Presentation layout"],
        prices: [
          { label: "Hour", price: "1 200 DA" },
          { label: "Day", price: "6 500 DA" },
        ],
      },
      {
        name: "Medium Training Room",
        capacity: "Up to 25 people",
        description:
          "A versatile space with a flexible layout designed for workshops, seminars, and group training.",
        features: ["Flexible layout", "Workshops", "Seminars"],
        prices: [
          { label: "Half Day", price: "5 000 DA" },
          { label: "Day", price: "8 000 DA" },
        ],
      },
      {
        name: "Large Conference Room",
        capacity: "Up to 50 people",
        description:
          "Our largest venue for seminars and large-scale gatherings. Fully customizable to your event needs.",
        features: ["Fully customizable", "Seminars", "Large gatherings"],
        prices: [
          { label: "Half Day", price: "8 000 DA" },
          { label: "Day", price: "12 000 DA" },
        ],
      },
    ],
  },
  {
    slug: "shooting",
    icon: Camera,
    titleKey: "services.shooting.title",
    descKey: "services.shooting.desc",
    sectionTitle: "Photo & Video Shooting Space",
    sectionIntro: "A professional, well-lit studio designed for high-quality content creation. We provide curated decor and essential shooting materials.",
    tagline: "Studio • Pro lighting • Curated decor",
    tags: ["Pro lighting", "Curated decor", "Equipment available"],
    variants: [
      {
        name: "Basic",
        description: "Space only — bring your own gear.",
        prices: [{ label: "Hour", price: "2 000 DA" }],
      },
      {
        name: "Full Setup",
        description: "Includes professional equipment, ready to shoot.",
        prices: [{ label: "Hour", price: "5 000 DA" }],
      },
    ],
  },
  {
    slug: "events",
    icon: Briefcase,
    titleKey: "services.events.title",
    descKey: "services.events.desc",
    sectionTitle: "Event Organization & Hosting",
    sectionIntro: "More than just a room — end-to-end support to plan, organize, and execute your workshops or corporate events smoothly.",
    tagline: "Modular space • Turnkey organization",
    tags: ["Turnkey", "Custom quote"],
    ctaLabel: "Get a Custom Quote",
    ctaTo: "/contact",
    variants: [],
  },
  {
    slug: "incubation",
    icon: GraduationCap,
    titleKey: "services.incubation.title",
    descKey: "services.incubation.desc",
    sectionTitle: "Incubation & Training",
    tagline: "Programs • Training • Equipped room",
    tags: ["Projector", "Whiteboards"],
    standalone: true,
    variants: [
      {
        name: "Tarif semaine",
        description: "Salle équipée pour ateliers et formations en semaine.",
        prices: [
          { label: "Demi-journée", price: "12 000 DA" },
          { label: "Journée", price: "18 000 DA" },
        ],
      },
      {
        name: "Tarif week-end",
        description: "Disponibilité week-end pour vos sessions.",
        prices: [
          { label: "Demi-journée", price: "15 000 DA" },
          { label: "Journée", price: "21 000 DA" },
        ],
      },
    ],
  },
  {
    slug: "domiciliation",
    icon: MapPin,
    titleKey: "services.domiciliation.title",
    descKey: "services.domiciliation.desc",
    sectionTitle: "Business Address",
    tagline: "Professional address • Support",
    tags: ["Pro address", "Notary"],
    standalone: true,
    variants: [
      {
        name: "Nos formules",
        description: "Adresse professionnelle et accompagnement.",
        prices: [
          { label: "Contrat 6 mois", price: "14 900 DA HT" },
          { label: "Contrat 12 mois", price: "11 900 DA HT" },
          { label: "Frais de notaire", price: "10 000 DA" },
        ],
      },
    ],
  },
];

export type Amenity = { icon: LucideIcon; title: string; desc: string };

export const AMENITIES: Amenity[] = [
  { icon: Wifi, title: "High-Speed Internet", desc: "Reliable fiber-optic connection." },
  { icon: Coffee, title: "Lounge & Kitchenette", desc: "Grab a coffee or network in our relaxation zones." },
  { icon: Printer, title: "Printing & Tools", desc: "On-site printing and professional presentation equipment." },
  { icon: Lock, title: "Secure Storage", desc: "Dedicated lockers for your belongings." },
  { icon: Car, title: "On-site Parking", desc: "Hassle-free arrival for you and your guests." },
];
