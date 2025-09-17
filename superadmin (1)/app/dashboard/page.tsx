"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Home, Package, ShoppingCart, DollarSign, TrendingUp, Clock, AlertTriangle, Eye } from "lucide-react"
import Link from "next/link"

// Mock data for recent orders and alerts
const recentOrders = [
  {
    id: "ORD-001",
    customer: "John Doe",
    type: "Restaurant",
    item: "Margherita Pizza",
    status: "Completed",
    amount: 25.98,
  },
  { id: "ORD-002", customer: "Jane Smith", type: "Bar", item: "Mojito", status: "Pending", amount: 12.0 },
  { id: "ORD-003", customer: "Mike Brown", type: "Restaurant", item: "Caesar Salad", status: "Completed", amount: 8.5 },
  { id: "ORD-004", customer: "Sarah Lee", type: "Bar", item: "Orange Juice", status: "Pending", amount: 10.5 },
  {
    id: "ORD-005",
    customer: "Tom Wilson",
    type: "Restaurant",
    item: "Cheeseburger",
    status: "Completed",
    amount: 10.5,
  },
]

const alerts = [
  { id: 1, type: "Low Stock", message: "Olive Oil 5L is running low (20 units left)", priority: "high" },
  { id: 2, type: "Villa", message: "Palm Retreat villa is now vacant", priority: "medium" },
  { id: 3, type: "Order", message: "25 pending orders need attention", priority: "high" },
  { id: 4, type: "Stock", message: "Fresh Milk 1L needs restocking soon", priority: "medium" },
]

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Villas</CardTitle>
              <Home className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900">25</div>
              <p className="text-xs text-blue-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                18 Occupied, 7 Vacant
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Total Products</CardTitle>
              <Package className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900">350</div>
              <p className="text-xs text-green-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                300 In Stock, 50 Out of Stock
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-orange-50 to-orange-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">Orders Today</CardTitle>
              <ShoppingCart className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-900">230</div>
              <p className="text-xs text-orange-600 mt-1">
                <Clock className="inline h-3 w-3 mr-1" />
                35 Pending Orders
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Revenue</CardTitle>
              <DollarSign className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900">Rs.12,500</div>
              <p className="text-xs text-purple-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +12% from yesterday
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-gray-600" />
                <span>Recent Orders</span>
              </CardTitle>
              <CardDescription>Latest orders from restaurant and bar</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>
                        <Badge variant={order.type === "Restaurant" ? "default" : "secondary"}>{order.type}</Badge>
                      </TableCell>
                      <TableCell>{order.item}</TableCell>
                      <TableCell>
                        <Badge variant={order.status === "Completed" ? "default" : "secondary"}>{order.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">${order.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-4 flex justify-between items-center">
                <p className="text-sm text-gray-500">Showing 5 of 230 orders</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/restaurant">
                    <Eye className="h-4 w-4 mr-2" />
                    View All Orders
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <span>Alerts & Notifications</span>
              </CardTitle>
              <CardDescription>Important updates and alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-xl border-l-4 transition-all duration-200 hover:shadow-md ${
                    alert.priority === "high"
                      ? "border-red-500 bg-red-50 hover:bg-red-100"
                      : "border-amber-500 bg-amber-50 hover:bg-amber-100"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{alert.type}</p>
                      <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                    </div>
                    <Badge variant={alert.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                      {alert.priority}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                View All Alerts
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used actions and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/stock">
                  <Package className="h-6 w-6" />
                  <span className="text-sm">Manage Stock</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/villas">
                  <Home className="h-6 w-6" />
                  <span className="text-sm">Villa Status</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/restaurant">
                  <ShoppingCart className="h-6 w-6" />
                  <span className="text-sm">Restaurant Orders</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
                <Link href="/bars">
                  <DollarSign className="h-6 w-6" />
                  <span className="text-sm">Bar Revenue</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
