import { getCoreRowModel, useReactTable } from '@tanstack/react-table'
import React from 'react'
import { RecentLinksColums } from './columns'
import { mockUrls } from '@/lib/data'
import { LinkDetails, ShortenedUrl } from '@/types/urls'
import { Table } from 'lucide-react'
import CustomTable from '@/components/ui/custom-table'
import { useApiGet } from '@/hooks/api_hooks'
import { Page } from '@/types'

const RecentLinksTable = () => {
 const {data,isFetching} = useApiGet<Page<LinkDetails>>('/url/details/all',{
  params:{
    page:1,
    size:5
  }
 },{

  queryKey:["all-urls"]
 })
  return (
    <div>
      {isFetching || !data ? "Loading..." : 
         <CustomTable columns={RecentLinksColums} data={data.data}/>
      }
    
    </div>
  )
}

export default RecentLinksTable