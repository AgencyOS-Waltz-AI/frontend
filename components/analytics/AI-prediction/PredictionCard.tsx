import React from 'react'

export interface IPredictionCard {
  heading: string
  aiPrediction: string
  recommendation: string
  percentage: string
  bgColor: string
}

const PredictionCard: React.FC<IPredictionCard> = ({
  aiPrediction,
  bgColor,
  heading,
  percentage,
  recommendation
}) => {
  return (
    <div
      style={{ backgroundColor: bgColor }}
      className={`flex flex-col justify-between rounded-md p-6 shadow-sm`}
    >
      <div>
        <h3 className='mb-2 text-lg font-semibold text-[#010101]'>{heading}</h3>
        <p className='mb-1 text-sm'>
          <span className='font-bold text-[#010101]'>AI Prediction: </span>
          <span className='text-[#646363]'> {aiPrediction} </span>
        </p>
        <p className='text-sm'>
          <span className='font-bold text-[#010101]'>Recommendation: </span>
          <span className='text-[#646363]'>{recommendation} </span>
        </p>
      </div>
      <div className='mt-4 flex items-center justify-between'>
        <p className='flex items-center text-2xl font-bold text-[#010101]'>
          {percentage}
        </p>
      </div>
    </div>
  )
}

export default PredictionCard
