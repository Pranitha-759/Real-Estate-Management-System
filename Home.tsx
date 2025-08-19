import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Button } from "@/components/ui/button";
import { Property } from "@/types/property";
import { properties } from "@/data/properties";
import { HomeIcon, BuildingIcon, MapPin, TrendingUp, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  
  useEffect(() => {
    // Get featured properties
    const featured = properties.filter(property => property.isFeatured);
    setFeaturedProperties(featured);
  }, []);

  return (
    <Layout>
      {/* Hero Section - Removed PropertySearch */}
      <section className="relative h-[600px] bg-gradient-to-r from-primary to-primary/80 text-white">
        <div 
          className="absolute inset-0 bg-black/30 z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1582407947304-fd76d93c190e?q=80&w=2148&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "overlay"
          }}
        ></div>
        
        <div className="relative z-20 container mx-auto h-full flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl">
            Discover the perfect property that fits your lifestyle and budget.
          </p>
        </div>
      </section>
      
      {/* Featured Properties */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Properties</h2>
              <p className="text-muted-foreground">Explore our handpicked premium listings</p>
            </div>
            <Link to="/properties">
              <Button variant="outline" className="mt-4 md:mt-0">
                View All Properties
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.slice(0, 3).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Property Types */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Browse By Property Type</h2>
          <p className="text-muted-foreground text-center mb-10">Find the perfect property based on your preferences</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-white rounded-lg p-6 text-center border hover:border-primary hover:shadow-md transition-all">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <HomeIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Houses</h3>
              <p className="text-sm text-muted-foreground mt-1">120 Properties</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center border hover:border-primary hover:shadow-md transition-all">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BuildingIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Apartments</h3>
              <p className="text-sm text-muted-foreground mt-1">85 Properties</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center border hover:border-primary hover:shadow-md transition-all">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BuildingIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Condos</h3>
              <p className="text-sm text-muted-foreground mt-1">36 Properties</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center border hover:border-primary hover:shadow-md transition-all">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <HomeIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Villas</h3>
              <p className="text-sm text-muted-foreground mt-1">24 Properties</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center border hover:border-primary hover:shadow-md transition-all">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Land</h3>
              <p className="text-sm text-muted-foreground mt-1">18 Properties</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center border hover:border-primary hover:shadow-md transition-all">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BuildingIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Commercial</h3>
              <p className="text-sm text-muted-foreground mt-1">14 Properties</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Why Choose PropertyVerse</h2>
          <p className="text-primary-foreground/80 text-center mb-12 max-w-2xl mx-auto">
            We're committed to helping you find the perfect property with confidence and ease
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <div className="bg-accent text-primary rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Market Expertise</h3>
              <p className="text-primary-foreground/80">
                Our agents have in-depth knowledge of local markets, ensuring you get the best value whether buying or selling.
              </p>
            </div>
            
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <div className="bg-accent text-primary rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Verified Listings</h3>
              <p className="text-primary-foreground/80">
                Every property is thoroughly vetted and verified to ensure accuracy and quality for our clients.
              </p>
            </div>
            
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <div className="bg-accent text-primary rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Personalized Service</h3>
              <p className="text-primary-foreground/80">
                We offer tailored support and guidance throughout your property journey, prioritizing your needs every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Dream Home?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Take the first step towards finding the perfect property that meets all your requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/properties">
              <Button size="lg" className="min-w-[160px]">
                Browse Properties
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="min-w-[160px]">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
