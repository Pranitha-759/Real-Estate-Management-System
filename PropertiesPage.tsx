import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { PropertySearch } from "@/components/properties/PropertySearch";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Property, PropertyFilters, PropertyType, ListingType } from "@/types/property";
import { Button } from "@/components/ui/button";
import { Grid2x2, List, ChevronLeft, ChevronRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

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

export default function PropertiesPage() {
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isGridView, setIsGridView] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const propertiesPerPage = 9;
  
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

      setAllProperties(transformedProperties);
      setFilteredProperties(transformedProperties);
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
  
  const handleSearch = (filters: PropertyFilters) => {
    let results = [...allProperties];
    
    if (filters.query) {
      const searchQuery = filters.query.toLowerCase();
      results = results.filter(property => 
        property.title.toLowerCase().includes(searchQuery) ||
        property.description.toLowerCase().includes(searchQuery) ||
        property.address.city.toLowerCase().includes(searchQuery) ||
        property.address.state.toLowerCase().includes(searchQuery)
      );
    }
    
    if (filters.listingType) {
      results = results.filter(property => property.listingType === filters.listingType);
    }
    
    if (filters.propertyType) {
      results = results.filter(property => property.propertyType === filters.propertyType);
    }
    
    if (filters.priceMin) {
      results = results.filter(property => property.price >= filters.priceMin!);
    }
    
    if (filters.priceMax) {
      results = results.filter(property => property.price <= filters.priceMax!);
    }
    
    if (filters.bedroomsMin) {
      results = results.filter(property => property.bedrooms >= filters.bedroomsMin!);
    }
    
    if (filters.bathroomsMin) {
      results = results.filter(property => property.bathrooms >= filters.bathroomsMin!);
    }
    
    setFilteredProperties(results);
    setCurrentPage(1);
  };
  
  const indexOfLastProperty = currentPage * propertiesPerPage;
  const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
  const currentProperties = filteredProperties.slice(indexOfFirstProperty, indexOfLastProperty);
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  
  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const nextPage = () => {
    if (currentPage < totalPages) {
      paginate(currentPage + 1);
    }
  };
  
  const prevPage = () => {
    if (currentPage > 1) {
      paginate(currentPage - 1);
    }
  };

  return (
    <Layout>
      <div className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6">Find Your Perfect Property</h1>
          <PropertySearch onSearch={handleSearch} />
          
          <div className="mt-10">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6">
              <p className="text-muted-foreground mb-4 md:mb-0">
                {isLoading ? (
                  "Loading properties..."
                ) : (
                  filteredProperties.length > 0 ? (
                    <>Showing <span className="font-medium">{indexOfFirstProperty + 1}-{Math.min(indexOfLastProperty, filteredProperties.length)}</span> of <span className="font-medium">{filteredProperties.length}</span> properties</>
                  ) : (
                    "No properties found"
                  )
                )}
              </p>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground mr-2">View:</span>
                <Button
                  variant={isGridView ? "default" : "outline"}
                  size="icon"
                  onClick={() => setIsGridView(true)}
                  aria-label="Grid view"
                >
                  <Grid2x2 className="h-4 w-4" />
                </Button>
                <Button
                  variant={!isGridView ? "default" : "outline"}
                  size="icon"
                  onClick={() => setIsGridView(false)}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                <span className="ml-3">Loading properties...</span>
              </div>
            ) : filteredProperties.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                <h3 className="text-xl font-semibold mb-2">No properties found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search filters to find more properties.
                </p>
                <Button onClick={() => handleSearch({})}>Reset Filters</Button>
              </div>
            ) : (
              <div className={isGridView ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
                {currentProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
            
            {!isLoading && totalPages > 1 && (
              <div className="flex justify-center mt-12">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevPage}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                    <Button
                      key={number}
                      variant={number === currentPage ? "default" : "outline"}
                      size="icon"
                      onClick={() => paginate(number)}
                    >
                      {number}
                    </Button>
                  ))}
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
