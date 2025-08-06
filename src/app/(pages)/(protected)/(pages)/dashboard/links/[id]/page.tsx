"use client";
import React, { use } from "react";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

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
} from "recharts";
import {
  BarChart3,
  Globe,
  Clock,
  Smartphone,
  ExternalLink,
  Calendar,
  MousePointer,
  TrendingUp,
  ArrowLeft,
  Copy,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import UrlAnalyticsOverview from "@/components/features/url/analytics/overview";
import URLAnalyticsClicksOverTime from "@/components/features/url/analytics/clicks-over-time";
import URLAnalyticsHourlyPattern from "@/components/features/url/analytics/hourly-pattern";
import UrlAnalyticsGeographical from "@/components/features/url/analytics/geographical-analytics";
import CustomTooltip from "@/components/features/utils/CustomToolTip";
import UrlAnalyticsDevices from "@/components/features/url/analytics/devices";
import UrlAnalyticsMapBased from "@/components/features/url/analytics/map-analytics";
import { useLinkDetails } from "@/context/LinkContext";

// Mock data - replace with actual data from your API
const mockUrl = {
  id: "1",
  shortCode: "abc123",
  shortUrl: "https://short.ly/abc123",
  originalUrl: "https://example.com/very-long-url-that-was-shortened",
  clicks: 1280,
  createdAt: "2024-01-15T10:30:00Z",
  status: "active",
};

const deviceData = [
  { name: "Desktop", value: 45, color: "#000000" },
  { name: "Mobile", value: 35, color: "#404040" },
  { name: "Tablet", value: 20, color: "#808080" },
];

const referrerData = [
  { source: "Direct", clicks: 450, percentage: 35 },
  { source: "LinkedIn", clicks: 320, percentage: 25 },
  { source: "WhatsApp", clicks: 280, percentage: 22 },
  { source: "Twitter", clicks: 150, percentage: 12 },
  { source: "Email", clicks: 80, percentage: 6 },
];

const locationData = [
  { country: "United States", clicks: 420, percentage: 33 },
  { country: "United Kingdom", clicks: 280, percentage: 22 },
  { country: "Canada", clicks: 190, percentage: 15 },
  { country: "Germany", clicks: 160, percentage: 13 },
  { country: "Australia", clicks: 130, percentage: 10 },
  { country: "Others", clicks: 90, percentage: 7 },
];

const hourlyData = [
  { hour: "00:00", clicks: 5 },
  { hour: "02:00", clicks: 3 },
  { hour: "04:00", clicks: 2 },
  { hour: "06:00", clicks: 8 },
  { hour: "08:00", clicks: 25 },
  { hour: "10:00", clicks: 45 },
  { hour: "12:00", clicks: 55 },
  { hour: "14:00", clicks: 65 },
  { hour: "16:00", clicks: 50 },
  { hour: "18:00", clicks: 40 },
  { hour: "20:00", clicks: 30 },
  { hour: "22:00", clicks: 15 },
];
const ViewLinkById = ({ params }: { params: Promise<{ id: string }> }) => {
   const { id } = use(params);
  const [clicksData, setClicksData] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);
  const {loadDetails,state} = useLinkDetails()
  useEffect(() => {
     loadDetails({id:id})
    // Generate daily clicks data
    const generateDailyClicks = () => {
      const days = [];
      const today = new Date();

      for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);

        days.push({
          time: date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
          clicks: Math.floor(Math.random() * 50) + 10,
          uniqueClicks: Math.floor(Math.random() * 40) + 5,
        });
      }

      return days;
    };

    setClicksData(generateDailyClicks());
  }, []);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };
 
  return (
    <div>
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-black flex items-center gap-2">
                    <BarChart3 className="h-6 w-6" />
                    Link Analytics
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Detailed statistics for your shortened URL
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => copyToClipboard(state.details.shortURL)}
                  className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? "Copied!" : "Copy Link"}
                </button>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: "Check out this link",
                        url: state.details.shortURL,
                      });
                    }
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* Link Overview */}
          <Card className="border-gray-200 mb-6">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <code className="text-lg bg-gray-100 px-3 py-2 rounded font-mono font-semibold">
                      {state.details.shortURL}
                    </code>
                    <Badge
                      variant={
                        "default"
                      }
                    >
                      {"active"}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-3 break-all text-sm">
                    <span className="font-medium">Original URL:</span>{" "}
                    {state.details.originalURL}
                  </p>
                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Created {new Date(state.details.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <MousePointer className="h-4 w-4" />
                      <span
                        key={mockUrl.clicks} // triggers animation on update
                        className="font-semibold text-green-600 transition-all duration-300 animate-pulse"
                      >
                        {state.details.analyticsOverview.totalClicks.toLocaleString()}
                      </span>
                      <span className="text-gray-600"> total clicks</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => window.open(state.details.shortURL, "_blank")}
                  className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  Visit Link
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gray-100 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>

              <TabsTrigger value="trends">Trends</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <UrlAnalyticsOverview
                data={{
                  clicks: mockUrl.clicks,
                  peakHour: "14:00",
                  topDevice: "Desktop",
                }}
              />
              <div className="grid grid-cols-2 gap-2">
                {/* <UrlAnalyticsMapBased title="Countries" data={state.details.analyticsOverview.countryMap}/> */}
                <UrlAnalyticsMapBased title="Agents" data={state.details.analyticsOverview.agentMap} />
                <UrlAnalyticsMapBased title="Devices" data={state.details.analyticsOverview.deviceMap} />
                <UrlAnalyticsMapBased title="Browser" data={state.details.analyticsOverview.browserMap} />
                <UrlAnalyticsMapBased
                  title="Operating Systems"
                  data={state.details.analyticsOverview.osMap}
                />
              </div>
              {/* Clicks Over Time */}

              {/* Hourly Pattern */}
            </TabsContent>

            {/* Geography Tab */}
            <TabsContent value="trends" className="space-y-6">
              <URLAnalyticsClicksOverTime
                id={id}
              />
              <URLAnalyticsHourlyPattern id={id} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ViewLinkById;
