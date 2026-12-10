import type { AuthResult } from '../types/auth'
import { api, delay, USE_MOCK } from './api'

export const authService = {
  async login(email: string, password: string): Promise<AuthResult> {
    if (USE_MOCK) {
      await delay(400)
      if (!email || !password) {
        throw new Error('Email et mot de passe obligatoires')
      }
      const name = email.split('@')[0]
      return {
        token: 'mock-token',
        user: { name: name.charAt(0).toUpperCase() + name.slice(1), email },
      }
    }
    // Contrat à convenir avec le backend : POST /auth/login -> { token, user }
    const { data } = await api.post<AuthResult>('/auth/login', { email, password })
    return data
  },
}