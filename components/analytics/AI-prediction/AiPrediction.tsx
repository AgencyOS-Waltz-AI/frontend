'use-client'
import React, { useEffect, useState } from 'react'
import PredictionCard, { IPredictionCard } from './PredictionCard'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { predictionBgColors, predictionIconColors } from '@/utils/constants'
import { Loader } from 'lucide-react'
import { landingPageService } from '@/lib/ai-generation-axios'

const AiPrediction = ({ isClickStream }: { isClickStream?: boolean }) => {
  const { analyticsState } = useAnalytics()
  const { landingPages, analytics } = analyticsState
  const { userBehaviourAnalysisHoverEngagement } = analytics
  const [predictions, setPredictions] = useState<IPredictionCard[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPredictions = async () => {
      setIsLoading(true)
      if (userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId) {
        try {
          const response = await landingPageService.enhanceSection({
            page_id:
              userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId
          })
          console.log('AI Prediction response:', response)

          const allPredictions = [
            ...(response.performance_predictions || []),
            ...(response.content_predictions || [])
          ]

          const mappedPredictions = allPredictions.map((prediction, index) => ({
            heading: prediction.title,
            aiPrediction: prediction.prediction,
            recommendation: prediction.recommendation,
            percentage: prediction.impact_value,
            impactType: prediction.impact_type,
            bgColor: predictionBgColors[index % predictionBgColors.length],
            iconBgColor:
              predictionIconColors[index % predictionIconColors.length]
          }))

          setPredictions(mappedPredictions)
        } catch (error) {
          console.error('Error fetching AI predictions:', error)
          setIsLoading(true)
          setPredictions([])
        } finally {
          setIsLoading(false)
        }
      }
    }

    fetchPredictions()
  }, [userBehaviourAnalysisHoverEngagement?.filters?.funnel_id?.pageId])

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
          <Loader className='mx-auto animate-spin' />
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
