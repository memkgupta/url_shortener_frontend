'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  BarChart3,
  Globe,
  Clock,
  Smartphone,
  ExternalLink,
  Calendar,
  MousePointer,
  TrendingUp,
} from 'lucide-react';
import { ShortenedUrl } from '@/types/urls';

interface StatsModalProps {
  url: ShortenedUrl;
  open: boolean;
  onClose: () => void;
}

const deviceData = [
  { name: 'Desktop', value: 45, color: '#000000' },
  { name: 'Mobile', value: 35, color: '#404040' },
  { name: 'Tablet', value: 20, color: '#808080' }
];

const referrerData = [
  { source: 'Direct', clicks: 450, percentage: 35 },
  { source: 'LinkedIn', clicks: 320, percentage: 25 },
  { source: 'WhatsApp', clicks: 280, percentage: 22 },
  { source: 'Twitter', clicks: 150, percentage: 12 },
  { source: 'Email', clicks: 80, percentage: 6 }
];

const locationData = [
  { country: 'United States', clicks: 420, percentage: 33 },
  { country: 'United Kingdom', clicks: 280, percentage: 22 },
  { country: 'Canada', clicks: 190, percentage: 15 },
  { country: 'Germany', clicks: 160, percentage: 13 },
  { country: 'Australia', clicks: 130, percentage: 10 },
  { country: 'Others', clicks: 90, percentage: 7 }
];

const hourlyData = [
  { hour: '00:00', clicks: 5 },
  { hour: '02:00', clicks: 3 },
  { hour: '04:00', clicks: 2 },
  { hour: '06:00', clicks: 8 },
  { hour: '08:00', clicks: 25 },
  { hour: '10:00', clicks: 45 },
  { hour: '12:00', clicks: 55 },
  { hour: '14:00', clicks: 65 },
  { hour: '16:00', clicks: 50 },
  { hour: '18:00', clicks: 40 },
  { hour: '20:00', clicks: 30 },
  { hour: '22:00', clicks: 15 }
];

export function StatsModal({ url, open, onClose }: StatsModalProps) {
  const [clicksData, setClicksData] = useState<any[]>([]);

  useEffect(() => {
    // Generate daily clicks data
    const generateDailyClicks = () => {
      const days = [];
      const today = new Date();
      
      for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        days.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          clicks: Math.floor(Math.random() * 50) + 10,
          uniqueClicks: Math.floor(Math.random() * 40) + 5
        });
      }
      
      return days;
    };
    
    if (open) {
      setClicksData(generateDailyClicks());
    }
  }, [open]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-black">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-black flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Link Analytics
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Detailed statistics for {url.shortUrl}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Link Overview */}
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded font-mono">
                      {url.shortCode}
                    </code>
                    <Badge variant={url.status! === 'active' ? 'default' : 'secondary'}>
                      {url.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2 break-all">{url.originalUrl}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Created {new Date(url.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <MousePointer className="h-4 w-4" />
                      {url.clicks.toLocaleString()} total clicks
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => window.open(url.shortUrl, '_blank')}
                    className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-100">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="geography">Geography</TabsTrigger>
              <TabsTrigger value="referrers">Referrers</TabsTrigger>
              <TabsTrigger value="devices">Devices</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-gray-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Avg Daily Clicks</p>
                        <p className="text-2xl font-bold text-black">{Math.floor(url.clicks / 30)}</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Peak Hour</p>
                        <p className="text-2xl font-bold text-black">14:00</p>
                      </div>
                      <Clock className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Top Device</p>
                        <p className="text-2xl font-bold text-black">Desktop</p>
                      </div>
                      <Smartphone className="h-8 w-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Clicks Over Time */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-black">Clicks Over Time</CardTitle>
                  <CardDescription>Daily click performance for the last 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  {clicksData.length > 0 && (
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={clicksData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                          <YAxis stroke="#6b7280" fontSize={12} />
                          <Tooltip content={<CustomTooltip />} />
                          <Line
                            type="monotone"
                            dataKey="clicks"
                            stroke="#000000"
                            strokeWidth={2}
                            name="Total Clicks"
                          />
                          <Line
                            type="monotone"
                            dataKey="uniqueClicks"
                            stroke="#404040"
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            name="Unique Clicks"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Hourly Pattern */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-black">Click Pattern by Hour</CardTitle>
                  <CardDescription>When your audience is most active</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={hourlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="hour" stroke="#6b7280" fontSize={12} />
                        <YAxis stroke="#6b7280" fontSize={12} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="clicks" fill="#000000" radius={[4, 4, 0, 0]} name="Clicks" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Geography Tab */}
            <TabsContent value="geography" className="space-y-6">
              <Card className="border-gray-200">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-black" />
                    <CardTitle className="text-lg font-semibold text-black">Geographic Distribution</CardTitle>
                  </div>
                  <CardDescription>Where your clicks are coming from</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {locationData.map((location, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-black">{location.country}</p>
                            <p className="text-sm text-gray-600">{location.clicks.toLocaleString()} clicks</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-gray-100 text-black">
                          {location.percentage}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Referrers Tab */}
            <TabsContent value="referrers" className="space-y-6">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-black">Traffic Sources</CardTitle>
                  <CardDescription>How people are finding your link</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {referrerData.map((referrer, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-black">{referrer.source}</p>
                            <p className="text-sm text-gray-600">{referrer.clicks.toLocaleString()} clicks</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-gray-100 text-black">
                          {referrer.percentage}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Devices Tab */}
            <TabsContent value="devices" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-black">Device Distribution</CardTitle>
                    <CardDescription>Click distribution across device types</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={deviceData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {deviceData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-black">Device Breakdown</CardTitle>
                    <CardDescription>Detailed device statistics</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {deviceData.map((device, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: device.color }}
                          />
                          <span className="font-medium text-black">{device.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-black">{device.value}%</p>
                          <p className="text-sm text-gray-600">
                            {Math.floor((device.value / 100) * url.clicks)} clicks
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}