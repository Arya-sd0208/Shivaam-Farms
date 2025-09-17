"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wine, TrendingUp, Clock, DollarSign, Search, Plus, Edit, Check, X } from "lucide-react"

// Mock data for beverages
const beverages = [
  { id: 1, name: "Mojito", category: "Cocktail", price: 700, availableQty: 30, status: "Available" },
  { id: 2, name: "Orange Juice", category: "Fresh", price: 505, availableQty: 50, status: "Available" },
  { id: 3, name: "Classic Beer", category: "Beer", price: 300, availableQty: 60, status: "Available" },
  { id: 4, name: "Whiskey Sour", category: "Cocktail", price: 805, availableQty: 25, status: "Available" },
  { id: 5, name: "Red Wine", category: "Wine", price: 200, availableQty: 15, status: "Available" },
  { id: 6, name: "Espresso Martini", category: "Cocktail", price: 500, availableQty: 8, status: "Low Stock" },
  { id: 7, name: "Craft IPA", category: "Beer", price: 405, availableQty: 0, status: "Out of Stock" },
  { id: 8, name: "Virgin Mojito", category: "Mocktail", price: 600, availableQty: 35, status: "Available" },
  { id: 9, name: "Margarita", category: "Cocktail", price: 675, availableQty: 20, status: "Available" },
  { id: 10, name: "Apple Juice", category: "Fresh", price: 370, availableQty: 40, status: "Available" },
]

// Mock data for orders
const orders = [
  {
    id: 1,
    orderId: "BAR-001",
    customer: "Mike Brown",
    beverage: "Mojito",
    quantity: 2,
    status: "Completed",
    total: 12.0,
    time: "7:30 PM",
  },
  {
    id: 2,
    orderId: "BAR-002",
    customer: "Sarah Lee",
    beverage: "Orange Juice",
    quantity: 3,
    status: "Pending",
    total: 10.5,
    time: "7:45 PM",
  },
  {
    id: 3,
    orderId: "BAR-003",
    customer: "Tom Wilson",
    beverage: "Classic Beer",
    quantity: 1,
    status: "Completed",
    total: 4.0,
    time: "8:00 PM",
  },
  {
    id: 4,
    orderId: "BAR-004",
    customer: "Lisa Davis",
    beverage: "Red Wine",
    quantity: 2,
    status: "Preparing",
    total: 24.0,
    time: "8:15 PM",
  },
  {
    id: 5,
    orderId: "BAR-005",
    customer: "James Miller",
    beverage: "Whiskey Sour",
    quantity: 1,
    status: "Pending",
    total: 8.5,
    time: "8:30 PM",
  },
]

export default function BarsPage() {
  const [beverageSearchTerm, setBeverageSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [orderSearchTerm, setOrderSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredBeverages = beverages.filter((beverage) => {
    const matchesSearch = beverage.name.toLowerCase().includes(beverageSearchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || beverage.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
      order.beverage.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
      order.orderId.toLowerCase().includes(orderSearchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalBeverages = beverages.length
  const ordersToday = orders.length
  const pendingOrders = orders.filter((o) => o.status === "Pending").length
  const revenue = orders.filter((o) => o.status === "Completed").reduce((sum, order) => sum + order.total, 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Available":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Available</Badge>
      case "Low Stock":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">Low Stock</Badge>
      case "Out of Stock":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Out of Stock</Badge>
      case "Completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Completed</Badge>
      case "Pending":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">Pending</Badge>
      case "Preparing":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Preparing</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "Cocktail":
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">Cocktail</Badge>
      case "Beer":
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Beer</Badge>
      case "Wine":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Wine</Badge>
      case "Fresh":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Fresh</Badge>
      case "Mocktail":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Mocktail</Badge>
      default:
        return <Badge variant="outline">{category}</Badge>
    }
  }

  const handleOrderStatusChange = (orderId: string, newStatus: string) => {
    // In a real app, this would update the backend
    console.log(`Updating order ${orderId} to ${newStatus}`)
  }

  return (
    <DashboardLayout title="Bars Management" allowedRoles={["SuperAdmin", "Admin", "Bar Head"]}>
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Total Beverages</CardTitle>
              <Wine className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900">{totalBeverages}</div>
              <p className="text-xs text-purple-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Drinks available
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Orders Today</CardTitle>
              <Clock className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900">{ordersToday}</div>
              <p className="text-xs text-blue-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Total orders received
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-orange-50 to-orange-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">Pending Orders</CardTitle>
              <Clock className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-900">{pendingOrders}</div>
              <p className="text-xs text-orange-600 mt-1">
                <Clock className="inline h-3 w-3 mr-1" />
                Need attention
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Revenue</CardTitle>
              <DollarSign className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900">Rs.{revenue.toFixed(2)}</div>
              <p className="text-xs text-green-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Today's earnings
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for Beverages and Orders */}
        <Tabs defaultValue="beverages" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="beverages">Beverages Menu</TabsTrigger>
            <TabsTrigger value="orders">Orders Management</TabsTrigger>
          </TabsList>

          {/* Beverages Tab */}
          <TabsContent value="beverages">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                  <div>
                    <CardTitle>Beverages Menu</CardTitle>
                    <CardDescription>Manage your bar beverages and stock levels</CardDescription>
                  </div>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Beverage
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search beverages..."
                      value={beverageSearchTerm}
                      onChange={(e) => setBeverageSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Cocktail">Cocktail</SelectItem>
                      <SelectItem value="Beer">Beer</SelectItem>
                      <SelectItem value="Wine">Wine</SelectItem>
                      <SelectItem value="Fresh">Fresh Juice</SelectItem>
                      <SelectItem value="Mocktail">Mocktail</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Table */}
                <div className="rounded-lg border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-semibold">Beverage Name</TableHead>
                        <TableHead className="font-semibold">Category</TableHead>
                        <TableHead className="font-semibold">Price (Rs.)</TableHead>
                        <TableHead className="font-semibold">Available Qty</TableHead>
                        <TableHead className="font-semibold">Status</TableHead>
                        <TableHead className="font-semibold text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBeverages.map((beverage) => (
                        <TableRow key={beverage.id} className="hover:bg-gray-50 transition-colors">
                          <TableCell className="font-medium">{beverage.name}</TableCell>
                          <TableCell>{getCategoryBadge(beverage.category)}</TableCell>
                          <TableCell className="font-medium">Rs.{beverage.price.toFixed(2)}</TableCell>
                          <TableCell className="font-medium">{beverage.availableQty}</TableCell>
                          <TableCell>{getStatusBadge(beverage.status)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-2">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                  <div>
                    <CardTitle>Orders Management</CardTitle>
                    <CardDescription>Track and manage bar orders</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search orders..."
                      value={orderSearchTerm}
                      onChange={(e) => setOrderSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Preparing">Preparing</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Table */}
                <div className="rounded-lg border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-semibold">Order ID</TableHead>
                        <TableHead className="font-semibold">Customer</TableHead>
                        <TableHead className="font-semibold">Beverage</TableHead>
                        <TableHead className="font-semibold">Quantity</TableHead>
                        <TableHead className="font-semibold">Status</TableHead>
                        <TableHead className="font-semibold">Total (Rs.)</TableHead>
                        <TableHead className="font-semibold">Time</TableHead>
                        <TableHead className="font-semibold text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredOrders.map((order) => (
                        <TableRow key={order.id} className="hover:bg-gray-50 transition-colors">
                          <TableCell className="font-medium">{order.orderId}</TableCell>
                          <TableCell>{order.customer}</TableCell>
                          <TableCell>{order.beverage}</TableCell>
                          <TableCell className="font-medium">{order.quantity}</TableCell>
                          <TableCell>{getStatusBadge(order.status)}</TableCell>
                          <TableCell className="font-medium">${order.total.toFixed(2)}</TableCell>
                          <TableCell className="text-sm text-gray-600">{order.time}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-2">
                              {order.status === "Pending" && (
                                <>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 text-green-600 hover:text-green-700"
                                    onClick={() => handleOrderStatusChange(order.orderId, "Completed")}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                                    onClick={() => handleOrderStatusChange(order.orderId, "Cancelled")}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
