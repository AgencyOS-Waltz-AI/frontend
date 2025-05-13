import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import useFetchUser from '@/hooks/useFetchUser'
import { createlandingPage } from '@/lib/landing-service'
// import { createlandingPage } from '@/lib/queries'

export const useCreateLandingPage = () => {
  const params = useParams()
  const navigate = useRouter()
  const subaccountId = params?.subaccountId
  const landingId = params?.landingId
  const { getUser } = useFetchUser()

  const [isCreateLandingModalOpen, setIsCreateLandingModalOpen] = useState(false)

  const handleCreateLandingPage = async (name: string) => {
    try {
      const user = await getUser()
      if (user !== null) {
        const newLanding = await createlandingPage(
          name,
          landingId as string,
          subaccountId as string,
          user.email as string
        )

        if (newLanding) {
          navigate.push(`/subaccount/${params.subaccountId}/landings/${params.landingId}/landings`)
        }
      }
    } catch (err) {
      // console.log(err)
    }
  }

  const handleOpenModal = () => {
    setIsCreateLandingModalOpen(prev => !prev)
  }

  return {
    isCreateLandingModalOpen,
    handleOpenModal,
    handleCreateLandingPage
  }
}


