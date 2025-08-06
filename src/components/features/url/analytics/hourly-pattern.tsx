import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { HourlyClick, HourlyPattern } from '@/types/urls'
import React from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import CustomTooltip from '../../utils/CustomToolTip'
import { useApiGet } from '@/hooks/api_hooks'

const URLAnalyticsHourlyPattern = ({id}:{id:string}) => {
  const {data,isFetching} = useApiGet<HourlyPattern>(`/analytics/metric/hourly-pattern`,{
    params:{
      urlId:id,
      startTime:new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      endTime:new Date(),
      unit:"DAY",
      metric:"clicks"
    }
  },{
    queryKey:["hourly-clicks",id]
  })
  return (
<>
   {isFetching || !data ? "Loading" :  <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-black">Click Pattern by Hour</CardTitle>
                <CardDescription>When your audience is most active</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.pattern}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="hour" stroke="#6b7280" fontSize={12} />
                      <YAxis stroke="#6b7280" fontSize={12} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="clicks" fill="#000000" radius={[4, 4, 0, 0]} name="Clicks" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>}
</>
  )
}

export default URLAnalyticsHourlyPattern