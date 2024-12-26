'use-client'
import React from 'react'
import PredictionCard, { IPredictionCard } from './PredictionCard'
import { predictionColors } from '@/utils/constants'

const AiPrediction = ({
  data,
  isClickStream
}: {
  data: IPredictionCard[]
  isClickStream?: boolean
}) => {
  return (
    <div
      className={`${isClickStream ? 'w-full' : 'mx-auto max-w-7xl'} rounded-md border p-5 pt-0`}
    >
      <h1
        className={`${isClickStream ? 'mt-[19px]' : ''} py-4 text-2xl font-bold`}
      >
        AI Prediction
      </h1>
      <div className='grid grid-cols-2 gap-5'>
        {data.map((item, index) => (
          <PredictionCard
            key={index}
            aiPrediction={item.aiPrediction}
            heading={item.heading}
            percentage={item.percentage}
            recommendation={item.recommendation}
            bgColor={predictionColors[index]}
            iconBgColor={item.iconBgColor}
          />
        ))}
      </div>
    </div>
  )
}

export default AiPrediction
