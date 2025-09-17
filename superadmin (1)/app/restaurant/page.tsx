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
import { UtensilsCrossed, TrendingUp, Clock, DollarSign, Search, Plus, Edit, Check, X } from "lucide-react"

// Mock data for dishes
const dishes = [
  { id: 1, name: "Margherita Pizza", category: "Pizza", price: 299, availableQty: 20, status: "Available" },
  { id: 2, name: "Cheeseburger", category: "Burger", price: 205, availableQty: 15, status: "Available" },
  { id: 3, name: "Spaghetti Carbonara", category: "Pasta", price: 1175, availableQty: 10, status: "Available" },
  { id: 4, name: "Caesar Salad", category: "Salad", price: 805, availableQty: 25, status: "Available" },
  { id: 5, name: "Chocolate Cake", category: "Dessert", price: 699, availableQty: 12, status: "Available" },
  { id: 6, name: "Grilled Chicken", category: "Main Course", price: 199, availableQty: 8, status: "Low Stock" },
  { id: 7, name: "Fish Tacos", category: "Mexican", price: 535, availableQty: 0, status: "Out of Stock" },
  { id: 8, name: "Vegetable Stir Fry", category: "Vegetarian", price: 999, availableQty: 18, status: "Available" },
]

// Mock data for orders
const orders = [
  {
    id: 1,
    orderId: "REST-001",
    customer: "John Doe",
    dish: "Margherita Pizza",
    quantity: 2,
    status: "Completed",
    total: 25.98,
    time: "2:30 PM",
  },
  {
    id: 2,
    orderId: "REST-002",
    customer: "Jane Smith",
    dish: "Cheeseburger",
    quantity: 1,
    status: "Pending",
    total: 10.5,
    time: "2:45 PM",
  },
  {
    id: 3,
    orderId: "REST-003",
    customer: "Emily Davis",
    dish: "Caesar Salad",
    quantity: 1,
    status: "Pending",
    total: 8.5,
    time: "3:00 PM",
  },
  {
    id: 4,
    orderId: "REST-004",
    customer: "Mike Brown",
    dish: "Spaghetti Carbonara",
    quantity: 2,
    status: "Completed",
    total: 23.5,
    time: "3:15 PM",
  },
  {
    id: 5,
    orderId: "REST-005",
    customer: "Sarah Wilson",
    dish: "Chocolate Cake",
    quantity: 1,
    status: "Preparing",
    total: 6.99,
    time: "3:30 PM",
  },
]

export default function RestaurantPage() {
  const [dishSearchTerm, setDishSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [orderSearchTerm, setOrderSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredDishes = dishes.filter((dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(dishSearchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || dish.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
      order.dish.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
      order.orderId.toLowerCase().includes(orderSearchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalDishes = dishes.length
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

  const handleOrderStatusChange = (orderId: string, newStatus: string) => {
    // In a real app, this would update the backend
    console.log(`Updating order ${orderId} to ${newStatus}`)
  }

  return (
    <DashboardLayout title="Restaurant Management" allowedRoles={["SuperAdmin", "Admin", "Restaurant Head"]}>
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Dishes</CardTitle>
              <UtensilsCrossed className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900">{totalDishes}</div>
              <p className="text-xs text-blue-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Menu items available
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Orders Today</CardTitle>
              <Clock className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900">{ordersToday}</div>
              <p className="text-xs text-green-600 mt-1">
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

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Revenue</CardTitle>
              <DollarSign className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900">Rs.{revenue.toFixed(2)}</div>
              <p className="text-xs text-purple-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Today's earnings
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for Dishes and Orders */}
        <Tabs defaultValue="dishes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="dishes">Dishes Menu</TabsTrigger>
            <TabsTrigger value="orders">Orders Management</TabsTrigger>
          </TabsList>

          {/* Dishes Tab */}
          <TabsContent value="dishes">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                  <div>
                    <CardTitle>Menu Management</CardTitle>
                    <CardDescription>Manage your restaurant dishes and availability</CardDescription>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Dish
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search dishes..."
                      value={dishSearchTerm}
                      onChange={(e) => setDishSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Pizza">Pizza</SelectItem>
                      <SelectItem value="Burger">Burger</SelectItem>
                      <SelectItem value="Pasta">Pasta</SelectItem>
                      <SelectItem value="Salad">Salad</SelectItem>
                      <SelectItem value="Dessert">Dessert</SelectItem>
                      <SelectItem value="Main Course">Main Course</SelectItem>
                      <SelectItem value="Mexican">Mexican</SelectItem>
                      <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Table */}
                <div className="rounded-lg border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-semibold">Dish Name</TableHead>
                        <TableHead className="font-semibold">Category</TableHead>
                        <TableHead className="font-semibold">Price (Rs.)</TableHead>
                        <TableHead className="font-semibold">Available Qty</TableHead>
                        <TableHead className="font-semibold">Status</TableHead>
                        <TableHead className="font-semibold text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredDishes.map((dish) => (
                        <TableRow key={dish.id} className="hover:bg-gray-50 transition-colors">
                          <TableCell className="font-medium">{dish.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{dish.category}</Badge>
                          </TableCell>
                          <TableCell className="font-medium">Rs.{dish.price.toFixed(2)}</TableCell>
                          <TableCell className="font-medium">{dish.availableQty}</TableCell>
                          <TableCell>{getStatusBadge(dish.status)}</TableCell>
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
                    <CardDescription>Track and manage restaurant orders</CardDescription>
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
                        <TableHead className="font-semibold">Dish</TableHead>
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
                          <TableCell>{order.dish}</TableCell>
                          <TableCell className="font-medium">{order.quantity}</TableCell>
                          <TableCell>{getStatusBadge(order.status)}</TableCell>
                          <TableCell className="font-medium">Rs.{order.total.toFixed(2)}</TableCell>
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
