'use client';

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
  Area,
  AreaChart
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Smartphone,
  MapPin,
  Calendar,
  Activity
} from 'lucide-react';
import { ShortenedUrl } from '@/types/urls';

interface AnalyticsDashboardProps {
  urls: ShortenedUrl[];
}

// Mock analytics data - in real app this would come from API
const generateClicksPerDay = () => {
  const days = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    days.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      clicks: Math.floor(Math.random() * 200) + 50,
      uniqueClicks: Math.floor(Math.random() * 150) + 30
    });
  }
  
  return days;
};

const deviceData = [
  { name: 'Desktop', value: 45, color: '#000000' },
  { name: 'Mobile', value: 35, color: '#404040' },
  { name: 'Tablet', value: 20, color: '#808080' }
];

const locationData = [
  { country: 'United States', clicks: 1250, percentage: 35 },
  { country: 'United Kingdom', clicks: 890, percentage: 25 },
  { country: 'Canada', clicks: 650, percentage: 18 },
  { country: 'Germany', clicks: 420, percentage: 12 },
  { country: 'Australia', clicks: 360, percentage: 10 }
];

const peakHoursData = [
  { hour: '00:00', clicks: 12 },
  { hour: '02:00', clicks: 8 },
  { hour: '04:00', clicks: 5 },
  { hour: '06:00', clicks: 15 },
  { hour: '08:00', clicks: 45 },
  { hour: '10:00', clicks: 78 },
  { hour: '12:00', clicks: 95 },
  { hour: '14:00', clicks: 120 },
  { hour: '16:00', clicks: 110 },
  { hour: '18:00', clicks: 85 },
  { hour: '20:00', clicks: 65 },
  { hour: '22:00', clicks: 35 }
];

export function Analytics({ urls }: AnalyticsDashboardProps) {
  const clicksPerDayData = generateClicksPerDay();
  const totalClicks = urls.reduce((sum, url) => sum + url.clicks, 0);
  const avgClicksPerDay = Math.floor(totalClicks / 30);
  const peakHour = peakHoursData.reduce((max, hour) => 
    hour.clicks > max.clicks ? hour : max
  );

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
    <div className="space-y-6">
      {/* Analytics Header */}
      <Card className="border-gray-200 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-black rounded-lg">
              <BarChart3 className="h-4 w-4 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-semibold text-black">Click Analytics</CardTitle>
              <CardDescription className="text-gray-600">
                Detailed insights into your URL performance
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-gray-100">
          <TabsTrigger value="overview" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Overview
          </TabsTrigger>
          <TabsTrigger value="devices" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Devices
          </TabsTrigger>
          <TabsTrigger value="locations" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Locations
          </TabsTrigger>
          <TabsTrigger value="timing" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Peak Hours
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Avg Daily Clicks</p>
                    <p className="text-2xl font-bold text-black">{avgClicksPerDay}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Peak Hour</p>
                    <p className="text-2xl font-bold text-black">{peakHour.hour}</p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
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

          {/* Clicks Per Day Chart */}
          <Card className="border-gray-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-black" />
                <CardTitle className="text-lg font-semibold text-black">Clicks Over Time</CardTitle>
              </div>
              <CardDescription>Daily click performance for the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={clicksPerDayData}>
                    <defs>
                      <linearGradient id="clicksGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#6b7280"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      fontSize={12}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="clicks"
                      stroke="#000000"
                      strokeWidth={2}
                      fill="url(#clicksGradient)"
                      name="Total Clicks"
                    />
                    <Area
                      type="monotone"
                      dataKey="uniqueClicks"
                      stroke="#404040"
                      strokeWidth={2}
                      fill="none"
                      strokeDasharray="5 5"
                      name="Unique Clicks"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Devices Tab */}
        <TabsContent value="devices" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-gray-200 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-black" />
                  <CardTitle className="text-lg font-semibold text-black">Device Distribution</CardTitle>
                </div>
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

            <Card className="border-gray-200 shadow-sm">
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
                        {Math.floor((device.value / 100) * totalClicks)} clicks
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Locations Tab */}
        <TabsContent value="locations" className="space-y-6">
          <Card className="border-gray-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-black" />
                <CardTitle className="text-lg font-semibold text-black">Top Locations</CardTitle>
              </div>
              <CardDescription>Geographic distribution of clicks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locationData.map((location, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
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

        {/* Peak Hours Tab */}
        <TabsContent value="timing" className="space-y-6">
          <Card className="border-gray-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-black" />
                <CardTitle className="text-lg font-semibold text-black">Peak Hours Analysis</CardTitle>
              </div>
              <CardDescription>Click activity throughout the day</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={peakHoursData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="hour" 
                      stroke="#6b7280"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      fontSize={12}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      dataKey="clicks" 
                      fill="#000000"
                      radius={[4, 4, 0, 0]}
                      name="Clicks"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Peak Hour</p>
                    <p className="text-2xl font-bold text-black">{peakHour.hour}</p>
                    <p className="text-sm text-gray-600">{peakHour.clicks} clicks</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Quietest Hour</p>
                    <p className="text-2xl font-bold text-black">04:00</p>
                    <p className="text-sm text-gray-600">5 clicks</p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}