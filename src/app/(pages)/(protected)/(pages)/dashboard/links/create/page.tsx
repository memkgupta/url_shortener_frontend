'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Plus, QrCode, X, Tag } from 'lucide-react';
import { ShortenedUrl } from '@/types/urls';
import { generateShortCode, isValidUrl } from '@/lib/data';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import api from '@/services/api';
import { useApiPost } from '@/hooks/api_hooks';
import { APIResponse } from '@/types';

export default function CreateLinkPage() {
  const router = useRouter();

  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [expirationDate, setExpirationDate] = useState<Date>();
  const [campaign, setCampaign] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [generateQr, setGenerateQr] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
   
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!originalUrl.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!isValidUrl(originalUrl)) {
      setError('Please enter a valid URL');
      return;
    }

    setIsLoading(true);

    try {
    //   await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulated API

    //   const shortCode = customCode.trim() || generateShortCode();
    //   const newUrl: ShortenedUrl = {
    //     id: Date.now().toString(),
    //     originalUrl: originalUrl.trim(),
    //     shortCode,
    //     shortUrl: `https://short.ly/${shortCode}`,
    //     clicks: 0,
    //     createdAt: new Date(),
    //     status: 'active',
    //     expiresAt: expirationDate,
    //     tags: tags.length > 0 ? tags : undefined,
    //     campaign: campaign.trim() || undefined,
    //     hasQrCode: generateQr,
    //   };

    //   console.log('URL Created:', newUrl);
    //   router.push('/dashboard');
    const {data}:APIResponse<any> = await api.post(`/url/create`,{
      long_url:originalUrl,
      created_at:new Date(),
      expiryTime:expirationDate
    })
    const id = data.id;
    router.push("/dashboard/links/"+id);
    
    } catch (err) {
      setError('Failed to create short URL. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim()) && tags.length < 5) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Page Header */}
      <header className="border-b px-8 py-6">
        <h1 className="text-3xl font-semibold text-black">Create New Short Link</h1>
        <p className="text-gray-600 mt-1">
          Generate a shortened URL with optional customization and QR code.
        </p>
      </header>

      {/* Full Page Form */}
      <main className="w-full px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-10 w-full">
          {/* Original URL */}
          <div className="space-y-2">
            <Label htmlFor="original-url">Original URL *</Label>
            <Input
              id="original-url"
              type="url"
              placeholder="https://example.com/very-long-url"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              disabled={isLoading}
              className="w-full"
            />
          </div>

          {/* Custom Alias */}
          <div className="space-y-2">
            <Label htmlFor="custom-code">Custom Alias (Optional)</Label>
            <Input
              id="custom-code"
              type="text"
              placeholder="my-custom-link"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              disabled={isLoading}
            />
            <p className="text-xs text-gray-500">
              Leave empty to generate automatically
            </p>
          </div>

          {/* Expiration Date */}
          <div className="space-y-2">
            <Label>Expiration Date (Optional)</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full justify-start text-left font-normal',
                    !expirationDate && 'text-gray-500'
                  )}
                  disabled={isLoading}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {expirationDate
                    ? format(expirationDate, 'PPP')
                    : 'Select expiration date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start">
                <Calendar
                  mode="single"
                  selected={expirationDate}
                  onSelect={setExpirationDate}
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Campaign */}
          <div className="space-y-2">
            <Label>Campaign (Optional)</Label>
            <Select value={campaign} onValueChange={setCampaign} disabled={isLoading}>
              <SelectTrigger>
                <SelectValue placeholder="Select campaign" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="summer-2024">Summer 2024</SelectItem>
                <SelectItem value="product-launch">Product Launch</SelectItem>
                <SelectItem value="social-media">Social Media</SelectItem>
                <SelectItem value="email-campaign">Email Campaign</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Or enter custom campaign name"
              value={campaign}
              onChange={(e) => setCampaign(e.target.value)}
              disabled={isLoading}
              className="mt-2"
            />
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label>Tags (Optional)</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add tag and press Enter"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleTagKeyPress}
                disabled={isLoading || tags.length >= 5}
              />
              <Button
                type="button"
                variant="outline"
                onClick={addTag}
                disabled={!tagInput.trim() || tags.length >= 5 || isLoading}
              >
                <Tag className="h-4 w-4" />
              </Button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-1 hover:text-red-600"
                      disabled={isLoading}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Generate QR Code */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <QrCode className="h-5 w-5" />
              <div>
                <Label>Generate QR Code</Label>
                <p className="text-xs text-gray-600">
                  Create a QR code for easy sharing
                </p>
              </div>
            </div>
            <Switch
              checked={generateQr}
              onCheckedChange={setGenerateQr}
              disabled={isLoading}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Create Link
                </div>
              )}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
