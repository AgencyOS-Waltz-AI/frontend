import React, { useState } from 'react'
import { MoveLeft } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'

const creditOptions = [
  { package: 'offer_1', credits: 500, cost: 5 },
  { package: 'offer_2', credits: 1200, cost: 10 },
  { package: 'offer_3', credits: 2800, cost: 20, recommended: true },
  { package: 'offer_4', credits: 4200, cost: 30 },
  { package: 'offer_5', credits: 5800, cost: 40 }
]

type PurchaseDetails = {
  package?: string | null
  credits: number
  cost: number
}

const GetMoreCredits: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [customCredits, setCustomCredits] = useState<string>('')
  const [customCost, setCustomCost] = useState<string>('')
  const [purchaseDetails, setPurchaseDetails] =
    useState<PurchaseDetails | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleCreditChange = (value: string) => {
    if (value === '') {
      setCustomCredits('')
      setCustomCost('')
      setSelectedIndex(null)
      setPurchaseDetails(null)
      return
    }
    const numericString = value.replace(/[^\d]/g, '')
    const numericValue = parseInt(numericString, 10)
    if (!isNaN(numericValue) || numericString === '') {
      setCustomCredits(numericString)
      setCustomCost((numericValue / 100).toString())
      setSelectedIndex(null)
      setPurchaseDetails({
        package: null,
        credits: numericValue || 0,
        cost: (numericValue || 0) / 100
      })
    }
  }

  const handleCostChange = (value: string) => {
    const numericString = value
      .replace(/[^\d.]/g, '') // Remove invalid characters
      .replace(/^(\d*\.\d{0,2}).*$/, '$1') // Allow only two decimals
      .replace(/^([^\.]*\.[^\.]*)\..*$/, '$1') // Remove any second dot

    const numericValue = parseFloat(numericString)

    if (value === '') {
      setCustomCost('')
      setCustomCredits('')
      setSelectedIndex(null)
      setPurchaseDetails(null)
      return
    }

    if (!isNaN(numericValue)) {
      const credits = Math.floor(numericValue * 100)
      setCustomCost(numericString)
      setCustomCredits(credits.toString())
      setSelectedIndex(null)
      setPurchaseDetails({
        package: null,
        credits,
        cost: numericValue
      })
    }
  }

  const handleBackToSettings = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('view')
    params.set('tab', 'workspace')
    router.push(`?${params.toString()}`)
  }

  const handleSelectPackage = (index: number) => {
    const option = creditOptions[index]
    setSelectedIndex(index)
    setCustomCredits('')
    setCustomCost(option.cost.toString())
    setCustomCredits(option.credits.toString())
    setPurchaseDetails({
      package: option.package,
      credits: option.credits,
      cost: option.cost
    })
  }

  const handleBuyNow = () => {
    if (!purchaseDetails) {
      alert('Please select or enter credits to buy.')
      return
    }
    console.log('Buying credits:', purchaseDetails)
  }

  return (
    <div className='flex w-full flex-col md:flex-row'>
      <div className='w-full md:w-3/5'>
        <Button
          onClick={handleBackToSettings}
          className='m-5 flex items-center gap-2 bg-transparent hover:bg-transparent'
        >
          <MoveLeft width={16} />
          <span className='text-[13px] leading-5'>Back</span>
        </Button>
        <h3 className='m-5 text-[24px] font-[700] leading-8'>
          Get more credits easily!
        </h3>
        <p className='m-5 text-[16px] leading-6 text-[#5C6167]'>
          Use them to create, design and edit with Walter.
        </p>
        <div className='w-full space-y-6 p-5'>
          <Card className='space-y-4 rounded-xl p-4'>
            <h2 className='text-lg font-semibold'>Custom credit amount</h2>
            <div className='flex flex-col items-end gap-3 sm:flex-row sm:flex-wrap'>
              <div className='w-full flex-1 sm:w-auto'>
                <label htmlFor='credits'>Credits</label>
                <Input
                  id='credits'
                  name='credits'
                  placeholder='300'
                  value={customCredits}
                  onChange={handleCreditChange}
                  type='text'
                  className='border-grey-400 h-[40px] rounded-md border bg-white text-[14px] focus:border-[#FE6434]'
                />
              </div>
              <div className='relative w-full flex-1 sm:w-auto'>
                <label htmlFor='cost'>Cost</label>
                <Input
                  id='cost'
                  name='cost'
                  placeholder='3'
                  value={customCost}
                  onChange={handleCostChange}
                  type='text'
                  className='border-grey-400 h-[40px] rounded-md border bg-white pl-6 text-[14px] text-[#1D2126] focus:border-[#FE6434]'
                />
                <span className='absolute left-3 top-[67%] -translate-y-1/2 text-[14px] text-[#5C6167]'>
                  $
                </span>
              </div>
              <Button
                onClick={handleBuyNow}
                className='w-full rounded-2xl bg-orange-500 px-5 py-2 text-[14px] leading-[20px] text-white hover:bg-orange-600 sm:w-[100px]'
              >
                Buy Now
              </Button>
            </div>
          </Card>

          <div className='space-y-3'>
            {creditOptions.map((option, index) => (
              <Card
                key={option.package}
                onClick={() => handleSelectPackage(index)}
                className={`flex cursor-pointer flex-col items-start justify-between rounded-xl p-4 transition-all sm:flex-row sm:items-center ${
                  selectedIndex === index
                    ? 'border-orange-500 bg-white'
                    : 'border-transparent bg-gray-100'
                }`}
              >
                <div className='flex items-center gap-3'>
                  <div className='h-3 w-3 rounded-full bg-orange-500' />
                  <span className='text-sm font-medium'>
                    {option.credits} Credits
                  </span>
                </div>

                <div className='mt-2 flex items-center gap-3 sm:mt-0'>
                  {option.recommended && (
                    <Badge className='ml-2 bg-orange-100 text-[#FE6434] hover:bg-orange-100 hover:text-[#FE6434]'>
                      Recommended
                    </Badge>
                  )}
                  <Button
                    variant='ghost'
                    className='rounded-full bg-orange-500 px-4 py-1 text-sm font-medium text-white hover:bg-orange-600'
                  >
                    ${option.cost.toFixed(2)}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <div className='flex w-full items-center justify-center bg-gradient-to-br from-[#F6F4F8] via-[#FCEEE0F7] to-[#FFECB9] p-5 md:w-2/5'>
        <Image
          src='/images/Bill.png'
          alt='Receipt image'
          width={350}
          height={350}
          className='w-[70%] max-w-[350px] md:w-[70%]'
        />
      </div>
    </div>
  )
}

export default GetMoreCredits
