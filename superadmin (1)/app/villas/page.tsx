"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Home, TrendingUp, DollarSign, Search, Plus, Edit, Eye, MapPin } from "lucide-react"

// Mock data for villas
const villas = [
  {
    id: 1,
    name: "Rosewood Villa",
    type: "Deluxe",
    status: "Occupied",
    rent: 1500,
    tenant: "John Smith",
    location: "North Wing",
    amenities: ["Pool", "Garden", "Parking"],
  },
  {
    id: 2,
    name: "Palm Retreat",
    type: "Standard",
    status: "Vacant",
    rent: 800,
    tenant: null,
    location: "South Wing",
    amenities: ["Garden", "Parking"],
  },
  {
    id: 3,
    name: "Lakeview Home",
    type: "Premium",
    status: "Occupied",
    rent: 2000,
    tenant: "Emily Davis",
    location: "Lakeside",
    amenities: ["Lake View", "Pool", "Garden", "Parking"],
  },
  {
    id: 4,
    name: "Sunset Villa",
    type: "Deluxe",
    status: "Occupied",
    rent: 1600,
    tenant: "Michael Brown",
    location: "West Wing",
    amenities: ["Pool", "Garden", "Parking", "Gym"],
  },
  {
    id: 5,
    name: "Garden Cottage",
    type: "Standard",
    status: "Vacant",
    rent: 750,
    tenant: null,
    location: "East Wing",
    amenities: ["Garden", "Parking"],
  },
  {
    id: 6,
    name: "Mountain View",
    type: "Premium",
    status: "Occupied",
    rent: 1800,
    tenant: "Sarah Wilson",
    location: "North Wing",
    amenities: ["Mountain View", "Pool", "Garden", "Parking"],
  },
  {
    id: 7,
    name: "Riverside Villa",
    type: "Premium",
    status: "Vacant",
    rent: 1900,
    tenant: null,
    location: "Riverside",
    amenities: ["River View", "Pool", "Garden", "Parking"],
  },
  {
    id: 8,
    name: "Cozy Cabin",
    type: "Standard",
    status: "Occupied",
    rent: 700,
    tenant: "David Lee",
    location: "Forest Area",
    amenities: ["Garden", "Parking"],
  },
]

export default function VillasPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredVillas = villas.filter((villa) => {
    const matchesSearch = villa.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || villa.type === typeFilter
    const matchesStatus = statusFilter === "all" || villa.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const totalVillas = villas.length
  const occupied = villas.filter((v) => v.status === "Occupied").length
  const vacant = villas.filter((v) => v.status === "Vacant").length
  const monthlyRevenue = villas.filter((v) => v.status === "Occupied").reduce((sum, villa) => sum + villa.rent, 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Occupied":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Occupied</Badge>
      case "Vacant":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">Vacant</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Premium":
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">Premium</Badge>
      case "Deluxe":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Deluxe</Badge>
      case "Standard":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-200">Standard</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  return (
    <DashboardLayout title="Villas Management" allowedRoles={["SuperAdmin", "Admin", "Villa Head"]}>
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">Total Villas</CardTitle>
              <Home className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900">{totalVillas}</div>
              <p className="text-xs text-blue-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Across all locations
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Occupied</CardTitle>
              <Home className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900">{occupied}</div>
              <p className="text-xs text-green-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Currently rented
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-orange-50 to-orange-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">Vacant</CardTitle>
              <Home className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-900">{vacant}</div>
              <p className="text-xs text-orange-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Available for rent
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">Monthly Revenue</CardTitle>
              <DollarSign className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900">Rs.{monthlyRevenue.toLocaleString()}</div>
              <p className="text-xs text-purple-600 mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                From occupied villas
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Villas Table */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <div>
                <CardTitle>Villa Directory</CardTitle>
                <CardDescription>Manage villa occupancy and rental information</CardDescription>
              </div>
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Villa
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search villas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Villa Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Premium">Premium</SelectItem>
                  <SelectItem value="Deluxe">Deluxe</SelectItem>
                  <SelectItem value="Standard">Standard</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Occupied">Occupied</SelectItem>
                  <SelectItem value="Vacant">Vacant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Table */}
            <div className="rounded-lg border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold">Villa Name</TableHead>
                    <TableHead className="font-semibold">Type</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold">Rent/Month (Rs.)</TableHead>
                    <TableHead className="font-semibold">Tenant</TableHead>
                    <TableHead className="font-semibold">Location</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVillas.map((villa) => (
                    <TableRow key={villa.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          <Home className="h-4 w-4 text-gray-500" />
                          <span>{villa.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getTypeBadge(villa.type)}</TableCell>
                      <TableCell>{getStatusBadge(villa.status)}</TableCell>
                      <TableCell className="font-medium">Rs.{villa.rent.toLocaleString()}</TableCell>
                      <TableCell>
                        {villa.tenant ? (
                          <span className="text-gray-900">{villa.tenant}</span>
                        ) : (
                          <span className="text-gray-500 italic">No tenant</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span className="text-sm text-gray-600">{villa.location}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Eye className="h-4 w-4" />
                          </Button>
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

            {filteredVillas.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Home className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No villas found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Villa Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVillas.slice(0, 6).map((villa) => (
            <Card key={villa.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{villa.name}</CardTitle>
                  {getStatusBadge(villa.status)}
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{villa.location}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Type:</span>
                    {getTypeBadge(villa.type)}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Monthly Rent:</span>
                    <span className="font-semibold text-green-600">Rs.{villa.rent.toLocaleString()}</span>
                  </div>
                  {villa.tenant && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Tenant:</span>
                      <span className="font-medium">{villa.tenant}</span>
                    </div>
                  )}
                  <div className="pt-2">
                    <span className="text-sm text-gray-600 block mb-2">Amenities:</span>
                    <div className="flex flex-wrap gap-1">
                      {villa.amenities.map((amenity, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
