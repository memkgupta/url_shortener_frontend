import { Card, CardContent } from '@/components/ui/card'
import { URLAnalyticsOverview } from '@/types/urls'
import { Clock, Smartphone, TrendingUp } from 'lucide-react'
import React from 'react'

const UrlAnalyticsOverview = ({data}:{data:URLAnalyticsOverview}) => {
  return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Avg Daily Clicks</p>
                      <p className="text-3xl font-bold text-black">{Math.floor(data.clicks / 30)}</p>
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
                      <p className="text-3xl font-bold text-black">{data.peakHour}</p>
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
                      <p className="text-3xl font-bold text-black">{data.topDevice}</p>
                    </div>
                    <Smartphone className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

  )
}

export default UrlAnalyticsOverview