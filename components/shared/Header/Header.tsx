import Link from 'next/link'
import Image from 'next/image'
import logo from '@/public/images/WaltzAiLogo.png'
import { ChevronDown } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import HeaderAuthControls from './HeaderAuthControls'
import HeaderGuestControls from './HeaderGuestControls'

export default async function BuilderHeader() {
  const supabase = createClient()

  const {
    data: { user }
  } = await supabase.auth.getUser()

  // console.log("user",user)
  return (
  
    <div className='flex justify-between border-b p-6'>
      <div className='flex flex-shrink-0 items-center'>
        <Link href='/'>
          <Image
            src={logo.src}
            alt='Waltz AI'
            width={108}
            height={40}
       className='w-[108px] h-[40px] md:w-[150px] md:h-[56px]'
          />
        </Link>
      </div>
      <div className='ml-6 flex w-full items-center gap-6'>
        <Link href={'/resources'} className='flex items-center gap-2'>
          <div>Resources</div>
          <ChevronDown />
        </Link>
        <Link href={'/marketplace'}>Marketplace</Link>
        <Link href={'/support'}>Support</Link>
      </div>
      {user ? <HeaderAuthControls /> : <HeaderGuestControls />}
    </div>
  
  )
}
