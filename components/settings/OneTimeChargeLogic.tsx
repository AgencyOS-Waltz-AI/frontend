import React, { useContext, useEffect, useState } from 'react'
import OneTimeChargeModel from './OneTimeChargeModel'
import { useCredits } from '@/context/credits-context/Credits-context'

const OneTimeChargeLogic = () => {
  const [open, setOpen] = useState<boolean>(false)
  const [currentCredits, setCurrentCredits] = useState<number>(0)
  console.log(currentCredits," creditsSummary in OneTimeChargeLogic")

  const requiredCredits = 200
  const threshold = { threshold: 200 } 
const { creditsSummary } = useCredits();
  useEffect(() => {
    if (creditsSummary) {
      setCurrentCredits(creditsSummary.remaining)
    }
  }, [creditsSummary])


  
  useEffect(() => {
    if (currentCredits < threshold.threshold) {
      setOpen(true)
    } else {
      setOpen(false)
    }
  }, [currentCredits])
  return (
    <>
      <div className='w-full'>
        <OneTimeChargeModel
          open={open}
          setOpen={setOpen}
          threshold={threshold.threshold}
          currentCredits={currentCredits}
          requiredCredits={requiredCredits}
        />
      </div>
    </>
  )
}

export default OneTimeChargeLogic
