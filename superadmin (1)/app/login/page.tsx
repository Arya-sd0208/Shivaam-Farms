"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Leaf } from "lucide-react"

// Mock user data for authentication
const users = [
  { id: 1, email: "piyush@farm.com", password: "admin123", name: "Piyush K", role: "SuperAdmin" },
  { id: 2, email: "shadab@farm.com", password: "admin123", name: "Shadab S", role: "Admin" },
  { id: 3, email: "arya@farm.com", password: "admin123", name: "Arya D", role: "Restaurant Head" },
  { id: 4, email: "sanika@farm.com", password: "admin123", name: "Sanika D", role: "Bar Head" },
  { id: 5, email: "archit@farm.com", password: "admin123", name: "Archit D", role: "Villa Head" },
  { id: 6, email: "viewer@farm.com", password: "viewer123", name: "John Viewer", role: "Viewer" },
]

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = users.find((u) => u.email === email && u.password === password && u.role === role)

    if (user) {
      // Store user data in localStorage
      localStorage.setItem("currentUser", JSON.stringify(user))
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true")
      }
      router.push("/dashboard")
    } else {
      setError("Invalid email, password, or role")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0">
        <CardHeader className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="bg-green-600 p-2 rounded-xl">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-green-800">Shivaam Farms</h1>
          </div>
          <CardTitle className="text-xl text-gray-800">Welcome Back</CardTitle>
          <CardDescription>Sign in to your admin dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={role} onValueChange={setRole} required>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SuperAdmin">Super Admin</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Villa Head">Villa Head</SelectItem>
                  <SelectItem value="Bar Head">Bar Head</SelectItem>
                  <SelectItem value="Restaurant Head">Restaurant Head</SelectItem>
                  <SelectItem value="Stock Manager">Stock Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              />
              <Label htmlFor="remember" className="text-sm">
                Remember me
              </Label>
            </div>
            {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded-lg">{error}</div>}
            <Button
              type="submit"
              className="w-full h-11 bg-green-600 hover:bg-green-700 transition-colors"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">Demo Credentials:</p>
            <p className="text-xs text-gray-500 mt-1">
              SuperAdmin: piyush@farm.com / admin123
              <br />
              Admin: shadab@farm.com / admin123
              <br />
              Viewer: viewer@farm.com / viewer123
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
