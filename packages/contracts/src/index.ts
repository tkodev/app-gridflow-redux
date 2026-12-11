/** Public health response. Readiness is reported separately from liveness. */
export type HealthResponse = {
  service: 'api' | 'worker'
  status: 'ok'
  version: string
}

/** Existing planning profile, independent of provider authorization. */
export type PlanningAccount = {
  id: string
  username: string
  display_name: string | null
  grid_ratio: 'square' | 'portrait'
}
