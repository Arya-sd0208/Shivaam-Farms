"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "./auth-guard"
import {
  LayoutDashboard,
  Package,
  Home,
  UtensilsCrossed,
  Wine,
  Users,
  Settings,
  Leaf,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["SuperAdmin", "Admin", "Viewer", "Restaurant Head", "Bar Head", "Villa Head"],
  },
  { name: "Stock Management", href: "/stock", icon: Package, roles: ["SuperAdmin", "Admin"] },
  { name: "Villas", href: "/villas", icon: Home, roles: ["SuperAdmin", "Admin", "Villa Head"] },
  { name: "Restaurant", href: "/restaurant", icon: UtensilsCrossed, roles: ["SuperAdmin", "Admin", "Restaurant Head"] },
  { name: "Bars", href: "/bars", icon: Wine, roles: ["SuperAdmin", "Admin", "Bar Head"] },
  { name: "Users", href: "/users", icon: Users, roles: ["SuperAdmin"] },
  { name: "Settings", href: "/settings", icon: Settings, roles: ["SuperAdmin", "Admin"] },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { user } = useAuth()

  const filteredNavigation = navigation.filter((item) => user && item.roles.includes(user.role))

  return (
    <div
      className={cn(
        "bg-white border-r border-gray-200 transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className={cn("flex items-center space-x-2 transition-opacity duration-200", collapsed && "opacity-0")}>
            <div className="bg-green-600 p-2 rounded-xl">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-lg font-bold text-green-800">Shivaam Farms</h1>
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4 text-gray-600" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-gray-600" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {filteredNavigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-xl transition-all duration-200 group",
                  isActive
                    ? "bg-green-100 text-green-700 shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    isActive ? "text-green-600" : "text-gray-500 group-hover:text-gray-700",
                  )}
                />
                <span className={cn("font-medium transition-opacity duration-200", collapsed && "opacity-0")}>
                  {item.name}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
