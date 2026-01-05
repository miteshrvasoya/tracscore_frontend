"use client"

import { createContext, use, useContext, useEffect, useState, type ReactNode } from "react"
import { useRouter, usePathname } from "next/navigation"

type User = {
  email: string
  name: string
  role: "admin" | "player" | "user"
  isLoggedIn: boolean
  playerPosition?: string
  teamName?: string
  id?: string // Added player ID for profile matching
  lastUpdated?: number
}

type AuthContextType = {
  user: User | null
  login: (userData: User) => void
  logout: () => void
  isAdmin: boolean
  isPlayer: boolean
  isUser: boolean
  isAuthenticated: boolean
  isOwnProfile: (profileId: string) => boolean
  forceRefresh: () => void
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAdmin: false,
  isPlayer: false,
  isUser: false,
  isAuthenticated: false,
  isOwnProfile: () => false,
  forceRefresh: () => {},
})

export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem("user")
    console.log('storedUser: ', storedUser);
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser) as User;

        console.log("Parsed user data:", userData)

        userData.isLoggedIn = true // Ensure isLoggedIn is set to true
        // Check if the user is logged in
        
        setUser(userData)
      } catch (error) {
        console.error("Failed to parse user data:", error)
        localStorage.removeItem("user")
      }
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      // Only restrict access to admin pages
      const isAdminRoute = pathname.startsWith("/admin")
      const isAuthRoute = pathname === "/login" || pathname === "/register" || pathname === "/forgot-password"
      console.log('isAuthRoute: ', isAuthRoute);

       console.log("isAdminRoute: ", isAdminRoute);

      // Check if trying to access private profile without being the correct player
      const isProfileRoute = pathname.startsWith("/profile/")
      const profileId = isProfileRoute ? pathname.split("/profile/")[1] : null
      const isOwnProfileRoute = profileId && user?.isLoggedIn && user.role === "player" && isOwnProfile(profileId)

      console.log("isProfileRoute: ", isProfileRoute);

      console.log("user?.isLoggedIn: ", user?.isLoggedIn);

      console.log('user: ', user);
      console.log('user.role: ', user?.role);
      if (isAdminRoute && (!user?.isLoggedIn || user.role !== "admin")) {
        // Redirect to login if trying to access admin pages without admin rights
        console.log("Redirecting to login from admin route")
        router.push("/login")
      } else if (user?.isLoggedIn && isAuthRoute) {
        console.log("Redirecting to dashboard or profile from auth route")
        // Redirect based on role if already logged in and trying to access auth pages
        if (user.role === "admin") {
          router.push("/admin/dashboard")
        } else if (user.role === "player") {
          router.push(`/profile/${user.id || user.name.toLowerCase().replace(/\s+/g, "-")}`)
        } else {
          router.push("/")
        }
      }
    }
  }, [user, loading, pathname, router])

  const login = (userData: User) => {
    console.log("Logging in user:", userData)
    // Add player ID if not provided
    if (userData.role === "player" && !userData.id) {
      userData.id = userData.name.toLowerCase().replace(/\s+/g, "-")
    }

    // Set user state immediately
    setUser({ ...userData, isLoggedIn: true })

    // Store in localStorage for persistence
    localStorage.setItem("user", JSON.stringify({ ...userData, isLoggedIn: true }))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    router.push("/login")
  }

  // Function to check if the current user is viewing their own profile
  const isOwnProfile = (profileId: string) => {
    if (!user || user.role !== "player") return false

    const userId = user.id || user.name.toLowerCase().replace(/\s+/g, "-")
    return userId === profileId
  }

  const forceRefresh = () => {
    // Force a re-render by updating a timestamp
    setUser((currentUser) => (currentUser ? { ...currentUser, lastUpdated: Date.now() } : null))
  }

  const isAdmin = user?.role === "admin"
  const isPlayer = user?.role === "player"
  const isUser = user?.role === "user"
  const isAuthenticated = user?.isLoggedIn || false

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAdmin,
        isPlayer,
        isUser,
        isAuthenticated,
        isOwnProfile,
        forceRefresh,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  )
}
