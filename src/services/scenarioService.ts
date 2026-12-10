import { mockRisks, mockScenarios } from '../mocks/scenarios'
import type { Scenario } from '../types/project'
import type { Risk } from '../types/simulation'
import { api, delay, USE_MOCK } from './api'

export const scenarioService = {
  async getAll(): Promise<Scenario[]> {
    if (USE_MOCK) {
      await delay()
      return mockScenarios
    }
    const { data } = await api.get<Scenario[]>('/scenarios')
    return data
  },

  async getById(id: string): Promise<Scenario> {
    if (USE_MOCK) {
      await delay()
      const found = mockScenarios.find((s) => s.id === id)
      if (!found) throw new Error('Scénario introuvable')
      return found
    }
    const { data } = await api.get<Scenario>(`/scenarios/${id}`)
    return data
  },

  async getRisks(scenarioId: string): Promise<Risk[]> {
    if (USE_MOCK) {
      await delay()
      return mockRisks[scenarioId] ?? []
    }
    const { data } = await api.get<Risk[]>(`/scenarios/${scenarioId}/risks`)
    return data
  },
}