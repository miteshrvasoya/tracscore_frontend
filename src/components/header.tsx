"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import { useAuth } from "@/components/auth-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Home, Trophy, Users, User, LogOut, LogIn, UserPlus, Settings, Shield, Menu } from "lucide-react"
import { useState, useEffect } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { usePathname } from "next/navigation"

export function Header() {
  const { user, login, logout, isAuthenticated, isAdmin, isPlayer } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Force re-render when pathname changes to ensure header updates
  useEffect(() => {
    // This effect runs when pathname changes, ensuring the header updates
    
  }, [pathname, user?.lastUpdated])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-cricket-green-600" />
            <span className="font-bold text-xl">TracScore</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className="transition-colors hover:text-foreground/80">
              Home
            </Link>
            <Link href="/matches" className="transition-colors hover:text-foreground/80">
              Matches
            </Link>
            <Link href="/tournaments" className="transition-colors hover:text-foreground/80">
              Tournaments
            </Link>
            <Link href="/teams" className="transition-colors hover:text-foreground/80">
              Teams
            </Link>
            <Link href="/players" className="transition-colors hover:text-foreground/80">
              Players
            </Link>
            {isAdmin && (
              <Link href="/admin/dashboard" className="transition-colors hover:text-foreground/80">
                Admin
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ModeToggle />

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-4 py-4">
                <Link href="/" className="flex items-center gap-2 py-2" onClick={() => setIsOpen(false)}>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </Link>
                <Link href="/matches" className="flex items-center gap-2 py-2" onClick={() => setIsOpen(false)}>
                  <Trophy className="h-4 w-4" />
                  <span>Matches</span>
                </Link>
                <Link href="/tournaments" className="flex items-center gap-2 py-2" onClick={() => setIsOpen(false)}>
                  <Trophy className="h-4 w-4" />
                  <span>Tournaments</span>
                </Link>
                <Link href="/teams" className="flex items-center gap-2 py-2" onClick={() => setIsOpen(false)}>
                  <Users className="h-4 w-4" />
                  <span>Teams</span>
                </Link>
                <Link href="/players" className="flex items-center gap-2 py-2" onClick={() => setIsOpen(false)}>
                  <User className="h-4 w-4" />
                  <span>Players</span>
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin/dashboard"
                    className="flex items-center gap-2 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Shield className="h-4 w-4" />
                    <span>Admin</span>
                  </Link>
                )}
                {isAuthenticated ? (
                  <>
                    {isPlayer && (
                      <Link
                        href={`/profile/${user?.id || user?.name?.toLowerCase().replace(/\s+/g, "-")}`}
                        className="flex items-center gap-2 py-2"
                        onClick={() => setIsOpen(false)}
                      >
                        <User className="h-4 w-4" />
                        <span>My Profile</span>
                      </Link>
                    )}
                    <button
                      className="flex items-center gap-2 py-2 text-red-500"
                      onClick={() => {
                        logout()
                        setIsOpen(false)
                      }}
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="flex items-center gap-2 py-2" onClick={() => setIsOpen(false)}>
                      <LogIn className="h-4 w-4" />
                      <span>Login</span>
                    </Link>
                    <Link href="/register" className="flex items-center gap-2 py-2" onClick={() => setIsOpen(false)}>
                      <UserPlus className="h-4 w-4" />
                      <span>Register</span>
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop User Menu */}
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="hidden md:flex">
                  <User className="mr-2 h-4 w-4" />
                  {user?.name || "Account"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {user?.name}
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin/dashboard">
                      <Shield className="mr-2 h-4 w-4" />
                      Admin Dashboard
                    </Link>
                  </DropdownMenuItem>
                )}
                {isPlayer && (
                  <DropdownMenuItem asChild>
                    <Link href={`/profile/${user?.id || user?.name?.toLowerCase().replace(/\s+/g, "-")}`}>
                      <User className="mr-2 h-4 w-4" />
                      My Profile
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link href="/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-500">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Button variant="outline" asChild>
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Link>
              </Button>
              <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
                <Link href="/register">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Register
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
