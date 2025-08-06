
import { AppSidebar } from '@/components/AppSidebar'
import { Navbar } from '@/components/Navbar'
import { SidebarProvider, SidebarTrigger, useSidebar } from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'
import React from 'react'

const ProtectedLayout = ({children}:{children:React.ReactNode}) => {
    // const sidebarContext = useSidebar()
    // const collapsed = sidebarContext.state === "collapsed"
  return (
    <div className='grid'>
        <Navbar/>
           <SidebarProvider>
    <AppSidebar/>
   

 
    {children}
   </SidebarProvider>
    </div>

  )
}

export default ProtectedLayout