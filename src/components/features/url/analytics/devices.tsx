"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart } from 'lucide-react';
import React from 'react';
import { Cell, Pie, ResponsiveContainer, Tooltip } from 'recharts';
import CustomTooltip from '../../utils/CustomToolTip';
import { DeviceAnalytics } from '@/types/urls';

const UrlAnalyticsDevices = ({ data }: { data: DeviceAnalytics }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Device Distribution Chart */}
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
                  data={data.deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Device Breakdown List */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-black">Device Breakdown</CardTitle>
          <CardDescription>Detailed device statistics</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.deviceData.map((device, index) => (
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
                  {Math.floor((device.value / 100) * data.clicks)} clicks
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default UrlAnalyticsDevices;
