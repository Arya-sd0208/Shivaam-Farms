"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar } from "@/components/ui/calendar"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import {
  LayoutDashboard,
  Users,
  DollarSign,
  CalendarIcon,
  Package,
  Settings,
  Wine,
  TrendingUp,
  Clock,
  AlertCircle,
  Plus,
  Edit,
  Trash2,
} from "lucide-react"

// Sample data
const revenueData = [
  { month: "Jan", revenue: 45000, expenses: 32000, profit: 13000 },
  { month: "Feb", revenue: 52000, expenses: 35000, profit: 17000 },
  { month: "Mar", revenue: 48000, expenses: 33000, profit: 15000 },
  { month: "Apr", revenue: 61000, expenses: 38000, profit: 23000 },
  { month: "May", revenue: 55000, expenses: 36000, profit: 19000 },
  { month: "Jun", revenue: 67000, expenses: 41000, profit: 26000 },
]

const staffData = [
  { id: 1, name: "Sarah Johnson", role: "Head Bartender", status: "Active", shift: "Evening" },
  { id: 2, name: "Mike Chen", role: "Bartender", status: "Active", shift: "Night" },
  { id: 3, name: "Emma Davis", role: "Server", status: "Active", shift: "Evening" },
  { id: 4, name: "James Wilson", role: "Barback", status: "Off Duty", shift: "Night" },
  { id: 5, name: "Lisa Brown", role: "Bar Manager", status: "Active", shift: "Full Day" },
]

const bookingsData = [
  { id: 1, customer: "John Smith", time: "8:00 PM", guests: 4, status: "Confirmed" },
  { id: 2, customer: "Alice Johnson", time: "8:30 PM", guests: 2, status: "Confirmed" },
  { id: 3, customer: "Bob Wilson", time: "9:00 PM", guests: 6, status: "Pending" },
  { id: 4, customer: "Carol Davis", time: "9:30 PM", guests: 3, status: "Confirmed" },
]

const stockData = [
  {
    category: "Spirits",
    items: [
      { name: "Vodka", quantity: 24, unit: "bottles", status: "Good" },
      { name: "Whiskey", quantity: 8, unit: "bottles", status: "Low" },
      { name: "Gin", quantity: 18, unit: "bottles", status: "Good" },
      { name: "Rum", quantity: 12, unit: "bottles", status: "Good" },
    ],
  },
  {
    category: "Wine & Beer",
    items: [
      { name: "Red Wine", quantity: 36, unit: "bottles", status: "Good" },
      { name: "White Wine", quantity: 28, unit: "bottles", status: "Good" },
      { name: "Craft Beer", quantity: 48, unit: "bottles", status: "Low" },
      { name: "Draft Beer", quantity: 6, unit: "kegs", status: "Good" },
    ],
  },
  {
    category: "Bar Supplies",
    items: [
      { name: "Cocktail Glasses", quantity: 85, unit: "pieces", status: "Good" },
      { name: "Beer Mugs", quantity: 32, unit: "pieces", status: "Low" },
      { name: "Bar Towels", quantity: 24, unit: "pieces", status: "Good" },
      { name: "Cocktail Napkins", quantity: 500, unit: "pieces", status: "Good" },
    ],
  },
]

export default function BarDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  const Sidebar = () => (
    <div className="w-64 bg-sidebar border-r border-sidebar-border h-screen p-6">
      <div className="flex items-center gap-2 mb-8">
        <Wine className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold text-sidebar-foreground">BarPro</h1>
      </div>

      <nav className="space-y-2">
        {[
          { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
          { id: "staff", label: "Staff", icon: Users },
          { id: "finance", label: "Finance", icon: DollarSign },
          { id: "booking", label: "Booking", icon: CalendarIcon },
          { id: "stock", label: "Stock", icon: Package },
          { id: "settings", label: "Settings", icon: Settings },
        ].map((item) => (
          <Button
            key={item.id}
            variant={activeTab === item.id ? "default" : "ghost"}
            className="w-full justify-start gap-2"
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </nav>
    </div>
  )

  const DashboardOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reservations</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +15% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs.67,000</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">3 on duty now</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Status</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground">
              <AlertCircle className="inline h-3 w-3 mr-1" />2 items low stock
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue, expenses, and profit</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="var(--color-chart-1)" />
                <Bar dataKey="expenses" fill="var(--color-chart-2)" />
                <Bar dataKey="profit" fill="var(--color-chart-3)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tonight's Reservations</CardTitle>
            <CardDescription>Upcoming table reservations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookingsData.slice(0, 4).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{booking.customer}</p>
                    <p className="text-sm text-muted-foreground">{booking.guests} guests</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{booking.time}</p>
                    <Badge variant={booking.status === "Confirmed" ? "default" : "secondary"}>{booking.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const StaffSection = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Staff Management</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Staff
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Staff</CardTitle>
          <CardDescription>Manage your bar staff and their schedules</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staffData.map((staff) => (
                <TableRow key={staff.id}>
                  <TableCell className="font-medium">{staff.name}</TableCell>
                  <TableCell>{staff.role}</TableCell>
                  <TableCell>
                    <Badge variant={staff.status === "Active" ? "default" : "secondary"}>{staff.status}</Badge>
                  </TableCell>
                  <TableCell>{staff.shift}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )

  const FinanceSection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Financial Overview</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-chart-1)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>Monthly expenses analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="expenses" fill="var(--color-chart-2)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profit Analysis</CardTitle>
          <CardDescription>Monthly profit margins</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="profit" stroke="var(--color-chart-3)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )

  const BookingSection = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Reservation Management</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Reservation
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Calendar View</CardTitle>
            <CardDescription>Select a date to view table reservations</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md border" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tonight's Reservations</CardTitle>
            <CardDescription>Current table reservations for selected date</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookingsData.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{booking.customer}</p>
                    <p className="text-sm text-muted-foreground">
                      <Clock className="inline h-3 w-3 mr-1" />
                      {booking.time} • {booking.guests} guests
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={booking.status === "Confirmed" ? "default" : "secondary"}>{booking.status}</Badge>
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const StockSection = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Stock Management</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Item
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {stockData.map((category) => (
          <Card key={category.category}>
            <CardHeader>
              <CardTitle>{category.category}</CardTitle>
              <CardDescription>Current inventory levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {category.items.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.name}</span>
                      <Badge variant={item.status === "Good" ? "default" : "destructive"}>{item.status}</Badge>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>
                        {item.quantity} {item.unit}
                      </span>
                      <span>{item.status === "Good" ? "In Stock" : "Low Stock"}</span>
                    </div>
                    <Progress value={item.status === "Good" ? 75 : 25} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const SettingsSection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Bar Information</CardTitle>
            <CardDescription>Basic bar details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Bar Name</label>
              <input className="w-full mt-1 p-2 border rounded-md" defaultValue="BarPro" />
            </div>
            <div>
              <label className="text-sm font-medium">Address</label>
              <input className="w-full mt-1 p-2 border rounded-md" defaultValue="123 Main Street, City" />
            </div>
            <div>
              <label className="text-sm font-medium">Phone</label>
              <input className="w-full mt-1 p-2 border rounded-md" defaultValue="+1 (555) 123-4567" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Operating Hours</CardTitle>
            <CardDescription>Set your bar operating hours</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Opening Time</label>
                <input type="time" className="w-full mt-1 p-2 border rounded-md" defaultValue="17:00" />
              </div>
              <div>
                <label className="text-sm font-medium">Closing Time</label>
                <input type="time" className="w-full mt-1 p-2 border rounded-md" defaultValue="02:00" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Closed Days</label>
              <div className="flex gap-2 mt-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <Button key={day} variant="outline" size="sm">
                    {day}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />
      case "staff":
        return <StaffSection />
      case "finance":
        return <FinanceSection />
      case "booking":
        return <BookingSection />
      case "stock":
        return <StockSection />
      case "settings":
        return <SettingsSection />
      default:
        return <DashboardOverview />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-8">{renderContent()}</div>
      </main>
    </div>
  )
}
