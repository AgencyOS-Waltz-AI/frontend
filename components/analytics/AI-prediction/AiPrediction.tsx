
'use-client'
import React, { useEffect, useState } from 'react'
import PredictionCard, { IPredictionCard } from './PredictionCard'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { predictionBgColors, predictionIconColors } from '@/utils/constants'
import { landingPageService } from '@/lib/ai-generation-axios'
import { MainLoader } from '@/components/ui/loading_'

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
const AiPrediction = ({ isClickStream, predictionType }: AiPredictionProps) => {
  const { analyticsState } = useAnalytics()
  const { landingPages, analytics, selectedLandingPageId } = analyticsState
  const { userBehaviourAnalysisHoverEngagement } = analytics
  const [predictions, setPredictions] = useState<IPredictionCard[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [dataFetched, setDataFetched] = useState(false)
  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )
  useEffect(() => {
  }, [predictionType, selectedLandingPageId, selectedLandingPage]);
  const isGeneralAnalyticsDataReady = () => {
    if (!userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId) {
      return false
    }
    if (window.location.pathname.includes('/analytics/speed-performance')) {
      return (
        analytics.speed_performance.datewiseData.length > 0 &&
        !analytics.speed_performance.isFetching
      )
    } else if (window.location.pathname.includes('/analytics/regional-maps')) {
      return (
        analytics.top5ReginalMapCountryData.data.length > 0 &&
        !analytics.top5ReginalMapCountryData.isFetching
      )
    } else if (window.location.pathname.includes('/analytics/click-stream')) {
      return (
        analytics.clickStream.clickStreamAnalyticData['click-stream'].length > 0 &&
        !analytics.clickStream.isFetching
      )
    }
    return true
  }

  // Effect for Speed Performance, Click Stream, and Regional Maps
  useEffect(() => {
    const fetchAnalyticsPredictions = async () => {
      setPredictions([])
      // Skip this effect if we're dealing with a section prediction type
      if (predictionType) {
        return;
      }
      if (!isGeneralAnalyticsDataReady()) {
        return
      }
  
      setDataFetched(false);
      setIsLoading(true)
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let allPredictions: any = []
        if (
          window.location.pathname.includes('/analytics/speed-performance') &&
          analytics.speed_performance.datewiseData.length > 0 &&
          !analytics.speed_performance.isFetching
        ) {
          const response = await landingPageService.predictAnalytics({
            dateRange: analytics.speed_performance.filters.period,
            'Speed performance': {
              'Page Load Time': analytics.speed_performance.datewiseData.map(
                ({ ...rest }) => rest
              ),
              'Server Response Time':
                analytics.speed_performance.datewiseData.map(
                  ({ ...rest }) => rest
                ),
              'Time to First Byte (TTFB)':
                analytics.speed_performance.datewiseData.map(
                  ({ ...rest }) => rest
                ),
              'Impact on User Engagement':
                analytics.impact_on_user_engagement.data
            }
          })
          allPredictions = response.predictions
        } else if (
          window.location.pathname.includes('/analytics/regional-maps') &&
          analytics.top5ReginalMapCountryData.data.length > 0 &&
          !analytics.top5ReginalMapCountryData.isFetching
        ) {
          const response = await landingPageService.predictAnalytics({
            dateRange: analytics.reginalMap.filters.period,
            'Regional Mapping': {
              'Regional Mapping': analytics.top5ReginalMapCountryData.data.map(
                ({ ...rest }) => rest
              )
            }
          })
          allPredictions = response.predictions
        } else if (
          window.location.pathname.includes('/analytics/click-stream') &&
          analytics.clickStream.clickStreamAnalyticData['click-stream'].length >
            0 &&
          !analytics.clickStream.isFetching
        ) {
          const response = await landingPageService.predictAnalytics({
            dateRange: analytics.clickStream.filters.period,
            'Clickstream analysis': {
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              'Clickstream Data': analytics.clickStream.clickStreamAnalyticData['click-stream'].map(({'click-dimension': _ , ...rest}) => rest),               
              'Top Clicks Areas':
                analytics.clickStream.clickStreamAnalyticData['top-click-areas']
            }
          })
          allPredictions = response.predictions
        } else {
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
        setPredictions(mappedPredictions)
        setDataFetched(true)
      } catch (error) {
        console.error('Error fetching analytics predictions:', error)
        setPredictions([])
        setDataFetched(true)
      } finally {
        setIsLoading(false)
      }
    }
    fetchAnalyticsPredictions()
  }, [
    predictionType,
    userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId,
    JSON.stringify(analytics.speed_performance),
    JSON.stringify(analytics.speed_performance.filters),
    JSON.stringify(analytics.top5ReginalMapCountryData.data),
    JSON.stringify(analytics.reginalMap.filters),
    JSON.stringify(analytics.clickStream),
    JSON.stringify(analytics.clickStream.filters)
  ])
  // Effect specifically for section predictions (drop-off, user-behavior, heat-map)
  useEffect(() => {
    const fetchSectionPredictions = async () => {
      // Only run this effect if we have a predictionType
      if (!predictionType || !selectedLandingPage?.siteId) {
        return;
      }
      setDataFetched(false);
      setPredictions([])
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let allPredictions: any = [];
        
        if (predictionType === 'drop-off') {
          setIsLoading(true);
          
          const response = await landingPageService.enhanceSectionDropOff({
            site_id: selectedLandingPage.siteId,
            period: analytics.dropOffOverTime.filters.period,
            device_type: analytics.dropOffOverTime.filters.device_type
          });
          
          allPredictions = [
            ...(response?.performance_predictions || []),
            ...(response?.content_predictions || [])
          ];
        } else if (predictionType === 'user-behavior') {
            setIsLoading(true);
          const userBehaviorFilters = analytics.userBehaviourAnalysisTimeOnPage.filters;
  
          const response = await landingPageService.enhanceSectionUserBehaviour({
            site_id: selectedLandingPage.siteId,
            period: userBehaviorFilters.period,
            ...(userBehaviorFilters.device_type && {
              device_type: userBehaviorFilters.device_type
            }),
            ...(userBehaviorFilters.traffic_source && {
              traffic_source: userBehaviorFilters.traffic_source
            }),
            ...(userBehaviorFilters.location_type && {
              location_type: userBehaviorFilters.location_type
            }),
            ...(userBehaviorFilters.locations &&
              userBehaviorFilters.locations.length > 0 && {
                locations: userBehaviorFilters.locations
              })
          });
  
          allPredictions = [
            ...(response?.performance_predictions || []),
            ...(response?.content_predictions || [])
          ];
        } else if (predictionType === 'heat-map' && analytics.iframe_urls.heat_map) {
          setIsLoading(true);

          const response = await landingPageService.enhanceSectionHeatmap({
            site_id: selectedLandingPage.siteId,
            period: analytics.userBehaviourAnalysisHeatmap.filters.period,
            date: 'today',
            filter_limit: -1,
            expanded: 1,
            type: 'page',
            ...(analytics.userBehaviourAnalysisHeatmap.filters.device_type && {
              device_type:
                analytics.userBehaviourAnalysisHeatmap.filters.device_type
            }),
            ...(analytics.userBehaviourAnalysisHeatmap.filters
              .traffic_source && {
              traffic_source:
                analytics.userBehaviourAnalysisHeatmap.filters.traffic_source
            })
          });
          
          allPredictions = [
            ...(response?.performance_predictions || []),
            ...(response?.content_predictions || [])
          ];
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
        );
  
        setPredictions(mappedPredictions);
      } catch (error) {
        console.error(`Error fetching ${predictionType} predictions:`, error);
        setPredictions([]);
      } finally {
        setDataFetched(true);
        setIsLoading(false);
      }
    };
  
    fetchSectionPredictions();
  }, [
    predictionType,
    selectedLandingPage?.siteId,
    selectedLandingPageId,
    userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId,
    predictionType === 'user-behavior' && JSON.stringify(analytics.userBehaviourAnalysisTimeOnPage.filters),
    predictionType === 'drop-off' && JSON.stringify(analytics.dropOffOverTime.filters),
    predictionType === 'heat-map' && JSON.stringify(analytics.userBehaviourAnalysisHeatmap.filters),
    analytics.iframe_urls.heat_map
  ]);
  const shouldShowLoading = isLoading && !dataFetched;
  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <h1 className='my-3 text-center text-lg font-bold'>
        No AI Prediction Available for tracking Analytics
      </h1>
    )
  }
  return (
    <div className={`w-full rounded-md border p-5 pt-0`}>
      <h1 className={`${isClickStream ? 'mt-[19px]' : ''} py-4 text-2xl font-bold`}>
        AI Prediction
      </h1>
      {shouldShowLoading ? (
        <div className='col-span-2 my-8 text-center'>
          <MainLoader />
        </div>
      ) : (
        dataFetched && (
          predictions.length > 0 ? (
            <div className='grid grid-cols-2 gap-5'>
              {predictions.map((item, index) => (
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
          )
        )
      )}
    </div>
  )
}
export default AiPrediction