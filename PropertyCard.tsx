
import { Property } from "@/types/property";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, SquareCheck, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

// Define the beach house icon as a custom SVG element
const BeachHouseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 text-muted-foreground mt-1 mr-1 flex-shrink-0"
  >
    <path d="M17 20h5v-2h-5v2z" />
    <path d="M15 10h2v8h-2z" />
    <path d="M3 12h2v8h2v-8h2v8h2v-8h2v8h2v-8h2v8h2v-8h2v8h2v-8h2v8h2V4L12 2 3 12z" />
  </svg>
);

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  useEffect(() => {
    const checkIfFavorite = async () => {
      const { data: session } = await supabase.auth.getSession();
      
      if (!session?.session?.user?.id) return;
      
      const { data } = await supabase
        .from('favorites')
        .select('id')
        .eq('property_id', property.id)
        .eq('user_id', session.session.user.id)
        .single();
      
      setIsFavorite(!!data);
    };
    
    checkIfFavorite();
  }, [property.id]);
  
  const handleFavoriteClick = async () => {
    const { data: session } = await supabase.auth.getSession();
    
    if (!session?.session?.user?.id) {
      toast({
        title: "Please login",
        description: "You need to be logged in to save favorites",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      if (isFavorite) {
        await supabase
          .from('favorites')
          .delete()
          .eq('property_id', property.id)
          .eq('user_id', session.session.user.id);
          
        setIsFavorite(false);
        toast({
          title: "Removed from favorites",
          description: "Property has been removed from your favorites",
        });
      } else {
        await supabase
          .from('favorites')
          .insert({
            property_id: property.id,
            user_id: session.session.user.id,
          });
          
        setIsFavorite(true);
        toast({
          title: "Added to favorites",
          description: "Property has been added to your favorites",
        });
      }
    } catch (error) {
      console.error('Error updating favorites:', error);
      toast({
        title: "Error",
        description: "There was an error updating your favorites",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number, listingType: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price) + (listingType === 'Rent' ? '/month' : '');
  };

  return (
    <Card className="overflow-hidden h-full transition-all hover:shadow-lg">
      <div className="aspect-video relative overflow-hidden group">
        {property.images && property.images.length > 0 ? (
          <img 
            src={property.images[0]} 
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">No image</span>
          </div>
        )}
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start">
          <Badge variant={property.listingType === 'Sale' ? 'default' : 'secondary'} className="text-xs font-semibold">
            {property.listingType === 'Sale' ? 'For Sale' : 'For Rent'}
          </Badge>
          <Button 
            variant="outline" 
            size="icon" 
            className="bg-white/90 hover:bg-white rounded-full h-8 w-8"
            onClick={handleFavoriteClick}
            disabled={isLoading}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
        </div>
        {property.isFeatured && (
          <Badge className="absolute bottom-4 left-4 bg-accent text-accent-foreground">Featured</Badge>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="flex items-start mb-1">
          <BeachHouseIcon />
          <p className="text-sm text-muted-foreground line-clamp-1">
            {property.address.city}, {property.address.state}
          </p>
        </div>
        
        <h3 className="font-bold text-lg mt-2 mb-2 line-clamp-1">{property.title}</h3>
        
        <p className="text-xl font-semibold text-primary mb-3">
          {formatPrice(property.price, property.listingType)}
        </p>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {property.description}
        </p>
        
        <div className="flex justify-between items-center text-sm mt-4 pt-4 border-t">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1" />
            <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1" />
            <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
          </div>
          <div className="flex items-center">
            <SquareCheck className="h-4 w-4 mr-1" />
            <span>{property.area.toLocaleString()} sq ft</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex justify-end">
        <Link to={`/properties/${property.id}`}>
          <Button variant="outline" className="text-sm flex items-center gap-1">
            View Details <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
