import axios from 'axios'
import { env } from '@/shared/config/env'

export const apiClient = axios.create({ baseURL: env.apiUrl })

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
