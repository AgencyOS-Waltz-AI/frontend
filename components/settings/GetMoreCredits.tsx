import React, { useState } from 'react'
import { MoveLeft } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'
import { useToast } from '@/hooks/use-toast'
import { useWebSocket } from '@/context/websocket-context/WebSocketContext'

const creditOptions = [
  { package: "offer_1", credits: 500, cost: 5 },
  { package: "offer_2", credits: 1200, cost: 10 },
  { package: "offer_3", credits: 2800, cost: 20, recommended: true },
  { package: "offer_4", credits: 4200, cost: 30 },
  { package: "offer_5", credits: 5800, cost: 40 }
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
  const [purchaseDetails, setPurchaseDetails] = useState<PurchaseDetails | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast()
  const { isConnected, sendMessage } = useWebSocket()

  const handleCreditChange = (value: string) => {
    // If empty, reset all values
    if (value === "") {
      setCustomCredits("")
      setCustomCost("")
      setSelectedIndex(null)
      setPurchaseDetails(null)
      return
    }
    // Check if the input contains only digits
    if (/^\d+$/.test(value)) {
      const numericValue = Number.parseInt(value, 10)
      setCustomCredits(value)
      setCustomCost((numericValue / 100).toString())
      setSelectedIndex(null)
      setPurchaseDetails({
        package: null,
        credits: numericValue,
        cost: numericValue / 100,
      })
    }
  }

  const handleCostChange = (value: string) => {
    const numericString = value
      .replace(/[^\d.]/g, '')               // Remove invalid characters
      .replace(/^(\d*\.\d{0,2}).*$/, '$1')  // Allow only two decimals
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
        cost: numericValue,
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
      cost: option.cost,
    })
  }

  const handleBuyNow = async () => {
    if (!purchaseDetails) {
      toast({
        title: "Error",
        description: "Please select a credit package or enter a custom amount",
        variant: "destructive"
      })
      return
    }

    try {
      setIsLoading(true)
      
      // Prepare the payload for the purchase credits API
      const payload = {
        amount: purchaseDetails.cost,
        credits: purchaseDetails.credits,
        description: purchaseDetails.package 
          ? `Credit purchase - ${purchaseDetails.package}` 
          : "Credit purchase",
        currency: "usd"
      }
      
      // Make the API call to purchase credits
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post('/stripe/purchase-credits', payload)
      
      // Handle the successful response
      if (response.data && response.data.success) {
        toast({
          title: "Success",
          description: "Credits purchased successfully!",
          variant: "default"
        })
        
        // If the API returns a URL (e.g. for Stripe checkout), redirect to it
        if (response.data.url) {
          window.location.href = response.data.url
        } else {
          const userData = localStorage.getItem('user')
          console.log('User data from localStorage:', userData) // Add this log
          const parsedUserData = userData ? JSON.parse(userData) : null
          const agencyId = parsedUserData?.agencyIds?.[0]
          sendMessage({
            type: 'credit_usage',
            payload: {
              agency_id: agencyId
            }
          })
          // Otherwise, redirect back to settings
          handleBackToSettings()
        }
      } else {
        throw new Error(response.data?.error || "Failed to purchase credits")
      }
    } catch (error) {
      console.error('Error purchasing credits:', error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to purchase credits",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex flex-col md:flex-row w-full'>
      <div className='w-full md:w-3/5'>
        <Button onClick={handleBackToSettings} className='flex gap-2 m-5 bg-transparent hover:bg-transparent items-center'>
          <MoveLeft width={16} />
          <span className='text-[13px] leading-5'>Back</span>
        </Button>
        <h3 className='text-[24px] leading-8 font-[700] m-5 text-gray-900'>Get more credits easily!</h3>
        <p className='leading-6 text-[16px] m-5 text-gray-500'>Use them to create, design and edit with Walter.</p>
        <div className='w-full space-y-6 p-5'>
          <Card className='space-y-4 rounded-xl p-4'>
            <h2 className='text-base text-gray-900 font-semibold'>Custom credit amount</h2>
            <div className='flex flex-col sm:flex-row sm:flex-wrap items-end gap-3'>
              <div className='flex-1 w-full sm:w-auto'>
                <label htmlFor='credits' className='text-sm text-gray-900 font-medium'>Credits</label>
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
              <div className='flex-1 w-full sm:w-auto relative'>
                <label htmlFor='cost' className='text-sm text-gray-900 font-medium'>Cost</label>
                <Input
                  id='cost'
                  name='cost'
                  placeholder='3'
                  value={customCost}
                  onChange={handleCostChange}
                  type='text'
                  className='border-grey-400 h-[40px] pl-6 rounded-md border bg-white text-[14px] text-[#1D2126] focus:border-[#FE6434]'
                />
                <span className="absolute left-3 top-[67%] -translate-y-1/2 text-[#5C6167] text-[14px]">$</span>
              </div>
              <Button
                onClick={handleBuyNow}
                disabled={isLoading || !purchaseDetails}
                className='w-full sm:w-[100px] rounded-2xl bg-orange-500 px-5 py-2 text-[14px] leading-[20px] text-white hover:bg-orange-600 disabled:opacity-50'
              >
                {isLoading ? 'Loading...' : 'Buy Now'}
              </Button>
            </div>
          </Card>

          <div className='space-y-3'>
            {creditOptions.map((option, index) => (
              <Card
                key={option.package}
                onClick={() => handleSelectPackage(index)}
                className={`flex flex-col sm:flex-row cursor-pointer gap-3 items-start sm:items-center justify-between rounded-xl p-4 transition-all ${
                  selectedIndex === index
                    ? 'border-orange-500 bg-white'
                    : 'border-transparent bg-[#F4F5F6]'
                }`}
              >
                <div className='flex items-center gap-3'>
                  <Image src="/images/CreditsIconFill.svg" alt="Credits Image" width={24} height={24} className='xl:w-[24px] xl:h-[24px] w-[18px] h-[18px] object-contain'/>
                  <span className='text-sm font-semibold text-gray-900'>
                    {option.credits} Credits
                  </span>
                </div>

                <div className='flex flex-wrap justify-end items-center gap-3 mt-2 sm:mt-0'>
                  {option.recommended && (
                    <Badge className='ml-2 bg-[#FFF0EB] font-[400] text-[14px] leading-4 text-[#FE6434] hover:text-[#FE6434] rounded-md'>
                      Recommended
                    </Badge>
                  )}
                  <Button
                    variant='clear'
                    className='rounded-full bg-[#FE6434] px-4 py-1 text-sm font-medium text-white hover:bg-orange-600 w-[80px]'
                  >
                    ${option.cost.toFixed(2)}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <div className='w-full hidden md:w-2/5 bg-gradient-to-br from-[#F6F4F8] via-[#FCEEE0F7] to-[#FFECB9] md:flex justify-center items-center p-5'>
        <Image
          src="/images/Bill.png"
          alt='Receipt image'
          width={350}
          height={350}
          className='max-w-[350px] w-[70%] md:w-[70%]'
        />
      </div>
    </div>
  )
}

export default GetMoreCredits