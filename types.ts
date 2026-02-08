import { LucideIcon } from 'lucide-react';

export interface NavLink {
  name: string;
  path: string;
}

export interface ServiceItem {
  name: string;
  price: string;
  description?: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
  icon?: LucideIcon;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}

export interface ContactInfo {
  phone: string;
  displayPhone: string;
  address: string;
  mapEmbedUrl: string;
  email: string;
}