
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, Home, Building, Bed, Bath, DollarSign } from "lucide-react";
import { PropertyFilters, PropertyType, ListingType } from "@/types/property";

interface PropertySearchProps {
  onSearch: (filters: PropertyFilters) => void;
}

export function PropertySearch({ onSearch }: PropertySearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<PropertyFilters>({
    listingType: "Sale",
    priceMin: 0,
    priceMax: 5000000,
    bedroomsMin: 0,
    bathroomsMin: 0,
  });
  const [showAdvanced, setShowAdvanced] = useState(false);

  const propertyTypes: PropertyType[] = [
    "House",
    "Apartment",
    "Condo",
    "Townhouse",
    "Villa",
    "Land",
    "Commercial",
  ];

  const handleFilterChange = (key: keyof PropertyFilters, value: any) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  const handleSearch = () => {
    onSearch({
      ...filters,
      query: searchQuery,
    });
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-4 lg:p-6">
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1 relative">
          <Input
            placeholder="Search by location, property name, or keywords"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
        
        <div className="flex gap-2">
          <Select 
            value={filters.listingType} 
            onValueChange={(value) => handleFilterChange("listingType", value as ListingType)}
          >
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Property for" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="Sale">For Sale</SelectItem>
                <SelectItem value="Rent">For Rent</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          
          <Button variant="outline" onClick={() => setShowAdvanced(!showAdvanced)}>
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          
          <Button onClick={handleSearch}>
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
      </div>
      
      {showAdvanced && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t">
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center">
              <Building className="h-4 w-4 mr-2" />
              Property Type
            </label>
            <Select 
              value={filters.propertyType} 
              onValueChange={(value) => handleFilterChange("propertyType", value as PropertyType)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="any">Any Type</SelectItem>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              Price Range
            </label>
            <div className="flex items-center space-x-2">
              <Input 
                type="number"
                placeholder="Min"
                value={filters.priceMin}
                onChange={(e) => handleFilterChange("priceMin", Number(e.target.value))}
                className="w-full"
              />
              <span className="text-muted-foreground">-</span>
              <Input 
                type="number"
                placeholder="Max"
                value={filters.priceMax}
                onChange={(e) => handleFilterChange("priceMax", Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center">
              <Bed className="h-4 w-4 mr-2" />
              Bedrooms
            </label>
            <Select 
              value={filters.bedroomsMin?.toString()} 
              onValueChange={(value) => handleFilterChange("bedroomsMin", Number(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="0">Any</SelectItem>
                  <SelectItem value="1">1+</SelectItem>
                  <SelectItem value="2">2+</SelectItem>
                  <SelectItem value="3">3+</SelectItem>
                  <SelectItem value="4">4+</SelectItem>
                  <SelectItem value="5">5+</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center">
              <Bath className="h-4 w-4 mr-2" />
              Bathrooms
            </label>
            <Select 
              value={filters.bathroomsMin?.toString()} 
              onValueChange={(value) => handleFilterChange("bathroomsMin", Number(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="0">Any</SelectItem>
                  <SelectItem value="1">1+</SelectItem>
                  <SelectItem value="2">2+</SelectItem>
                  <SelectItem value="3">3+</SelectItem>
                  <SelectItem value="4">4+</SelectItem>
                  <SelectItem value="5">5+</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}
    </div>
  );
}
