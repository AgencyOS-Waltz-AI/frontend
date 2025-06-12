import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getAllJourneys,
  createJourney,
  deleteJourney,
  duplicateJourney,
  updateJourney,
  getJourneyById
} from '@/lib/journey-services'

export const useJourneys = (
  page: number,
  items_per_page: number,
  params?: { name?: string; status?: string }
) => {
  return useQuery({
    queryKey: ['journeys', page, items_per_page, params?.name, params?.status],
    queryFn: () =>
      getAllJourneys({
        page,
        items_per_page,
        name: params?.name,
        status: params?.status
      }),
    keepPreviousData: true,
    cacheTime: 300000,
    refetchOnWindowFocus: false
  })
}

export const useCreateJourney = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (name: string) => createJourney(name),
    onSuccess: () => {
      queryClient.invalidateQueries(['journeys'])
    }
  })
}

export const useDeleteJourney = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (journeyId: string) => deleteJourney(journeyId),
    onSuccess: () => {
      queryClient.invalidateQueries(['journeys'])
    }
  })
}

export const useDuplicateJourney = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (journeyId: string) => duplicateJourney(journeyId),
    onSuccess: () => {
      queryClient.invalidateQueries(['journeys'])
    }
  })
}

export const useUpdateJourney = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      journeyId,
      data
    }: {
      journeyId: string
      data: { name?: string; status?: string }
    }) => updateJourney(journeyId, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['journeys'])
    }
  })
}

export const useJourneyById = (journeyId: string) => {
  return useQuery({
    queryKey: ['journey', journeyId],
    queryFn: () => getJourneyById(journeyId),
    enabled: !!journeyId,
    cacheTime: 300000,
    refetchOnWindowFocus: false
  })
}
