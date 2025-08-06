'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { QrCode, Download, Copy, Palette, Maximize as Resize, Code, Share2 } from 'lucide-react';
import { ShortenedUrl } from '@/types/urls';

interface QrCodeModalProps {
  url: ShortenedUrl;
  open: boolean;
  onClose: () => void;
}

export function QrCodeModal({ url, open, onClose }: QrCodeModalProps) {
  const [qrColor, setQrColor] = useState('#000000');
  const [qrSize, setQrSize] = useState([256]);
  const [qrFormat, setQrFormat] = useState('png');
  const [embedCode, setEmbedCode] = useState('');

  // Generate QR code URL (in a real app, this would be an API call)
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize[0]}x${qrSize[0]}&data=${encodeURIComponent(url.shortUrl)}&color=${qrColor.replace('#', '')}&bgcolor=ffffff`;

  const generateEmbedCode = () => {
    const code = `<img src="${qrCodeUrl}" alt="QR Code for ${url.shortUrl}" width="${qrSize[0]}" height="${qrSize[0]}" />`;
    setEmbedCode(code);
  };

  const copyEmbedCode = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
    } catch (err) {
      console.error('Failed to copy embed code:', err);
    }
  };

  const downloadQrCode = () => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `qr-${url.shortCode}.${qrFormat}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const shareQrCode = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `QR Code for ${url.shortCode}`,
          text: `QR Code for ${url.shortUrl}`,
          url: qrCodeUrl,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-black flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            QR Code Generator
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Generate and customize QR code for {url.shortUrl}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* QR Code Preview */}
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                  <img
                    src={qrCodeUrl}
                    alt={`QR Code for ${url.shortUrl}`}
                    width={qrSize[0]}
                    height={qrSize[0]}
                    className="max-w-full h-auto"
                  />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-black">{url.shortUrl}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {qrSize[0]} × {qrSize[0]} pixels
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customization Tabs */}
          <Tabs defaultValue="customize" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-100">
              <TabsTrigger value="customize">Customize</TabsTrigger>
              <TabsTrigger value="download">Download</TabsTrigger>
              <TabsTrigger value="embed">Embed</TabsTrigger>
            </TabsList>

            {/* Customize Tab */}
            <TabsContent value="customize" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Color Customization */}
                <Card className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Palette className="h-4 w-4 text-black" />
                      <Label className="text-sm font-medium text-black">QR Code Color</Label>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Input
                          type="color"
                          value={qrColor}
                          onChange={(e) => setQrColor(e.target.value)}
                          className="w-12 h-10 p-1 border-gray-300"
                        />
                        <Input
                          type="text"
                          value={qrColor}
                          onChange={(e) => setQrColor(e.target.value)}
                          className="flex-1 border-gray-300 font-mono text-sm"
                          placeholder="#000000"
                        />
                      </div>
                      <div className="grid grid-cols-6 gap-2">
                        {['#000000', '#1f2937', '#dc2626', '#2563eb', '#059669', '#7c3aed'].map(color => (
                          <button
                            key={color}
                            onClick={() => setQrColor(color)}
                            className="w-8 h-8 rounded border-2 border-gray-300 hover:border-gray-400 transition-colors"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Size Customization */}
                <Card className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Resize className="h-4 w-4 text-black" />
                      <Label className="text-sm font-medium text-black">Size</Label>
                    </div>
                    <div className="space-y-4">
                      <div className="px-2">
                        <Slider
                          value={qrSize}
                          onValueChange={setQrSize}
                          max={512}
                          min={128}
                          step={32}
                          className="w-full"
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>128px</span>
                        <span className="font-medium text-black">{qrSize[0]}px</span>
                        <span>512px</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {[128, 256, 384, 512].map(size => (
                          <Button
                            key={size}
                            variant={qrSize[0] === size ? "default" : "outline"}
                            size="sm"
                            onClick={() => setQrSize([size])}
                            className="text-xs"
                          >
                            {size}px
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Download Tab */}
            <TabsContent value="download" className="space-y-6">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Download className="h-4 w-4 text-black" />
                      <Label className="text-sm font-medium text-black">Download Options</Label>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm text-gray-600">Format</Label>
                        <Select value={qrFormat} onValueChange={setQrFormat}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="png">PNG (Recommended)</SelectItem>
                            <SelectItem value="jpg">JPG</SelectItem>
                            <SelectItem value="svg">SVG</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="pt-4 space-y-3">
                        <Button
                          onClick={downloadQrCode}
                          className="w-full bg-black hover:bg-gray-800 text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download QR Code
                        </Button>
                        
                        { (
                          <Button
                            onClick={shareQrCode}
                            variant="outline"
                            className="w-full border-gray-300"
                          >
                            <Share2 className="h-4 w-4 mr-2" />
                            Share QR Code
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Embed Tab */}
            <TabsContent value="embed" className="space-y-6">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Code className="h-4 w-4 text-black" />
                      <Label className="text-sm font-medium text-black">Embed Code</Label>
                    </div>
                    
                    <div className="space-y-3">
                      <Button
                        onClick={generateEmbedCode}
                        variant="outline"
                        className="w-full border-gray-300"
                      >
                        Generate Embed Code
                      </Button>
                      
                      {embedCode && (
                        <div className="space-y-2">
                          <Label className="text-sm text-gray-600">HTML Code</Label>
                          <div className="relative">
                            <textarea
                              value={embedCode}
                              readOnly
                              className="w-full h-24 p-3 border border-gray-300 rounded-md font-mono text-sm bg-gray-50 resize-none"
                            />
                            <Button
                              onClick={copyEmbedCode}
                              size="sm"
                              variant="outline"
                              className="absolute top-2 right-2 h-8 w-8 p-0"
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="text-xs text-gray-500">
                            Copy this code to embed the QR code in your website or application
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}