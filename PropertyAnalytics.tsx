
import { Property } from "@/types/property";
import { MortgageCalculator } from "@/components/properties/MortgageCalculator";
import { PropertyComparison } from "@/components/properties/PropertyComparison";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface PropertyAnalyticsProps {
  property: Property;
}

export const PropertyAnalytics = ({ property }: PropertyAnalyticsProps) => {
  return (
    <div className="mt-12">
      <Tabs defaultValue="mortgage" className="w-full">
        <TabsList className="grid grid-cols-2 mb-6">
          <TabsTrigger value="mortgage">Mortgage Calculator</TabsTrigger>
          <TabsTrigger value="compare">Compare Properties</TabsTrigger>
        </TabsList>
        
        <TabsContent value="mortgage" className="mt-0">
          <MortgageCalculator />
        </TabsContent>
        
        <TabsContent value="compare" className="mt-0">
          <PropertyComparison currentProperty={property} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

