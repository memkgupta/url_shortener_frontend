'use client'

import {
  Home,
  Link as LinkIcon,
  QrCode,
  FileText,
  BarChart,
  Folder,
  Globe,
  Settings,
  Plus,
  ChevronRight,
  ChevronLeft,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useState } from "react"
import { useSidebar } from "./ui/sidebar"

const sidebarItems = [
  { label: "Home", icon: Home, href: "/dashboard" },
  { label: "Links", icon: LinkIcon, href: "/dashboard/links" },
  { label: "QR Codes", icon: QrCode, badge: "TRY IT", href: "/dashboard/qr-codes" },
  { label: "Pages", icon: FileText, badge: "TRY IT", href: "/dashboard/pages" },
  { label: "Analytics", icon: BarChart, badge: "TRY IT", href: "/dashboard/analytics" },
  { label: "Campaigns", icon: Folder, href: "/dashboard/campaigns" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
]

export function AppSidebar() {
  const sidebarContext = useSidebar()
  const collapsed = sidebarContext.state === "collapsed"
  
  return (
    <TooltipProvider delayDuration={300}>
      <aside
        className={cn(
          "fixed top-0 left-0 h-screen z-40 bg-white shadow-md border-r flex flex-col transition-all duration-300 ease-in-out",
          collapsed ? "w-[80px]" : "w-[250px]"
        )}
      >
        {/* Header */}
       
        {/* Create New Button */}
        <div className="p-4">
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button autoFocus={false} className="w-full flex gap-2">
                  <Plus className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                Create New
              </TooltipContent>
            </Tooltip>
          ) : (
            <Button autoFocus={false} className="w-full flex gap-2">
              <Plus className="w-4 h-4" />
              Create New
            </Button>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex flex-col gap-2 px-2">
          {sidebarItems.map((item, idx) => {
            const Icon = item.icon
            const badge = item.badge
            const badgeColor = "bg-orange-100 text-orange-800"
            
            const buttonContent = (
              <Link
                href={item.href}
                className={cn(
                  "w-full cursor-pointer justify-start gap-3 px-3 py-2 rounded-md hover:bg-blue-50 text-sm font-medium transition-colors flex items-center",
                  collapsed && "justify-center px-0"
                )}
              >
                <Icon className="w-5 h-5" />
                {!collapsed && (
                  <span className="flex-1 text-left">{item.label}</span>
                )}
                {!collapsed && badge && (
                  <span className={cn("text-xs px-2 py-0.5 rounded-md", badgeColor)}>
                    {badge}
                  </span>
                )}
              </Link>
            )

            return collapsed ? (
              <Tooltip key={idx}>
                <TooltipTrigger asChild>
                  {buttonContent}
                </TooltipTrigger>
                <TooltipContent side="right">
                  <div className="cursor-pointer flex items-center gap-2">
                    {item.label}
                    {badge && (
                      <span className={cn("text-xs px-2 py-0.5 rounded-md", badgeColor)}>
                        {badge}
                      </span>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            ) : (
              <div key={idx}>
                {buttonContent}
              </div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto p-4 text-center text-xs text-muted-foreground">
          {!collapsed && "© 2025 Bitly Clone"}
        </div>
      </aside>
    </TooltipProvider>
  )
}