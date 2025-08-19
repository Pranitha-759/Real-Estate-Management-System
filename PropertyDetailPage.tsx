
import React, { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Property, PropertyType, ListingType } from "@/types/property";
import { Skeleton } from "@/components/ui/skeleton";
import { extractValidImageUrls } from "@/utils/imageUtils";
import { PropertyImages } from "@/components/properties/PropertyImages";
import { PropertyDetails } from "@/components/properties/PropertyDetails";
import { PropertyAnalytics } from "@/components/properties/PropertyAnalytics";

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

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchPropertyDetails(id);
    }
  }, [id]);

  const fetchPropertyDetails = async (propertyId: string) => {
    try {
      setIsLoading(true);
      console.log("Fetching property with ID:", propertyId);
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', propertyId)
        .single();

      if (error) {
        console.error("Error fetching property:", error);
        throw error;
      }

      if (data) {
        const dbProperty = data as DatabaseProperty;
        console.log("Property data from database:", dbProperty);
        
        const locationParts = dbProperty.location.split(',');
        const city = locationParts[0].trim();
        const state = locationParts.length > 1 ? locationParts[1].trim() : "";
        
        const imageUrls = extractValidImageUrls(dbProperty.imageurl);
        const finalImageUrls = imageUrls.length > 0 
          ? imageUrls 
          : ["https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-7c24-622f-bd66-15c0578b449d/raw?se=2025-04-22T10%3A19%3A24Z&sp=r&sv=2024-08-04&sr=b&scid=f812f39c-1cc4-5942-805b-8a1132615df6&skoid=de76bc29-7017-43d4-8d90-7a49512bae0f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-22T08%3A17%3A12Z&ske=2025-04-23T08%3A17%3A12Z&sks=b&skv=2024-08-04&sig=e75d40VG89rVDLr4m8moiuQrvJjt3t4//kCkdH8E1Nk%3D"];

        // Determine listing type based on property's type or defaulting to "Sale"
        // Most properties are for sale by default unless specifically marked for rent
        const listingType: ListingType = 
          dbProperty.type.toLowerCase().includes('rent') ? "Rent" : "Sale";
        
        const transformedProperty: Property = {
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
        
        setProperty(transformedProperty);
      } else {
        console.log("Property not found");
        navigate("/not-found");
      }
    } catch (error) {
      console.error("Error fetching property details:", error);
      navigate("/not-found");
    } finally {
      setIsLoading(false);
    }
  };
  
  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Skeleton className="h-[400px] w-full rounded-lg" />
            <div className="space-y-4">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-32 w-full" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!property) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Property Not Found</h1>
          <p className="mb-6">The property you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate("/properties")}>View All Properties</Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <PropertyImages images={property.images} title={property.title} />
          <PropertyDetails property={property} />
        </div>
        <PropertyAnalytics property={property} />
      </div>
    </Layout>
  );
}
