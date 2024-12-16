'use-client'
import React from 'react'
import PredictionCard, { IPredictionCard } from './PredictionCard'
import { predictionColors } from '@/utils/constants'

const AiPrediction = ({ data }: { data: IPredictionCard[] }) => {
  return (
    <div className='mx-auto mb-4 mt-4 max-w-7xl rounded-md border px-3 pb-4'>
      <h1 className='mb-4 mt-4 border-b pb-4 text-2xl font-bold'>
        AI Prediction
      </h1>
      <div className='grid grid-cols-2 gap-4'>
        {data.map((item, index) => (
          <PredictionCard
            key={index}
            aiPrediction={item.aiPrediction}
            heading={item.heading}
            percentage={item.percentage}
            recommendation={item.recommendation}
            bgColor={predictionColors[index]}
          />
        ))}
      </div>
    </div>
  )
}

export default AiPrediction
