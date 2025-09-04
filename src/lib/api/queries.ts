import { useQuery } from '@tanstack/react-query'

import { fetcher } from './client'

interface HelloResponse {
  message: string
  timestamp: string
}

export function useHelloQuery() {
  return useQuery({
    queryKey: ['hello'],
    queryFn: () => fetcher<HelloResponse>('/hello'),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}