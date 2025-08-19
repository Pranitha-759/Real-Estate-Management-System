
export const extractValidImageUrls = (imageUrlString: string): string[] => {
  // Split the image URLs by comma
  const potentialUrls = imageUrlString.split(',');
  
  // Filter and transform URLs
  return potentialUrls
    .map(url => {
      const trimmedUrl = url.trim();
      // Check if URL starts with http or https, if not, prepend https
      if (trimmedUrl && !trimmedUrl.startsWith('http://') && !trimmedUrl.startsWith('https://')) {
        return `https://${trimmedUrl}`;
      }
      return trimmedUrl;
    })
    .filter(url => {
      // Basic URL validation
      try {
        new URL(url);
        return true;
      } catch {
        return false;
      }
    });
};

