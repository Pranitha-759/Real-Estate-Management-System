
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Home, DollarSign, Camera, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function SellPage() {
  return (
    <Layout>
      <div className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sell Your Property With Us</h1>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Get the best value for your property with our expert team and wide network of potential buyers.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-accent">
            List Your Property
          </Button>
        </div>
      </div>
      
      <div className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">How It Works</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          We make selling your property simple, transparent, and hassle-free
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>List Your Property</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Create a listing with details, photos, and your asking price. Our team will review and publish it quickly.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Show Your Property</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We'll arrange viewings with interested buyers and help you present your property in its best light.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Close the Deal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We'll handle the negotiation and paperwork to ensure a smooth, successful sale at the best possible price.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Our Selling Advantage</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Why thousands of sellers choose PropertyVerse
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Maximum Exposure</h3>
                <p className="text-muted-foreground">
                  Your property will be showcased to our extensive network of buyers, investors, and across multiple platforms.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Expert Valuation</h3>
                <p className="text-muted-foreground">
                  Our market experts will help you set the right price to maximize your return while ensuring a timely sale.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Negotiation Support</h3>
                <p className="text-muted-foreground">
                  Our experienced agents will negotiate on your behalf to secure the best possible terms and price.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">End-to-End Service</h3>
                <p className="text-muted-foreground">
                  From listing to closing, we handle all the details so you can focus on your next move.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="py-16 container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Sell Your Property?</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied sellers who've successfully sold their properties with us.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="min-w-[200px]">
            List Your Property
          </Button>
          <Link to="/contact">
            <Button variant="outline" size="lg" className="min-w-[200px]">
              Contact an Agent
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
