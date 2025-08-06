'use client';

import { Card, CardContent } from '@/components/ui/card';
import { 
  Link as LinkIcon, 
  MousePointer, 
  Calendar, 
  Target, 
  QrCode,
  TrendingUp,
  TrendingDown,
  Icon
} from 'lucide-react';
import { DashboardKPIs, ShortenedUrl } from '@/types/urls';
import { useApiGet } from '@/hooks/api_hooks';

interface OverviewCardsProps {
  urls: ShortenedUrl[];
}

export function OverviewCards() {
  // Calculate metrics
const {data:dashboardKpis,isFetching} = useApiGet<DashboardKPIs>(`/shortener/dashboard`,{},{
  queryKey:["dashboard-overview"]
});
const generateKpiData = (kpis: DashboardKPIs) => {
  const mapping = [
    {
      key: "total_links_created",
      title: "Total Links Created",
      icon: LinkIcon,
    },
    {
      key: "total_clicks",
      title: "Total Clicks",
      icon: MousePointer,
    },
    {
      key: "total_clicks_today",
      title: "Clicks Today",
      icon: Calendar,
    },
 
    {
      key: "total_qr_codes",
      title: "QR Codes Generated",
      icon: QrCode,
    },
  ] as const;

  return mapping.map(({ key, title, icon }) => {
    const metric = kpis[key as keyof DashboardKPIs]; // Fetch the corresponding ComparableMetric
  let change: number;

    if (metric.previous === 0 && metric.current === 0) {
      // ✅ Both zero → no change
      change = 0;
    } else if (metric.previous === 0) {
      // ✅ Previous zero but current > 0 → treat as 100% increase
      change = 100;
    } else {
      // ✅ Normal percentage calculation
      change = ((metric.current - metric.previous) / metric.previous) * 100;
    }

    return {
      title,
      value: metric.current.toLocaleString(),
      icon,
       change: `${change > 0 ? "+" : ""}${change.toFixed(1)}%`,
      changeType:change > 0 ? "positive" : change < 0 ? "negative" : "neutral",
     
    };
  });
};

  return (
    <>
    {isFetching ||!dashboardKpis ? "Loading..." :
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      {
        generateKpiData(dashboardKpis)
        .map(kpi=>(
          <Card key={kpi.title} className="border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <kpi.icon className='w-8 h-8 text-gray-800'/>
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  kpi.changeType=="positive" ? 'text-green-600' : 'text-red-600'
                }`}>
                  { kpi.changeType=="positive" ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {kpi.change}
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-2xl font-bold text-black">{kpi.value}</p>
                <p className="text-sm font-medium text-black">{kpi.title}</p>
              
              </div>
            </CardContent>
          </Card>
        ))
      }
    </div>}
    </>
  );
}