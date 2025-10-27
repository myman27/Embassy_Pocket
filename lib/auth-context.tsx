"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  city: string
  dateOfBirth: string
  nationality: "congolese" | "foreign"
  createdAt: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  signup: (userData: Omit<User, "id" | "createdAt"> & { password: string }) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem("epocket_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
  }, [])

  const signup = async (userData: Omit<User, "id" | "createdAt"> & { password: string }) => {
    try {
      // Get existing users
      const usersJson = localStorage.getItem("epocket_users")
      const users = usersJson ? JSON.parse(usersJson) : []

      // Check if email already exists
      if (users.some((u: any) => u.email === userData.email)) {
        return false
      }

      // Create new user
      const newUser: User & { password: string } = {
        id: Math.random().toString(36).substr(2, 9),
        name: userData.name,
        email: userData.email,
        city: userData.city,
        dateOfBirth: userData.dateOfBirth,
        nationality: userData.nationality,
        password: userData.password,
        createdAt: new Date().toISOString(),
      }

      // Save to users list
      users.push(newUser)
      localStorage.setItem("epocket_users", JSON.stringify(users))

      // Set as current user (without password)
      const { password, ...userWithoutPassword } = newUser
      setUser(userWithoutPassword)
      setIsAuthenticated(true)
      localStorage.setItem("epocket_user", JSON.stringify(userWithoutPassword))

      return true
    } catch (error) {
      console.error("Signup error:", error)
      return false
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const usersJson = localStorage.getItem("epocket_users")
      const users = usersJson ? JSON.parse(usersJson) : []

      const foundUser = users.find((u: any) => u.email === email && u.password === password)

      if (foundUser) {
        const { password, ...userWithoutPassword } = foundUser
        setUser(userWithoutPassword)
        setIsAuthenticated(true)
        localStorage.setItem("epocket_user", JSON.stringify(userWithoutPassword))
        return true
      }

      return false
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("epocket_user")
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
