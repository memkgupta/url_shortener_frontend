export interface ShortenedUrl {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  clicks: number;
  createdAt: Date;
  status?:"active"|"paused",
  expiresAt?:Date,
  tags?:string[],
  campaign?:string,
  hasQrCode?:boolean
}

export interface CreateUrlRequest {
  url: string;
  customCode?: string;
}

// analytics

export interface URLAnalyticsOverview
{
  clicks:number,
  peakHour:string,
  topDevice:string,
}
type TimelyClick = {
  time: string;         
  clicks: number;        
  uniqueClicks?: number; 
};
export type TimeUnit = "DAY"|"WEEK"|"HOUR"
export interface ClicksOverTime
{
  length:number,
  clicks:TimelyClick[],
  timeUnit:TimeUnit
}
export type HourlyClick = {
  hour: string;   // e.g. "00:00", "02:00"
  clicks: number; // e.g. 5, 25, 65
};
export interface HourlyPattern
{
  pattern:HourlyClick[]
}
export type LocationClick = {
  country: string;     // e.g. "United States"
  clicks: number;      // e.g. 420
  percentage: number;  // e.g. 33 (percentage of total clicks)
};
export interface LocationData
{
  locationData:LocationClick[]
}
export type DeviceData = {
  name: string;   // e.g. "Desktop", "Mobile", "Tablet"
  value: number;  // e.g. 45 (percentage or count)
  color: string;  // e.g. "#000000" (hex color)
};

export interface DeviceAnalytics
{
  clicks:number
  deviceData:DeviceData[]
}
export interface LinkAnalyticsOverview{
  totalClicks:number,
  agentMap:Record<string,number>
  browserMap:Record<string,number>
  osMap:Record<string,number>
  deviceMap:Record<string,number>
  countryMap:Record<string,number>
}
export interface LinkDetails{
id:string,
originalURL:string,
createdAt:Date,
shortURL:string,
shortCode:string,
clicks:number,
tags:string[]
hasQrCode:boolean,
analyticsOverview:LinkAnalyticsOverview
}
export interface LinkDashboard {
  _id:string,
  timeRange:30|7|1,
  details:LinkDetails,
 
  clicksOverTime:ClicksOverTime,
  hourlyPattern:HourlyPattern,

}
export interface LinkUpdateProps{
    shortUrl: string;
  windowStart: Date;
  windowEnd: Date;
  totalClicks: number;
  referrerCounts: Record<string, number>;
  userAgentCounts: Record<string, number>;
  browserCounts: Record<string, number>;
  platformCounts: Record<string, number>;
  deviceCounts: Record<string, number>;
  osCounts: Record<string, number>;
  countryCounts: Record<string, number>;
}

export interface ComparableMetric{
  current:number,
  previous:number,
  unit:"DAY"|"MONTH"|"WEEK"
}
export interface DashboardKPIs{

     total_links_created:ComparableMetric;
     total_clicks:ComparableMetric;
     total_clicks_today:ComparableMetric;
     total_qr_codes:ComparableMetric;
     total_campaigns:ComparableMetric;

}