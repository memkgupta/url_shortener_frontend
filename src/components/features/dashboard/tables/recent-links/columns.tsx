import { Badge } from "@/components/ui/badge"
import { LinkDetails, ShortenedUrl } from "@/types/urls"
import {
  ColumnDef} from "@tanstack/react-table"

export const RecentLinksColums :ColumnDef<LinkDetails>[] =[
    {
        id:"id",
        enableSorting:false,
        enableHiding:false,
        header:()=><p>Id</p>,
        cell:({row})=><p>{row.original.id}</p>
    },
    {
      id:"short-code",
      enableSorting:false,
      enableHiding:false,
      header:()=><p>Short Code</p>,
      cell:({row})=><Badge className="bg-gray-400" variant={"outline"}> {row.original.shortCode}</Badge>
    },
    {
      id:"original",
      enableSorting:false,
      enableHiding:false,
      header:()=><p>Original</p>,
      cell:({row})=><p>
        {row.original.originalURL.slice(0,100)+"...."}
      </p>
    },
    {
      id:"clicks",
      enableSorting:false,
      enableHiding:false,
      header:()=><p>Clicks</p>,
      cell:({row})=><p>{row.original.clicks}</p>
    }
]