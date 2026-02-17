export const buildAmazonUrl = (title: string): string => {
  const encodedTitle = encodeURIComponent(title);
  return `https://www.amazon.com/s?k=${encodedTitle}`;
};
