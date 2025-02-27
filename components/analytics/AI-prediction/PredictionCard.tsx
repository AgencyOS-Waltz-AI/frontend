import React from 'react'
import Image from 'next/image'

export interface IPredictionCard {
  heading: string
  aiPrediction: string
  recommendation: string
  percentage: string
  bgColor: string
  iconBgColor?: string
  impactType?: 'positive' | 'negative' | 'neutral'
}

const PredictionCard: React.FC<IPredictionCard> = ({
  aiPrediction,
  bgColor,
  iconBgColor = '#FF8A65', // Default color if not provided
  heading,
  percentage,
  recommendation,
  impactType = 'neutral'
}) => {
  const getChartIcon = () => {
    switch (impactType) {
      case 'positive':
        return '/images/AIChartUp.svg'
      case 'negative':
        return '/images/AIChartDown.svg'
      default:
        return '/images/AIChartNeutral.svg'
    }
  }

  return (
    <div
      style={{ backgroundColor: bgColor }}
      className={`flex flex-col justify-between rounded-md p-6 shadow-sm`}
    >
      <div>
        <h3 className='mb-2.5 text-xl font-semibold text-[#010101]'>
          {heading}
        </h3>
        <p className='mb-6'>
          <span className='text-base font-semibold'>AI Prediction: </span>
          <span className='text-sm text-[#434242]'> {aiPrediction} </span>
        </p>
        <p className='mb-14'>
          <span className='ftext-base font-semibold'>Recommendation: </span>
          <span className='text-sm text-[#434242]'>{recommendation} </span>
        </p>
      </div>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <p className='text-4xl font-semibold text-[#010101]'>{percentage}</p>
          <Image
            src={getChartIcon()}
            alt={`AI Chart ${impactType} Icon`}
            width={24}
            height={24}
          />
        </div>
        <div
          className='rounded-full p-2'
          style={{ backgroundColor: iconBgColor }}
        >
          <Image
            src='/images/AIPredictions.svg'
            alt='AI Prediction Icon'
            width={24}
            height={24}
          />
        </div>
      </div>
    </div>
  )
}

export default PredictionCard
