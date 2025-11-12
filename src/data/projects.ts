import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'spectra',
    name: 'ASBL Spectra',
    location: 'Gachibowli',
    configuration: '3 BHK',
    tagline: 'The Ultimate Downtown Lifestyle',
    description: 'Experience luxury living in the heart of Hyderabad\'s IT corridor. ASBL Spectra offers modern amenities and world-class design.',
    features: [
      'Premium 3 BHK Apartments',
      'Strategic Gachibowli Location',
      'State-of-the-art Amenities',
      'Smart Home Features',
      'Landscaped Gardens'
    ],
    imageGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 'loft',
    name: 'ASBL Loft',
    location: 'Gachibowli',
    configuration: '3 BHK',
    tagline: 'Ease of Living, Redefined',
    description: 'Contemporary homes designed for modern families. ASBL Loft combines comfort with convenience in prime Gachibowli.',
    features: [
      'Spacious 3 BHK Layouts',
      'Prime IT Corridor Location',
      'Modern Architecture',
      'Premium Finishes',
      'Lifestyle Amenities'
    ],
    imageGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: 'landmark',
    name: 'ASBL Landmark',
    location: 'Kukatpally',
    configuration: '3, 3.5 & 4 BHK',
    tagline: 'The Great Upgrade',
    description: 'Elevate your lifestyle with ASBL Landmark. Premium apartments in Kukatpally offering the perfect blend of luxury and comfort.',
    features: [
      'Multiple Configuration Options',
      'Well-connected Kukatpally',
      'Expansive Living Spaces',
      'Premium Club House',
      'Children\'s Play Area'
    ],
    imageGradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: 'broadway',
    name: 'ASBL Broadway',
    location: 'Financial District',
    configuration: '3 BHK',
    tagline: 'The Pulse of Life',
    description: 'Live where the action is. ASBL Broadway brings you closer to everything that matters in Hyderabad\'s Financial District.',
    features: [
      'Premium 3 BHK Residences',
      'Financial District Prime',
      'Contemporary Design',
      'World-class Amenities',
      'Excellent Connectivity'
    ],
    imageGradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  }
];
