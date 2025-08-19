
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";

interface PropertyImagesProps {
  images: string[];
  title: string;
}

export const PropertyImages = ({ images, title }: PropertyImagesProps) => {
  return (
    <div>
      {images.length > 0 && (
        <Carousel className="w-full mb-4">
          <CarouselContent>
            {images.map((img, index) => (
              <CarouselItem key={index}>
                <div className="w-full h-[400px] relative rounded-lg overflow-hidden">
                  <img 
                    src={img} 
                    alt={`${title} image ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-7c24-622f-bd66-15c0578b449d/raw?se=2025-04-22T10%3A19%3A24Z&sp=r&sv=2024-08-04&sr=b&scid=f812f39c-1cc4-5942-805b-8a1132615df6&skoid=de76bc29-7017-43d4-8d90-7a49512bae0f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-22T08%3A17%3A12Z&ske=2025-04-23T08%3A17%3A12Z&sks=b&skv=2024-08-04&sig=e75d40VG89rVDLr4m8moiuQrvJjt3t4//kCkdH8E1Nk%3D";
                      (e.target as HTMLImageElement).alt = "Could not load image";
                    }}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      )}
      
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.slice(0, 4).map((img, index) => (
            <img 
              key={index} 
              src={img} 
              alt={`${title} thumbnail ${index + 1}`}
              className="w-full h-20 object-cover rounded-lg cursor-pointer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-7c24-622f-bd66-15c0578b449d/raw?se=2025-04-22T10%3A19%3A24Z&sp=r&sv=2024-08-04&sr=b&scid=f812f39c-1cc4-5942-805b-8a1132615df6&skoid=de76bc29-7017-43d4-8d90-7a49512bae0f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-22T08%3A17%3A12Z&ske=2025-04-23T08%3A17%3A12Z&sks=b&skv=2024-08-04&sig=e75d40VG89rVDLr4m8moiuQrvJjt3t4//kCkdH8E1Nk%3D";
                (e.target as HTMLImageElement).alt = "Could not load image";
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

