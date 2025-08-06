import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LocationData } from '@/types/urls'
import { Globe } from 'lucide-react'
import React from 'react'

const UrlAnalyticsGeographical = ({data}:{data:LocationData}) => {
  return (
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
                  {data.locationData.map((location, index) => (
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
  )
}

export default UrlAnalyticsGeographical