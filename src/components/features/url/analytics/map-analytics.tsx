import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';

const UrlAnalyticsMapBased = ({
  data,
  title,
}: {
  data: Record<string, number> | null | undefined;
  title: string;
}) => {
  // handle null/undefined/empty object
  if (!data || Object.keys(data).length === 0) {
    return (
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-black">{title}</CardTitle>
          <CardDescription>No analytics data available</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-sm">No data to display yet.</p>
        </CardContent>
      </Card>
    );
  }

  const totalClicks = Object.values(data).reduce((acc, val) => acc + val, 0);

  return (
    <Card className="border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-black">{title}</CardTitle>
        <CardDescription>How people are finding your link</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {Object.entries(data).map(([source, clicks], index) => {
            const percentage =
              totalClicks > 0 ? ((clicks / totalClicks) * 100).toFixed(1) : '0';
            return (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-black">{source}</p>
                    <p className="text-sm text-gray-600">{clicks.toLocaleString()} clicks</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-gray-100 text-black">
                  {percentage}%
                </Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default UrlAnalyticsMapBased;
