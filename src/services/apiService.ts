import axios from "axios"

// Create an axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})
/**
 * Request interceptor - add auth tokens and user data to payload
 */
api.interceptors.request.use(
  (config) => {
    // Get token and user_id from localStorage or elsewhere
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("user_id")
    const userData = localStorage.getItem("user")
    const otherData = localStorage.getItem("other_data") // adjust as needed

    let userDataParsed = userData ? JSON.parse(userData) : null;

    // Add Authorization header if token exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // For POST, PUT, PATCH requests, inject user_id and other data into payload
    if (
      config.method &&
      ["post", "put", "patch"].includes(config.method.toLowerCase())
    ) {
      if (typeof config.data === "object" && config.data !== null) {
        config.data = {
          ...config.data,
          user_id: userId,
          player_id: userDataParsed?.player_id,
          other_data: otherData,
        }
      }
    }

    // For GET requests, inject user_id and other data into params
    if (config.method && config.method.toLowerCase() === "get") {
      config.params = {
        ...config.params,
        user_id: userId,
        other_data: otherData,
      }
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
