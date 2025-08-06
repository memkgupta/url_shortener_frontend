"use client"
import { Analytics } from '@/components/features/dashboard/analytics/analytics';
import RecentLinksTable from '@/components/features/dashboard/tables/recent-links/RecentLinksTable';
import { OverviewCards } from '@/components/overview-cards'
import { mockUrls } from '@/lib/data';
import { ShortenedUrl } from '@/types/urls';
import React, { useState } from 'react'

const DashboardPage = () => {
    const [urls, setUrls] = useState<ShortenedUrl[]>(mockUrls);
  return (
    <div>
      <OverviewCards />
      <RecentLinksTable />
      <section className='mt-5'>
   
      </section>
   
    </div>
  )
}

export default DashboardPage