export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: 'Luxury' | 'Suburban' | 'Commercial';
  neighborhood: string;
}

export interface Neighborhood {
  id: string;
  name: string;
  description: string;
  avgPrice: string;
  vibe: string;
  image: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}
