import React from 'react'
import prisma from '@/prisma/prisma-client'
// import BuilderProvider from '@/providers/builder/builder-provider'
import { redirect } from 'next/navigation'
import dynamic from 'next/dynamic'
import { landingPageWithPages } from './_actions/types'

const BuilderHandler = dynamic(() => import('./BuilderHandler'), {
  ssr: false
})

type Props = {
  params: {
    subaccountId: string
    landingId: string
    landingPageId: string
  }
}

export default async function BuilderPage({ params }: Props) {
  const landingPageDetails: landingPageWithPages | null =
    await prisma.landingPage.findUnique({
      where: {
        landingPageId: params.landingPageId
      },
      include: {
        Landing: true,
        Page: true
      }
    })

  if (!landingPageDetails) {
    return redirect(
      `/subaccount/${params.subaccountId}/landings/${params.landingId}`
    )
  }

  return (
    <div className='h-screen w-full'>
      {/* <BuilderProvider
        subaccountId={params.subaccountId}
        landingId={params.landingId}
        pageDetails={landingPageDetails}
      > */}
      {/* <GrapesEditor
        landingDomain={landingPageDetails.Landing.domain || ''}
        siteName={landingPageDetails.name}
        siteId={landingPageDetails.siteId}
        landingPageId={params.landingPageId}
        subaccountId={params.subaccountId}
        landingId={landingPageDetails.landingId}
        landingPageDetails={landingPageDetails}
      /> */}
      <BuilderHandler
        landingPageDetails={landingPageDetails}
        params={params}
      />
      {/* </BuilderProvider> */}
    </div>
  )
}
