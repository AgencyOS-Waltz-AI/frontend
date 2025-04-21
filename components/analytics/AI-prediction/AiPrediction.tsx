'use-client'
import React, { useEffect, useState } from 'react'
import PredictionCard, { IPredictionCard } from './PredictionCard'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { predictionBgColors, predictionIconColors } from '@/utils/constants'
import { landingPageService } from '@/lib/ai-generation-axios'
import { MainLoader } from '@/components/ui/loading_'
import useFetchRegionalMaps from '@/hooks/business-logic-hooks/useFetchRegionalmaps'

interface IPredictionObject {
  title: string
  prediction: string
  recommendation: string
  impact_value: number | string
  impact_type: string
}

interface AiPredictionProps {
  isClickStream?: boolean
  predictionType?: 'speed' | 'user-behavior' | 'drop-off' | 'heat-map'
}

const AiPrediction = ({ isClickStream, predictionType  }: AiPredictionProps) => {
  const { analyticsState } = useAnalytics()
  const {
    isFetching,
  } = useFetchRegionalMaps()
  const { landingPages, analytics, selectedLandingPageId } = analyticsState
  const { userBehaviourAnalysisHoverEngagement } = analytics
  const [predictions, setPredictions] = useState<IPredictionCard[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )

  useEffect(() => {
    const fetchPredictions = async () => {
      if (userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId) {
        try {
          let allPredictions: IPredictionObject[] = []

          if (
            window.location.pathname.includes('/analytics/speed-performance') &&
            analytics.speed_performance.datewiseData.length > 0 &&
            !analytics.speed_performance.isFetching
          ) {
            setIsLoading(true)

            const response = await landingPageService.predictAnalytics({
              dateRange: analytics.speed_performance.filters.period,
              'Speed performance': {
                'Page Load Time': analytics.speed_performance.datewiseData.map(
                  // eslint-disable-next-line @typescript-eslint/no-unused-vars
                  ({ label, ...rest }) => rest
                ),
                'Server Response Time':
                  analytics.speed_performance.datewiseData.map(
                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                    ({ label, ...rest }) => rest
                  ),
                'Time to First Byte (TTFB)':
                  analytics.speed_performance.datewiseData.map(
                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                    ({ label, ...rest }) => rest
                  ),
                'Impact on User Engagement':
                  analytics.impact_on_user_engagement.data
              }
            })

            allPredictions = response.predictions
          }else if (
            window.location.pathname.includes('/analytics/regional-maps') && analytics.top5ReginalMapCountryData.data.length > 0 && !analytics.top5ReginalMapCountryData.isFetching && !isFetching
          ) {
            setIsLoading(true)

              const response = await landingPageService.predictAnalytics({
              dateRange: analytics.reginalMap.filters.period,
              'Regional Mapping': {
                'Regional Mapping': analytics.top5ReginalMapCountryData.data.map(({ ...rest }) => rest)
              }})

              allPredictions = response.predictions
          }
          else if(window.location.pathname.includes('/analytics/click-stream') && analytics.clickStream.clickStreamAnalyticData['click-stream'].length > 0 && !analytics.clickStream.isFetching) 
            {
            setIsLoading(true)
            const response = await landingPageService.predictAnalytics({
              dateRange: analytics.clickStream.filters.period,
              'Clickstream analysis': {
                'Clickstream Data':
                  analytics.clickStream.clickStreamAnalyticData[
                    'click-stream'
                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                  ].map(({ 'click-dimension': _, ...rest }) => rest),
                'Top Clicks Areas':
                  analytics.clickStream.clickStreamAnalyticData[
                    'top-click-areas'
                  ]
              }
            })

            allPredictions = response.predictions
          } else if (predictionType === 'user-behavior') {
            setIsLoading(true)
            const userBehaviorFilters =analytics.userBehaviourAnalysisTimeOnPage.filters

            const response = await landingPageService.enhanceSectionUserBehaviour({
              site_id: selectedLandingPage?.siteId || -1,
              period: userBehaviorFilters.period,
              ...(userBehaviorFilters.device_type && { device_type: userBehaviorFilters.device_type }),
              ...(userBehaviorFilters.traffic_source && { traffic_source: userBehaviorFilters.traffic_source }),
              ...(userBehaviorFilters.location_type && { location_type: userBehaviorFilters.location_type }),
              ...(userBehaviorFilters.locations && userBehaviorFilters.locations.length > 0 && { locations: userBehaviorFilters.locations })
            })

              allPredictions = [
                ...(response?.performance_predictions || []),
                ...(response?.content_predictions || [])
              ]
          } else if (predictionType === 'drop-off') {
            setIsLoading(true)
            const response = await landingPageService.enhanceSectionDropOff({
              site_id: selectedLandingPage?.siteId || -1,
              period: analytics.dropOffOverTime.filters.period,
              device_type: analytics.dropOffOverTime.filters.device_type
            })

            allPredictions = [
              ...(response?.performance_predictions || []),
              ...(response?.content_predictions || [])
            ]

          } else if (predictionType === 'heat-map' && analytics.iframe_urls.heat_map) {
            setIsLoading(true)
            const response = await landingPageService.enhanceSectionHeatmap({
              site_id: selectedLandingPage?.siteId || -1,
              period: analytics.userBehaviourAnalysisHeatmap.filters.period,
              date: 'today',
              filter_limit: -1,
              expanded: 1,
              type: 'page',
              ...(analytics.userBehaviourAnalysisHeatmap.filters.device_type && { device_type: analytics.userBehaviourAnalysisHeatmap.filters.device_type }),
              ...(analytics.userBehaviourAnalysisHeatmap.filters.traffic_source && { traffic_source: analytics.userBehaviourAnalysisHeatmap.filters.traffic_source })
            })
            allPredictions = [
              ...(response?.performance_predictions || []),
              ...(response?.content_predictions || [])
            ]
          }else {
          
            allPredictions = []
          }

          const mappedPredictions = allPredictions.map(
            (prediction: IPredictionObject, index: number) => ({
              heading: prediction.title,
              aiPrediction: prediction.prediction,
              recommendation: prediction.recommendation,
              percentage: prediction.impact_value,
              impactType: prediction.impact_type,
              bgColor: predictionBgColors[index % predictionBgColors.length],
              iconBgColor:
                predictionIconColors[index % predictionIconColors.length]
            })
          )

          setPredictions(mappedPredictions as IPredictionCard[])
        } catch (error) {
          console.error('Error fetching AI predictions:', error)
          setIsLoading(false)
          setPredictions([])
        } finally {
          setIsLoading(false)
        }
      }
    }

    fetchPredictions()
  }, [
    JSON.stringify(analytics.top5ReginalMapCountryData.data),
    analytics.top5ReginalMapCountryData.isFetching,
    isFetching,
    JSON.stringify(analytics.reginalMap.filters),
    userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId,
    JSON.stringify(analytics.speed_performance),
    JSON.stringify(analytics.speed_performance.filters),
    JSON.stringify(analytics.clickStream),
    JSON.stringify(analytics.clickStream.filters),
    predictionType,
    JSON.stringify(analytics.userBehaviourAnalysisTimeOnPage.filters),
    JSON.stringify(analytics.dropOffOverTime.filters),
    selectedLandingPage?.siteId,
    JSON.stringify(analytics.userBehaviourAnalysisHeatmap.filters),

  ])

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <h1 className='my-3 text-center text-lg font-bold'>
        No AI Prediction Available for tracking Analytics
      </h1>
    )
  }

  return (
    <div
      // className={`${isClickStream ? 'w-full' : 'mx-auto max-w-7xl'} rounded-md border p-5 pt-0`}
      className={`w-full rounded-md border p-5 pt-0`}
    >
      <h1
        className={`${isClickStream ? 'mt-[19px]' : ''} py-4 text-2xl font-bold`}
      >
        AI Prediction
      </h1>
      {isLoading ? (
        <div className='col-span-2 my-8 text-center'>
          <MainLoader />
        </div>
      ) : predictions.length > 0 ? (
        <div className='grid grid-cols-2 gap-5'>
          {predictions?.length > 0 &&
            predictions?.map((item, index) => (
              <PredictionCard
                key={index}
                aiPrediction={item?.aiPrediction}
                heading={item?.heading}
                percentage={item?.percentage}
                recommendation={item?.recommendation}
                bgColor={item?.bgColor}
                iconBgColor={item?.iconBgColor}
                impactType={item?.impactType}
              />
            ))}
        </div>
      ) : (
        <h1 className='my-3 text-center text-lg font-bold'>
          No AI Predictions Available for the Analytics
        </h1>
      )}
    </div>
  )
}

export default AiPrediction
