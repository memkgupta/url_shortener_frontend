import { ShortenedUrl } from "@/types/urls";

export const mockUrls: ShortenedUrl[] = [
  {
    id: '1',
    originalUrl: 'https://www.example.com/very-long-url-that-needs-shortening',
    shortCode: 'abc123',
    shortUrl: 'https://short.ly/abc123',
    clicks: 1250,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    originalUrl: 'https://github.com/user/repository',
    shortCode: 'gh456',
    shortUrl: 'https://short.ly/gh456',
    clicks: 89,
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '3',
    originalUrl: 'https://www.documentation.com/api/reference',
    shortCode: 'doc789',
    shortUrl: 'https://short.ly/doc789',
    clicks: 456,
    createdAt: new Date('2024-01-22'),
  },
];
export const generateShortCode = (): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};