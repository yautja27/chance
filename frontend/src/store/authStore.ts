import { create } from 'zustand'
import api from '@/lib/api'
import type { AuthState } from '@/types'

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('chance_token'),
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true })
    try {
      // OAuth2 form-encoded
      const form = new FormData()
      form.append('username', email)
      form.append('password', password)
      const { data } = await api.post('/auth/login', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      localStorage.setItem('chance_token', data.access_token)
      set({ token: data.access_token })
      const me = await api.get('/auth/me')
      set({ user: me.data, isLoading: false })
    } catch (e) {
      set({ isLoading: false })
      throw e
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true })
    try {
      await api.post('/auth/register', { name, email, password })
      const form = new FormData()
      form.append('username', email)
      form.append('password', password)
      const { data } = await api.post('/auth/login', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      localStorage.setItem('chance_token', data.access_token)
      set({ token: data.access_token })
      const me = await api.get('/auth/me')
      set({ user: me.data, isLoading: false })
    } catch (e) {
      set({ isLoading: false })
      throw e
    }
  },

  logout: () => {
    localStorage.removeItem('chance_token')
    set({ user: null, token: null })
  },

  fetchMe: async () => {
    const token = localStorage.getItem('chance_token')
    if (!token) return
    try {
      const { data } = await api.get('/auth/me')
      set({ user: data })
    } catch {
      localStorage.removeItem('chance_token')
      set({ user: null, token: null })
    }
  },
}))
