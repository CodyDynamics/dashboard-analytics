/** Simulated network latency for React Query demos */
export function mockLatency<T>(data: T, ms = 220): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(data) as T), ms)
  })
}
