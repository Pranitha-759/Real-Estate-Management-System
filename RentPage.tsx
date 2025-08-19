
import { Layout } from "@/components/layout/Layout";
import { PropertySearch } from "@/components/properties/PropertySearch";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { useState, useEffect } from "react";
import { Property, PropertyFilters, PropertyType, ListingType } from "@/types/property";
import { supabase } from "@/integrations/supabase/client";
import { extractValidImageUrls } from "@/utils/imageUtils";
import { Skeleton } from "@/components/ui/skeleton";

// Define the database property type to match what's actually in the Supabase table
interface DatabaseProperty {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  imageurl: string;
  created_at: string;
  updated_at: string;
  description?: string;
}

export default function RentPage() {
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    fetchPropertiesForRent();
  }, []);
  
  const fetchPropertiesForRent = async () => {
    try {
      setIsLoading(true);
      // For database query, we can't directly filter on listingType as that's derived
      // Instead, we'll fetch all properties and filter in JavaScript
      const { data, error } = await supabase
        .from('properties')
        .select('*');
      
      if (error) throw error;
      
      if (data && data.length > 0) {
        // Transform database properties to our Property type
        const transformedProperties: Property[] = data.map((dbProperty: DatabaseProperty) => {
          const locationParts = dbProperty.location.split(',');
          const city = locationParts[0].trim();
          const state = locationParts.length > 1 ? locationParts[1].trim() : "";
          
          const imageUrls = extractValidImageUrls(dbProperty.imageurl);
          const finalImageUrls = imageUrls.length > 0 
            ? imageUrls 
            : ["https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-7c24-622f-bd66-15c0578b449d/raw?se=2025-04-22T10%3A19%3A24Z&sp=r&sv=2024-08-04&sr=b&scid=f812f39c-1cc4-5942-805b-8a1132615df6&skoid=de76bc29-7017-43d4-8d90-7a49512bae0f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-22T08%3A17%3A12Z&ske=2025-04-23T08%3A17%3A12Z&sks=b&skv=2024-08-04&sig=e75d40VG89rVDLr4m8moiuQrvJjt3t4//kCkdH8E1Nk%3D"];
            
          // Determine if it's for sale (default) or rent based on type field
          const listingType: ListingType = dbProperty.type.toLowerCase().includes('rent') ? "Rent" : "Sale";
          
          return {
            id: dbProperty.id,
            title: dbProperty.title,
            description: dbProperty.description || "No description available",
            price: Number(dbProperty.price),
            address: {
              street: "",
              city,
              state,
              zipCode: "",
              country: "United States"
            },
            location: {
              lat: 0,
              lng: 0
            },
            bedrooms: Number(dbProperty.bedrooms),
            bathrooms: Number(dbProperty.bathrooms),
            area: Number(dbProperty.area),
            propertyType: dbProperty.type as PropertyType,
            listingType: listingType,
            features: [],
            images: finalImageUrls,
            isFeatured: false,
            isVerified: true,
            createdAt: dbProperty.created_at,
            updatedAt: dbProperty.updated_at,
            ownerId: "",
            status: "Available"
          };
        });
        
        // Filter for properties for rent only
        const propertiesForRent = transformedProperties.filter(
          property => property.listingType === "Rent"
        );
        
        setFilteredProperties(propertiesForRent);
      } else {
        setFilteredProperties([]);
      }
    } catch (error) {
      console.error("Error fetching properties:", error);
      setFilteredProperties([]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSearch = async (filters: PropertyFilters) => {
    try {
      setIsLoading(true);
      
      // Start with a base query
      let query = supabase.from('properties').select('*');
      
      // Apply text search if provided
      if (filters.query) {
        const searchTerm = `%${filters.query.toLowerCase()}%`;
        query = query.or(
          `title.ilike.${searchTerm},location.ilike.${searchTerm}`
        );
      }
      
      // Apply property type filter if provided
      if (filters.propertyType) {
        query = query.eq('type', filters.propertyType);
      }
      
      // Apply price range filters if provided
      if (filters.priceMin !== undefined) {
        query = query.gte('price', filters.priceMin);
      }
      
      if (filters.priceMax !== undefined) {
        query = query.lte('price', filters.priceMax);
      }
      
      // Apply bedroom and bathroom filters if provided
      if (filters.bedroomsMin !== undefined) {
        query = query.gte('bedrooms', filters.bedroomsMin);
      }
      
      if (filters.bathroomsMin !== undefined) {
        query = query.gte('bathrooms', filters.bathroomsMin);
      }
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      if (data && data.length > 0) {
        // Transform and filter for properties for rent
        const transformedProperties: Property[] = data.map((dbProperty: DatabaseProperty) => {
          const locationParts = dbProperty.location.split(',');
          const city = locationParts[0].trim();
          const state = locationParts.length > 1 ? locationParts[1].trim() : "";
          
          const imageUrls = extractValidImageUrls(dbProperty.imageurl);
          const finalImageUrls = imageUrls.length > 0 
            ? imageUrls 
            : ["https://images.unsplash.com/photo-1488590528505-98d2b5aba04b"];
            
          // Determine if for sale or rent
          const listingType: ListingType = dbProperty.type.toLowerCase().includes('rent') ? "Rent" : "Sale";
          
          return {
            id: dbProperty.id,
            title: dbProperty.title,
            description: dbProperty.description || "No description available",
            price: Number(dbProperty.price),
            address: {
              street: "",
              city,
              state,
              zipCode: "",
              country: "United States"
            },
            location: {
              lat: 0,
              lng: 0
            },
            bedrooms: Number(dbProperty.bedrooms),
            bathrooms: Number(dbProperty.bathrooms),
            area: Number(dbProperty.area),
            propertyType: dbProperty.type as PropertyType,
            listingType: listingType,
            features: [],
            images: finalImageUrls,
            isFeatured: false,
            isVerified: true,
            createdAt: dbProperty.created_at,
            updatedAt: dbProperty.updated_at,
            ownerId: "",
            status: "Available"
          };
        });
        
        // Filter for properties for rent only
        const propertiesForRent = transformedProperties.filter(
          property => property.listingType === "Rent"
        );
        
        setFilteredProperties(propertiesForRent);
      } else {
        setFilteredProperties([]);
      }
    } catch (error) {
      console.error("Error searching properties:", error);
      setFilteredProperties([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6">Properties for Rent</h1>
          <PropertySearch onSearch={handleSearch} />
          
          <div className="mt-10">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className="rounded-lg overflow-hidden">
                    <Skeleton className="h-[200px] w-full" />
                    <div className="p-4 space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProperties.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                <h3 className="text-xl font-semibold mb-2">No properties found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search filters to find more properties.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
