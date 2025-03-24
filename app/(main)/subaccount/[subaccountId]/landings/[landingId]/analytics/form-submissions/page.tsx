'use client'

import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchlandings from '@/hooks/business-logic-hooks/useFetchlandings'
// import { getFormSubmissions } from '@/lib/queries'
// import { FormSubmission } from '@prisma/client'
import { useEffect } from 'react'
// import FormSubmissionTable from './_components/formSubmissiontable'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { MainLoader } from '@/components/ui/loading_'

const FormSubmissions = () => {
  // const { analyticsState, analyticsDispatch } = useAnalytics()
  const { analyticsState } = useAnalytics()
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()
  const { landingPages, selectedLandingPageId } = analyticsState
  // const [isFetching, setIsFetching] = useState(true)
  // const [submissions, setSubmissons] = useState<{
  //   [key: string]: FormSubmission[]
  // }>({})

  // const handleFormSubmissions = async () => {
  //   if (selectedLandingPageId) {
  //     const response = await getFormSubmissions(selectedLandingPageId)
  //     const formattedResponse: { [key: string]: FormSubmission[] } = {}
  //     response.forEach(item => {
  //       if (formattedResponse[item.formName as string]) {
  //         formattedResponse[item.formName as string].push(item)
  //       } else {
  //         formattedResponse[item.formName as string] = [item]
  //       }
  //     })
  //     setSubmissons(formattedResponse)
  //     analyticsDispatch({
  //       type: 'RESET_ALL_FETCHING_STATES'
  //     })
  //   }
  //   setIsFetching(false)
  //   analyticsDispatch({
  //     type: 'RESET_ALL_FETCHING_STATES'
  //   })
  // }

  useEffect(() => {
    // setIsFetching(true)
    // handleFormSubmissions()
  }, [selectedLandingPageId])

  const {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchlandings()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          showDateFilter={false}
          heading='Form Submissions'
          fetchMoreLandings={fetchMoreLandings}
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          landingPages={landingPages.pages}
          totalLandings={totalLandings}
          isFetchingLandingPages={isFetchingLandingPages}
        />
        <EmptyLandingPage
          isCreateLandingModalOpen={isCreateLandingModalOpen}
          handleOpenModal={handleOpenModal}
          handleCreateLandingPage={handleCreateLandingPage}
        />
      </div>
    )
  }
  return (
    <div className='flex-1 pl-3'>
      <AnalyticsHeaderInternal
        heading='Form Submissions'
        fetchMoreLandings={fetchMoreLandings}
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showFilterButton={false}
        isDropOffAnalysisFilter={true}
        totalLandings={totalLandings}
        isFetchingLandingPages={isFetchingLandingPages}
      />
        <div className='my-8 text-center'>
          <MainLoader/>
        </div>
      {/*
      {landingPages.isFetching || isFetching ? (
      ) : (
        <div className='my-4 max-w-max'>
          {Object.entries(submissions).map(([formName, item], index) => {
            return (
              <div className='' key={`${formName}-${index}`}>
                <p className='my-3 text-xl font-bold'>
                  Form Name: {formName || ''}
                </p>
                <FormSubmissionTable submissions={item} />
              </div>
            )
          })}
          {Object.keys(submissions).length <= 0 && (
            <h1 className='my-3 text-center text-lg font-bold'>
              No Form Submissions avalaible for this landing page
            </h1>
          )}
        </div>
      )
      */}
    </div>
  )
}

export default FormSubmissions
