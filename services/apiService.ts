import axios from "axios"

// Create an axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor - can be used to add auth tokens
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage or elsewhere
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor - for global error handling
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Handle specific error codes
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login or refresh token
      console.error("Authentication error")
      // Could redirect to login here
    }
    return Promise.reject(error)
  },
)

// API utilities
export const fetchData = async (url: string, params = {}) => {
  try {
    console.log('params: ', params);
    const response = await api.get(url, { params })
    return response.data
  } catch (error) {
    console.error(`Error fetching data from ${url}:`, error)
    throw error
  }
}

export const postData = async (url: string, data = {}) => {
  try {
    const response = await api.post(url, data)
    return response.data
  } catch (error) {
    console.error(`Error posting data to ${url}:`, error)
    throw error
  }
}

export const updateData = async (url: string, data = {}) => {
  try {
    const response = await api.put(url, data)
    return response.data
  } catch (error) {
    console.error(`Error updating data at ${url}:`, error)
    throw error
  }
}

export const deleteData = async (url: string) => {
  try {
    const response = await api.delete(url)
    return response.data
  } catch (error) {
    console.error(`Error deleting data at ${url}:`, error)
    throw error
  }
}

export default api
