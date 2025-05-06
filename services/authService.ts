"use client"

import { postData } from "./apiService"

// Types
export type LoginCredentials = {
  email: string
  password: string
}

export type RegisterData = {
  email: string
  password: string
  name: string
  mobile: string
}

// Login user
export const login = async (email: string, password: string) => {
  try {
    const response = await postData("/auth/login", { email, password })
    return response
  } catch (error) {
    console.error("Login failed:", error)
    throw error
  }
}

// Register user
export const register = async (name: string, email: string, mobile: string, password: string) => {
  try {
    const response = await postData("/auth/register", { name, email, mobile, password })
    return response
  } catch (error) {
    console.error("Registration failed:", error)
    throw error
  }
}
