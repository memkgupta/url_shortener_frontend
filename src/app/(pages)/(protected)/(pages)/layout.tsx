"use client"
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'
import React from 'react'

const PageLayout = ({children}:{children:React.ReactNode}) => {
    const sidebarContext = useSidebar()
    const collapsed = sidebarContext.state==="collapsed"
  return (
   <main className={cn("transition-all duration-300", collapsed ? "ml-[80px]" : "ml-[250px]","flex-1")}>
        <SidebarTrigger className='fixed '/>
        <div className='container p-12'>
{children}
        </div>
        
    </main>
  )
}

export default PageLayout