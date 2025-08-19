
import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface PropertyMapProps {
  lat: number;
  lng: number;
  address: string;
}

const PropertyMap = ({ lat, lng, address }: PropertyMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map with Mapbox
    mapboxgl.accessToken = "pk.eyJ1IjoibG92YWJsZWFpIiwiYSI6ImNscTY5dzB4YjB4ZDkyanBhcG95eWlmangifQ.a9agQ3VYcdW8FPqRmZhPOg";
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [lng, lat],
      zoom: 15,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl(),
      "top-right"
    );

    // Add marker at property location
    const marker = new mapboxgl.Marker({ color: "#FF5A5F" })
      .setLngLat([lng, lat])
      .setPopup(new mapboxgl.Popup().setHTML(`<p>${address}</p>`))
      .addTo(map.current);

    return () => {
      map.current?.remove();
    };
  }, [lat, lng, address]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <MapPin className="h-5 w-5 mr-2 text-primary" />
          Property Location
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div 
          ref={mapContainer} 
          className="w-full h-[350px] rounded-md overflow-hidden"
        />
      </CardContent>
    </Card>
  );
};

export default PropertyMap;
