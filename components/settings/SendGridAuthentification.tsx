import { Info } from 'lucide-react'
import React from 'react'

const SendGridAuthentification = ({ status }: { status: string }) => {
  return (
    <div className='w-full rounded-lg border border-gray-200 p-6'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center space-x-2'>
          <div className='text-base font-semibold'>SendGrid Authentication</div>
          <div title='Authenticated'>
            <Info className='text-xs text-[#646363]' size={16} />
          </div>
        </div>
        <button className={`rounded-2xl  px-4 py-1 text-xs  ${status !== "VERIFIED" ? 'text-[#AF5F01] bg-[#FDF3B0]' : 'text-[#455D0B]  bg-[#E3F5B8]'} md:text-sm lg:text-base`}>
          {status !== 'VERIFIED' ? 'PENDING' : 'AUTHENTICATED'}
        </button>
      </div>
      <div className={`item-center mt-3 flex space-x-2 text-xs ${status !== "VERIFIED" ? 'text-[#AF5F01]' :'text-[#3C7912]'} lg:text-sm`}>
        {status !== 'VERIFIED'
          ? 'Authentication is currently pending. This usually takes a few hours but can sometimes take up to 48 hours.'
          : 'Your subdomain is successfully authenticated with SendGrid.'}
      </div>
    </div>
  )
}

export default SendGridAuthentification
