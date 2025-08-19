import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Property, PropertyType, ListingType } from "@/types/property";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

interface PropertyComparisonProps {
  currentProperty?: Property;
}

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

export function PropertyComparison({ currentProperty }: PropertyComparisonProps) {
  const [property1, setProperty1] = useState<Property | null>(currentProperty || null);
  const [property2, setProperty2] = useState<Property | null>(null);
  const [dbProperties, setDbProperties] = useState<Property[]>([]);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('properties')
        .select('*');

      if (error) throw error;

      // Transform database properties to match the Property type
      const transformedProperties = (data || []).map((item: DatabaseProperty) => {
        // Extract city and state from location
        const locationParts = item.location.split(',');
        const city = locationParts[0].trim();
        const state = locationParts.length > 1 ? locationParts[1].trim() : '';
        
        return {
          id: item.id,
          title: item.title,
          description: item.description || "",
          price: Number(item.price),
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
          bedrooms: Number(item.bedrooms),
          bathrooms: Number(item.bathrooms),
          area: Number(item.area),
          propertyType: item.type as PropertyType,
          listingType: "Sale" as ListingType,
          features: [],
          images: [item.imageurl],
          isFeatured: false,
          isVerified: true,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
          ownerId: "",
          status: "Available"
        } as Property;
      });

      setDbProperties(transformedProperties);
    } catch (error: any) {
      console.error("Error fetching properties:", error);
      toast({
        title: "Error",
        description: "Failed to load properties. " + error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePropertySelect = (property: Property, isFirst: boolean) => {
    if (isFirst) {
      setProperty1(property);
    } else {
      setProperty2(property);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Compare Properties</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center p-6">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
            <span className="ml-2">Loading properties...</span>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Select First Property</label>
                <Select 
                  onValueChange={(value) => {
                    const selected = dbProperties.find(p => p.id === value);
                    if (selected) handlePropertySelect(selected, true);
                  }}
                  defaultValue={currentProperty?.id}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose Property" />
                  </SelectTrigger>
                  <SelectContent>
                    {dbProperties.map((prop) => (
                      <SelectItem key={prop.id} value={prop.id}>
                        {prop.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block mb-2">Select Second Property</label>
                <Select 
                  onValueChange={(value) => {
                    const selected = dbProperties.find(p => p.id === value);
                    if (selected) handlePropertySelect(selected, false);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose Property" />
                  </SelectTrigger>
                  <SelectContent>
                    {dbProperties.map((prop) => (
                      <SelectItem key={prop.id} value={prop.id}>
                        {prop.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {property1 && property2 && (
              <div className="mt-4 grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">{property1.title}</h3>
                  <img 
                    src={property1.images[0]} 
                    alt={property1.title} 
                    className="w-full h-48 object-cover rounded-lg mb-2" 
                  />
                  <div className="space-y-2">
                    <p>Price: ${property1.price.toLocaleString()}</p>
                    <p>Bedrooms: {property1.bedrooms}</p>
                    <p>Bathrooms: {property1.bathrooms}</p>
                    <p>Location: {property1.address.city}, {property1.address.state}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{property2.title}</h3>
                  <img 
                    src={property2.images[0]} 
                    alt={property2.title} 
                    className="w-full h-48 object-cover rounded-lg mb-2" 
                  />
                  <div className="space-y-2">
                    <p>Price: ${property2.price.toLocaleString()}</p>
                    <p>Bedrooms: {property2.bedrooms}</p>
                    <p>Bathrooms: {property2.bathrooms}</p>
                    <p>Location: {property2.address.city}, {property2.address.state}</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
