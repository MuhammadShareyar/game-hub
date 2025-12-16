const optimizedImageUrl = (url: string) => {
  if (!url || !url.includes("media/")) {
    return url; // Return original URL if invalid
  }
  const index = url.indexOf("media/") + "media/".length;

  return url.slice(0, index) + "crop/600/400/" + url.slice(index);
};

export default optimizedImageUrl;
