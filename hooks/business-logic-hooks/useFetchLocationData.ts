import { getAllCities, getAllCountries, getAllStates, LocationData } from '@/lib/services'
import { useEffect, useState, useMemo } from 'react'

const useFetchLocationData = (shouldFetch: boolean) => {
  const [countries, setCountries] = useState<LocationData[]>([])
  const [states, setStates] = useState<LocationData[]>([])
  const [cities, setCities] = useState<LocationData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!shouldFetch) return;
    const fetchAllData = async () => {
      setLoading(true)

      const [countryRes, stateRes, cityRes] = await Promise.all([
        getAllCountries(),
        getAllStates(),
        getAllCities()
      ])

      setCountries(countryRes || [])
      setStates(stateRes || [])
      setCities(cityRes || [])
      setLoading(false)
    }

    fetchAllData()
  }, [shouldFetch])

  // Memoize the returned data to prevent re-renders
  const memoizedData = useMemo(() => ({ loading, countries, states, cities }), [loading, countries, states, cities])

  return memoizedData
}

export default useFetchLocationData
