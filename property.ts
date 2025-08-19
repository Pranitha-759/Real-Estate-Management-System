
export type PropertyType = 
  | "House" 
  | "Apartment" 
  | "Condo" 
  | "Townhouse" 
  | "Villa" 
  | "Land" 
  | "Commercial";

export type ListingType = "Sale" | "Rent";

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  location: {
    lat: number;
    lng: number;
  };
  bedrooms: number;
  bathrooms: number;
  area: number; // in sq. ft
  propertyType: PropertyType;
  listingType: ListingType;
  features: string[];
  images: string[];
  isFeatured: boolean;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  ownerId: string;
  yearBuilt?: number;
  parkingSpots?: number;
  status: 'Available' | 'Pending' | 'Sold' | 'Rented';
}

export interface PropertyFilters {
  query?: string;
  propertyType?: PropertyType;
  listingType?: ListingType;
  priceMin?: number;
  priceMax?: number;
  bedroomsMin?: number;
  bathroomsMin?: number;
  areaMin?: number;
  city?: string;
  state?: string;
  features?: string[];
}
