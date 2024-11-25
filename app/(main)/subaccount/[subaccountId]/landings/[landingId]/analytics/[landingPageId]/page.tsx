'use client'
import * as React from 'react'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import { fetchAnalytics, getAllLandings } from '@/lib/queries'
import { analyticsMapsTypes } from '@/utils/constants'
import { createClient } from '@/utils/supabase/client'
import { type LandingPage } from '@prisma/client'
import { useCallback, useEffect, useState } from 'react'
import { Loader } from 'lucide-react'

const Analytics = () => {
  const supabase = createClient()
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const [landingPages, setLandingPages] = useState<
    (LandingPage & { subAccountId: string })[]
  >([])
  const [selectedLandingPageId, setSelectedLandingPageId] = useState<string>('')

  const handleSelectedlandingPageIdChange = (selectedLandingPageId: string) => {
    setSelectedLandingPageId(selectedLandingPageId)
  }

  const [iframes, setIframes] = useState<{ [key: string]: string }>({
    heatMap: '',
    top5Countries: ''
  })

  const fetchLandings = useCallback(async () => {
    setIsFetching(true)
    const { data: user } = await supabase.auth.getUser()
    const landings = await getAllLandings(user.user?.email || '')
    setLandingPages(landings)
    if (landings.length > 0) setSelectedLandingPageId(landings[0].landingPageId)
    setIsFetching(false)
  }, [supabase.auth])

  const fetchAllAnalytics = useCallback(async () => {
    setIsFetching(true)
    const selectedLandingPage = landingPages.find(
      landingpage => landingpage.landingPageId === selectedLandingPageId
    )
    if (selectedLandingPage) {
      const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
        selectedLandingPage.siteId,
        // selectedLandingPage.siteHsrId
        38
      )
      console.log(iframe_url)

      setIframes({
        heatMap: heatmapViewUrl,
        top5Countries: iframe_url
      })
    }

    setIsFetching(false)
    // }, [selectedLandingPageId]) fix error: a missing dependency: 'landingPages'
  }, [selectedLandingPageId, landingPages])

  useEffect(() => {
    fetchLandings()
  }, [fetchLandings])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchAllAnalytics()
    }
    // }, [fetchAllAnalytics]) fix error: a missing dependency: 'selectedLandingPageId'
  }, [fetchAllAnalytics, selectedLandingPageId])

  return (
    <div className='flex-1'>
      <AnalyticsHeader
        isFetching={isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages}
      />

      {isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <Loader className='mx-auto animate-spin' />
        </div>
      ) : (
        <div className='grid grid-cols-2 gap-4 p-4'>
          {analyticsMapsTypes?.map(e => {
            return (
              <AnalyticsMap
                identifier={e.identifier}
                iframes={iframes}
                type={e.type}
                key={e.id}
                name={e.name}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Analytics
