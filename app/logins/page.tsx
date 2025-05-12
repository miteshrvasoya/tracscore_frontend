"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { AlertCircle, Loader2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // In a real app, this would be an API call to your authentication endpoint
      // For demo purposes, we'll simulate a successful login with different roles
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock authentication logic
      if (!email || !password) {
        throw new Error("Please enter both email and password")
      }

      let userRole = "user" // Default role

      // Mock user database check
      if (email === "admin@tracscore.com" && password === "admin123") {
        userRole = "admin"
      } else if (email === "player@tracscore.com" && password === "player123") {
        userRole = "player"
      } else if (email === "user@tracscore.com" && password === "user123") {
        userRole = "user"
      } else {
        // In a real app, you would verify credentials against your database
        // For demo, we'll accept any valid email format with a password length >= 6
        if (!/\S+@\S+\.\S+/.test(email)) {
          throw new Error("Please enter a valid email address")
        }
        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters long")
        }
      }

      // Store user info in localStorage (in a real app, you'd use secure HTTP-only cookies or a token-based approach)
      localStorage.setItem(
        "user",
        JSON.stringify({
          email,
          role: userRole,
          name: email.split("@")[0],
          isLoggedIn: true,
        }),
      )

      // Redirect based on role
      if (userRole === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/dashboard")
      }
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container flex items-center justify-center min-h-screen py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold tracking-tight text-center">Login to TracScore</CardTitle>
          <CardDescription className="text-center">Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <form onSubmit={handleLogin}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-cricket-green-600 hover:bg-cricket-green-700"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </div>
          </form>

          <div className="mt-4 text-center text-sm">
            <p>Demo Accounts:</p>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <div className="border rounded p-2">
                <p className="font-semibold">Admin</p>
                <p className="text-xs">admin@tracscore.com</p>
                <p className="text-xs">admin123</p>
              </div>
              <div className="border rounded p-2">
                <p className="font-semibold">Player</p>
                <p className="text-xs">player@tracscore.com</p>
                <p className="text-xs">player123</p>
              </div>
              <div className="border rounded p-2">
                <p className="font-semibold">User</p>
                <p className="text-xs">user@tracscore.com</p>
                <p className="text-xs">user123</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary hover:underline">
              Register
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
