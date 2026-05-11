import { Property, Neighborhood, Agent } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Alipore Regency',
    price: 18500000,
    address: 'Burdwan Road, Alipore, Kolkata',
    beds: 4,
    baths: 4,
    sqft: 3200,
    image: 'https://i.pinimg.com/1200x/d0/61/8f/d0618f8925b6c9686735c187d12f24c1.jpg',
    type: 'Luxury',
    neighborhood: 'Alipore'
  },
  {
    id: '2',
    title: 'New Town Smart Villa',
    price: 9500000,
    address: 'Action Area II, New Town, Kolkata',
    beds: 3,
    baths: 3,
    sqft: 2400,
    image: 'https://i.pinimg.com/1200x/68/6e/8f/686e8fae9522d3951153dffebc305df3.jpg',
    type: 'Suburban',
    neighborhood: 'New Town'
  },
  {
    id: '3',
    title: 'Durgapur Highland Estate',
    price: 4500000,
    address: 'City Centre, Durgapur, West Bengal',
    beds: 4,
    baths: 3,
    sqft: 2800,
    image: 'https://i.pinimg.com/1200x/ad/9a/ba/ad9abaa5afc240278fcf09f6459fbbe6.jpg',
    type: 'Luxury',
    neighborhood: 'Durgapur'
  },
  {
    id: '4',
    title: 'Salt Lake Sector V Studio',
    price: 12000000,
    address: 'Sector V, Salt Lake, Kolkata',
    beds: 2,
    baths: 2,
    sqft: 1800,
    image: 'https://i.pinimg.com/1200x/e2/09/b9/e209b90d442a22835cb96b39106391fb.jpg',
    type: 'Commercial',
    neighborhood: 'Salt Lake'
  },
  {
    id: '5',
    title: 'Modern Durgapur Residency',
    price: 6500000,
    address: 'Park Street, Kolkata',
    beds: 3,
    baths: 3,
    sqft: 2100,
    image: 'https://i.pinimg.com/1200x/02/95/da/0295dab0bcfc080faf2e0df375c8ff40.jpg',
    type: 'Luxury',
    neighborhood: 'Park Street'
  },
  {
    id: '6',
    title: 'Riverside Garden Apartment',
    price: 2800000,
    address: 'Benachity, Durgapur',
    beds: 3,
    baths: 2,
    sqft: 1600,
    image: 'https://i.pinimg.com/736x/86/93/24/8693240d0e798639f42f8ad6b23bf60d.jpg',
    type: 'Suburban',
    neighborhood: 'Durgapur'
  },
  {
    id: '7',
    title: 'Aurelian Heritage Villa',
    price: 24500000,
    address: 'Old Ballygunge Road, Kolkata',
    beds: 5,
    baths: 5,
    sqft: 4800,
    image: 'https://i.pinimg.com/1200x/1d/9d/00/1d9d004ef13c8102c2ab1654fe888b89.jpg',
    type: 'Luxury',
    neighborhood: 'Alipore'
  },
  {
    id: '8',
    title: 'The Glass Pavilion',
    price: 13500000,
    address: 'Rajarhat Main Road, New Town',
    beds: 3,
    baths: 3,
    sqft: 2600,
    image: 'https://i.pinimg.com/1200x/24/fb/cc/24fbcce207d6ae500d0f08a052a0f6e0.jpg',
    type: 'Luxury',
    neighborhood: 'New Town'
  },
  {
    id: '9',
    title: 'Steel City Penthouse',
    price: 5500000,
    address: 'Steel Township, Durgapur',
    beds: 3,
    baths: 2,
    sqft: 2200,
    image: 'https://i.pinimg.com/1200x/25/ac/44/25ac449fd96422c756525021b9f2af5c.jpg',
    type: 'Suburban',
    neighborhood: 'Durgapur'
  }
];

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: '1',
    name: 'Alipore, Kolkata',
    description: 'The most prestigious residential neighborhood in Kolkata, home to heritage bungalows and upscale apartment complexes.',
    avgPrice: '₹1.5Cr - ₹20Cr',
    vibe: 'Elite & Serene',
    image: 'https://i.pinimg.com/1200x/1d/9d/00/1d9d004ef13c8102c2ab1654fe888b89.jpg'
  },
  {
    id: '2',
    name: 'New Town, Kolkata',
    description: 'A planned satellite city featuring modern IT hubs, eco-parks, and smart residential townships.',
    avgPrice: '₹40L - ₹5Cr',
    vibe: 'Modern & Global',
    image: 'https://i.pinimg.com/1200x/24/fb/cc/24fbcce207d6ae500d0f08a052a0f6e0.jpg'
  },
  {
    id: '3',
    name: 'City Centre, Durgapur',
    description: 'The commercial and residential heart of Durgapur, offering a organized lifestyle with excellent connectivity.',
    avgPrice: '₹30L - ₹1.5Cr',
    vibe: 'Developing & Organized',
    image: 'https://i.pinimg.com/1200x/25/ac/44/25ac449fd96422c756525021b9f2af5c.jpg'
  }
];

export const AGENTS: Agent[] = [
  {
    id: '1',
    name: 'Anirban Mukherjee',
    role: 'Managing Director',
    bio: 'With over 18 years of experience in the West Bengal real estate landscape, Anirban has pioneered luxury developments in Alipore and New Town.',
    image: 'https://i.pinimg.com/1200x/16/ef/11/16ef11fb825e22310dd90b4a291f6203.jpg'
  },
  {
    id: '2',
    name: 'Priyanka Sen',
    role: 'Investment Portfolio Manager',
    bio: 'Priyanka specializes in high-yield commercial assets and luxury residences across the Kolkata-Durgapur industrial corridor.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  }
];
