export interface BankInfo {
  bankId: string;
  accountNo: string;
  accountName: string;
}

export interface PersonInfo {
  fullName: string;
  shortName: string;
  parentTitle?: string;
  avatarUrl?: string;
  bank?: BankInfo;
}

export interface WeddingEvent {
  id: string;
  title: string;
  dateTime: string;
  lunarDate?: string;
  venueName: string;
  address: string;
  mapUrl?: string;
}

export interface LoveStoryItem {
  year: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface WeddingData {
  couple: {
    groom: PersonInfo;
    bride: PersonInfo;
  };
  events: WeddingEvent[];
  media: {
    coverImage: string;
    gallery: string[];
    musicUrl?: string;
  };
  content: {
    greetingTitle: string;
    invitationMessage: string;
    quote?: string;
    loveStory: LoveStoryItem[];
  };
  settings: {
    showCountdown: boolean;
    showRsvp: boolean;
    showWishes: boolean;
    showGiftQr: boolean;
    primaryColor: string;
    fontFamily: string;
    effectType?: 'auto' | 'hoa-dao' | 'hoa-mai' | 'tuyet-roi' | 'trai-tim' | 'kim-tuyen' | 'la-thu' | 'none';
    albumMode?:
      | 'auto'
      | 'coverflow'
      | 'flipbook'
      | 'marquee'
      | 'accordion'
      | 'heart-mosaic'
      | 'polaroid'
      | 'editorial'
      | 'slideshow';
    limitedScene?: string;
    limitedDisplayMode?: string;
    limitedEffectMode?: string;
  };
}

export interface TemplateItem {
  id: number;
  code: string;
  name: string;
  category: 'interactive' | 'traditional' | 'modern' | 'concept' | string;
  tier: 'free' | 'basic' | 'pro' | string;
  description?: string | null;
  thumbnailUrl?: string | null;
  previewSlug?: string | null;
  defaultConfig?: WeddingData | null;
  isActive: boolean;
  sortOrder: number;
  _count?: { weddings: number };
}

export interface WeddingItem {
  id: number;
  userId: number;
  templateId: number;
  slug: string;
  planType: 'trial' | 'basic' | 'pro' | string;
  status: 'draft' | 'published' | 'expired' | string;
  expiresAt?: string | null;
  weddingData: WeddingData;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  template: {
    id: number;
    code: string;
    name: string;
    category: string;
    tier: string;
    thumbnailUrl?: string | null;
  };
  counts?: {
    guests: number;
    rsvps: number;
  };
}

export interface GuestItem {
  id: number;
  weddingId: number;
  guestName: string;
  guestGroup?: string | null;
  guestCode: string;
  createdAt: string;
}

export interface RsvpItem {
  id: number;
  weddingId?: number;
  guestName: string;
  phone?: string | null;
  attendStatus: 'yes' | 'no' | 'maybe' | string;
  guestCount?: number;
  wishMessage?: string | null;
  createdAt: string;
}

export interface UserInfo {
  id: number;
  email: string;
  fullName?: string | null;
  phone?: string | null;
  role: 'user' | 'studio' | 'admin' | string;
}

export interface OrderItem {
  id: number;
  orderCode: string;
  userId: number;
  weddingId: number;
  planType: 'basic' | 'pro' | string;
  amount: number;
  status: 'pending' | 'paid' | 'cancelled' | string;
  paidAt?: string | null;
  createdAt: string;
  user?: { id: number; email: string; fullName?: string | null; phone?: string | null };
  wedding?: { id: number; slug: string; planType: string; status: string };
}

export interface PublicWeddingResponse {
  wedding: {
    id: number;
    slug: string;
    planType: string;
    status: string;
    expiresAt?: string | null;
    viewCount: number;
    showWatermark: boolean;
    createdAt?: string;
    updatedAt?: string;
    template: {
      id: number;
      code: string;
      name: string;
      category: string;
      tier: string;
    };
    weddingData: WeddingData;
  };
  guest: {
    guestName: string;
    guestGroup?: string | null;
    guestCode: string;
  } | null;
  wishes: RsvpItem[];
}
