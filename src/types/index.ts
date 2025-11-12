export interface Project {
  id: string;
  name: string;
  location: string;
  configuration: string;
  tagline: string;
  description: string;
  features: string[];
  imageGradient: string;
}

export interface FilterOptions {
  location: string;
  bhkType: string;
}
