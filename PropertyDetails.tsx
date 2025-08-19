
import { useState } from "react";
import { Property } from "@/types/property";
import { Button } from "@/components/ui/button";
import { PropertyBookingDialog } from "./PropertyBookingDialog";

interface PropertyDetailsProps {
  property: Property;
}

export const PropertyDetails = ({ property }: PropertyDetailsProps) => {
  const [bookingOpen, setBookingOpen] = useState(false);

  // For demo, show button for Buy if Sale, Rent if Rent (default Sale)
  const bookingType =
    property.listingType === "Rent" ? "Rent" : "Buy";

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
      <p className="text-muted-foreground mb-4">
        {property.address.city}, {property.address.state}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-muted-foreground">Price</p>
          <p className="font-semibold text-xl">${property.price.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Type</p>
          <p>{property.propertyType}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Bedrooms</p>
          <p>{property.bedrooms}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Bathrooms</p>
          <p>{property.bathrooms}</p>
        </div>
      </div>
      <Button
        className="mb-4"
        onClick={() => setBookingOpen(true)}
      >
        {bookingType === "Buy" ? "Book Buy" : "Book Rent"}
      </Button>
      <PropertyBookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        propertyId={property.id}
        type={bookingType}
      />

      <h2 className="text-2xl font-semibold mb-4">Description</h2>
      <p className="mb-6">{property.description}</p>
    </div>
  );
};
