import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ClicksOverTime } from '@/types/urls'
import CustomTooltip from '../../utils/CustomToolTip'
import { useApiGet } from '@/hooks/api_hooks'
const URLAnalyticsClicksOverTime = ({id}:{id:string}) => {
const {data,isFetching} = useApiGet<ClicksOverTime>(`/analytics/metric/clicks-over-time`,{
  params:{
    urlId:id,
    startTime:new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endTime:new Date(),
    unit:"DAY",
    metric:"clicks"
  }
},{
  queryKey:["url-clicks-over-time",id]
})
  return (
     <>
     {isFetching || !data ? "Loading" : <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-black">Clicks Over Time</CardTitle>
                <CardDescription>Daily click performance for the last TimeRange days</CardDescription>
              </CardHeader>
              <CardContent>
                {data.length > 0 && (
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={data.clicks}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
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
            </Card>}
     </>
  )
}

export default URLAnalyticsClicksOverTime