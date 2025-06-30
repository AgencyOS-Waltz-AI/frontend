import { useToast } from '@/hooks/use-toast'
import { landingPageService } from '@/lib/ai-generation-axios'
import React, { useState } from 'react'

interface DnsSetupModalProps {
  open: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dnsRecord: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  landingPageDetails: any
  onClose: () => void
  onNext: () => void
}

export default function DnsSetupModal({
  open,
  onClose,
  dnsRecord,
  landingPageDetails,
  onNext
}: DnsSetupModalProps) {
  const [isVerifyingDomain, setIsVerifyingDomain] = useState<boolean>(false)

  const { toast } = useToast()

  const onVerify = async () => {
    setIsVerifyingDomain(true)
    try {
      const response = await landingPageService.updateCertificate({
        landing_page_id: landingPageDetails?.landingPageId || ''
      })
      const certStatus = response?.results?.[0]

      if (!certStatus) {
        toast({
          variant: 'destructive',
          description: 'Failed to get certificate status',
          duration: 3000
        })
        return
      }

      if (certStatus.certificate_status === 'ISSUED') {
        toast({
          description: 'Certificate is ready',
          duration: 3000
        })
      } else if (certStatus.certificate_status === 'PENDING_VALIDATION') {
        toast({
          variant: 'destructive',
          description: certStatus.message || 'Certificate is still in review',
          duration: 3000
        })
      } else if (certStatus.error) {
        toast({
          variant: 'destructive',
          description: certStatus.error || 'Certificate validation failed',
          duration: 3000
        })
      }
      onNext()
    } catch (error) {
      console.error('Error updating certificate:', error)
      const errorMessage =
        (error as Error).message ||
        'Failed to update certificate. Please try again.'

      toast({
        variant: 'destructive',
        description: errorMessage,
        duration: 3000
      })
    } finally {
      setIsVerifyingDomain(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      description: 'Copied to clipboard!',
      duration: 2000
    })
  }

  return open ? (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50" 
      style={{ backdropFilter: "blur(4px)" }}
    >
      <div className="relative w-[880px] max-w-[95vw] rounded-lg bg-white p-6 shadow-lg">
        <button
          id='close-modal-btn'
          className='absolute right-4 top-4 text-gray-400 hover:text-gray-600'
          onClick={() => onClose()}
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            fill='none'
            viewBox='0 0 24 24'
            strokeWidth='2'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </button>

        <div className='text-center'>
          <h2 className='font-inter mb-4 text-[18px] font-bold leading-6'>
            You&apos;re ready to set up your hosting
          </h2>
          <p className='font-inter mb-4 px-[60px] text-[14px] font-normal leading-5 text-gray-600'>
            Updating your domain provider&apos;s DNS settings should take
            approximately 5–10 minutes. After that, it may take an additional
            10–70 minutes for our system to verify the changes and complete the
            connection. You&apos;re welcome to leave this page and check back
            later at your convenience.
          </p>
        </div>

        <div className='mb-4'>
          <div className='mb-4 flex items-center gap-2 rounded-md border border-[#FE6434] bg-[#EBF1FF] p-3'>
            <svg
              width='20'
              height='20'
              viewBox='0 0 22 22'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M11 7V11M11 15H11.01M21 11C21 16.5228 16.5228 21 11 21C5.47715 21 1 16.5228 1 11C1 5.47715 5.47715 1 11 1C16.5228 1 21 5.47715 21 11Z'
                stroke='#FE6434'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            <p className='font-inter text-left text-[12px] font-medium leading-[20px] text-[#212121]'>
              Ensuring accurate DNS records is crucial for your site to go live.
              Please proceed carefully when making any changes.
            </p>
          </div>

          <div className='space-y-4'>
            <div>
              <h3 className='font-inter text-left text-[18px] font-bold leading-6'>
                1. Locate DNS record settings
              </h3>
              <p className='font-inter mt-1 text-left text-[14px] font-normal leading-5 text-gray-600'>
                Sign in to your domain provider (such as GoDaddy) and navigate
                to your DNS record settings. The location of these settings may
                differ depending on your provider, so we recommend checking
                their support resources if you need assistance.
              </p>
              <a
                href='https://knowledge.hubspot.com/domains-and-urls/update-your-dns-records'
                target='_blank'
                rel='noopener noreferrer'
                className='font-inter ml-1 text-[14px] font-semibold leading-[20px] text-primary-500 underline decoration-primary-500 decoration-solid underline-offset-[from-font] [text-decoration-skip-ink:none]'
              >
                Link to Provider
              </a>
            </div>
            <div>
              <h3 className='font-inter text-left text-[18px] font-bold leading-6'>
                2. Update your DNS records
              </h3>
              <p className='font-inter mt-1 text-left text-[14px] font-normal leading-5 text-gray-600'>
                Copy the necessary data sets provided below and enter them into
                the appropriate record fields on your domain provider&apos;s
                website. Please keep in mind that name server updates may take
                some time. After verification, you&apos;ll receive an estimated
                wait time.
              </p>
            </div>
          </div>

          <div className='mt-4 rounded-lg bg-white'>
            <div className='grid grid-cols-3 gap-4 rounded-t-lg bg-[#EAF0FF] p-3'>
              <div className='flex items-center gap-1'>
                <span className='font-inter text-[14px] font-medium leading-[20px] text-[#646363]'>
                  Record Type
                </span>
                <div className='group relative'>
                  <svg
                    width='14'
                    height='14'
                    viewBox='0 0 14 14'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z'
                      fill='#646363'
                    />
                    <path
                      d='M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z'
                      fill='#646363'
                    />
                    <path
                      fill-rule='evenodd'
                      clip-rule='evenodd'
                      d='M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z'
                      fill='#646363'
                    />
                  </svg>
                  <div className='invisible absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-md bg-gray-900 p-2 text-xs text-white shadow-lg group-hover:visible'>
                    A CNAME record maps an alias name to the true or canonical
                    domain name.
                    <div className='absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 transform bg-gray-900'></div>
                  </div>
                </div>
              </div>
              <div className='flex items-center gap-1'>
                <span className='font-inter text-[14px] font-medium leading-[20px] text-[#646363]'>
                  Name
                </span>
                <div className='group relative'>
                  <svg
                    width='14'
                    height='14'
                    viewBox='0 0 14 14'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z'
                      fill='#646363'
                    />
                    <path
                      d='M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z'
                      fill='#646363'
                    />
                    <path
                      fill-rule='evenodd'
                      clip-rule='evenodd'
                      d='M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z'
                      fill='#646363'
                    />
                  </svg>
                  <div className='invisible absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-md bg-gray-900 p-2 text-xs text-white shadow-lg group-hover:visible'>
                    Domain or subdomain for which the DNS record is being
                    configured.
                    <div className='absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 transform bg-gray-900'></div>
                  </div>
                </div>
              </div>
              <div className='flex items-center gap-1'>
                <span className='font-inter text-[14px] font-medium leading-[20px] text-[#646363]'>
                  Value
                </span>
                <div className='group relative'>
                  <svg
                    width='14'
                    height='14'
                    viewBox='0 0 14 14'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z'
                      fill='#646363'
                    />
                    <path
                      d='M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z'
                      fill='#646363'
                    />
                    <path
                      fill-rule='evenodd'
                      clip-rule='evenodd'
                      d='M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z'
                      fill='#646363'
                    />
                  </svg>
                  <div className='invisible absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-md bg-gray-900 p-2 text-xs text-white shadow-lg group-hover:visible'>
                    Target or destination that the name should resolve to.
                    <div className='absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 transform bg-gray-900'></div>
                  </div>
                </div>
              </div>
            </div>

            <div className='divide-y divide-[#E2E8F0] rounded-bl-lg rounded-br-lg border-x border-b border-[#E2E8F0]'>
              <div className='grid grid-cols-3 items-center gap-4 px-3 py-3'>
                <div className='text-sm text-gray-700'>CNAME</div>
                <div className='relative'>
                  <input
                    type='text'
                    value={dnsRecord?.validation?.name}
                    className='w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 pr-8 text-sm text-gray-700 focus:outline-none'
                    readOnly
                  />
                  <button
                    onClick={() => copyToClipboard(dnsRecord?.validation?.name)}
                    className='text-primary-wz absolute right-2 top-1/2 -translate-y-1/2 px-0'
                  >
                    <svg
                      width='18'
                      height='18'
                      viewBox='0 0 18 18'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z'
                        fill='#FE6434'
                      />
                      <path
                        fill-rule='evenodd'
                        clip-rule='evenodd'
                        d='M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z'
                        fill='#FE6434'
                      />
                    </svg>
                  </button>
                </div>
                <div className='relative'>
                  <input
                    type='text'
                    value={dnsRecord?.validation?.value}
                    className='w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 pr-8 text-sm text-gray-700 focus:outline-none'
                    readOnly
                  />
                  <button
                    onClick={() =>
                      copyToClipboard(dnsRecord?.validation?.value)
                    }
                    className='text-primary-wz absolute right-2 top-1/2 -translate-y-1/2 px-0'
                  >
                    <svg
                      width='18'
                      height='18'
                      viewBox='0 0 18 18'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z'
                        fill='#FE6434'
                      />
                      <path
                        fill-rule='evenodd'
                        clip-rule='evenodd'
                        d='M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z'
                        fill='#FE6434'
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className='grid grid-cols-3 items-center gap-4 px-3 py-3'>
                <div className='text-sm text-gray-700'>CNAME</div>
                <div className='relative'>
                  <input
                    type='text'
                    value={dnsRecord?.distribution?.name}
                    className='w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 pr-8 text-sm text-gray-700 focus:outline-none'
                    readOnly
                  />
                  <button
                    onClick={() =>
                      copyToClipboard(dnsRecord?.distribution?.name)
                    }
                    className='text-primary-wz absolute right-2 top-1/2 -translate-y-1/2 px-0'
                  >
                    <svg
                      width='18'
                      height='18'
                      viewBox='0 0 18 18'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z'
                        fill='#FE6434'
                      />
                      <path
                        fill-rule='evenodd'
                        clip-rule='evenodd'
                        d='M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z'
                        fill='#FE6434'
                      />
                    </svg>
                  </button>
                </div>
                <div className='relative'>
                  <input
                    type='text'
                    value={dnsRecord?.distribution?.value}
                    className='w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 pr-8 text-sm text-gray-700 focus:outline-none'
                    readOnly
                  />
                  <button
                    onClick={() =>
                      copyToClipboard(dnsRecord?.distribution?.value)
                    }
                    className='text-primary-wz absolute right-2 top-1/2 -translate-y-1/2 px-0'
                  >
                    <svg
                      width='18'
                      height='18'
                      viewBox='0 0 18 18'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z'
                        fill='#FE6434'
                      />
                      <path
                        fill-rule='evenodd'
                        clip-rule='evenodd'
                        d='M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z'
                        fill='#FE6434'
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='mt-6 flex justify-end gap-4'>
          <button
            id='make-it-later-btn'
            className='font-inter rounded-[100px] border border-[#FE6434] bg-white px-6 py-3 text-[16px] font-medium leading-[24px] text-[#FE6434] hover:bg-[#F5F8FF]'
            onClick={() => onClose()}
          >
            Make it Later
          </button>
          <button
            id='verify-btn'
            className='font-inter rounded-[100px] bg-[#FE6434] px-6 py-3 text-[16px] font-medium leading-[24px] text-white hover:bg-primary-600'
            onClick={() => onVerify()}
          >
            {isVerifyingDomain ? (
              <div className='flex items-center justify-center gap-2'>
                <div className='h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white'></div>
                <span>Verifying...</span>
              </div>
            ) : (
              <>Verify</>
            )}
          </button>
        </div>
      </div>
    </div>
  ) : null
}
