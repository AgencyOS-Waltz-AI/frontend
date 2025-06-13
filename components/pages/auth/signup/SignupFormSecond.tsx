import {
  useSignupFormSecondStep,
  useSignupFormThirdStep
} from '@/hooks/forms/useSignupForm'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import FormSelect from '@/components/ui/Forms/FormSelect'
import {
  employeesOptions,
  industriesOptions,
  waltzAIUseOptions,
  roleOptions,
  dataStorageLocationOptions
} from '@/utils/constants'
import { FieldValues, Control } from 'react-hook-form'
import { useState, useEffect } from 'react'

interface ISignupFormSecondProps {
  firstStepData: FieldValues
  secondStepData?: FieldValues
  moveToThirdStep: (data: FieldValues) => void
  showNameForm?: boolean
  showCompanyForm?: boolean
}

export default function SignupFormSecond({
  firstStepData,
  secondStepData,
  moveToThirdStep,
  showNameForm = false,
  showCompanyForm = false
}: ISignupFormSecondProps) {
  const [nameData, setNameData] = useState<FieldValues | null>(null)
  const [isNavigating, setIsNavigating] = useState(false)
  const {
    register: registerName,
    handleSubmit: handleSubmitSecond,
    errors: errorsSecond,
    isLoading: isLoadingSecond,
    watch: watchName
  } = useSignupFormSecondStep()
  const {
    register: registerCompany,
    control: controlThird,
    handleSubmit: handleSubmitThird,
    onSubmit,
    isLoading: isLoadingThird,
    errors: errorsThird,
    reset: resetCompany,
    watch: watchCompany
  } = useSignupFormThirdStep()
  const firstName = watchName('firstName')
  const lastName = watchName('lastName')
  const isNameFormValid = firstName && lastName && firstName.trim().length > 0 && lastName.trim().length > 0
  const companyName = watchCompany('companyName')
  const industry = watchCompany('industry')
  const employees = watchCompany('employees')
  const aiUsageIntent = watchCompany('aiUsageIntent')
  const businessRole = watchCompany('businessRole')
  const dataStorageLocation = watchCompany('dataStorageLocation')
  const isCompanyFormValid = companyName && companyName.trim().length > 0 && 
                            industry && 
                            employees && 
                            aiUsageIntent && aiUsageIntent.length > 0 && 
                            businessRole && 
                            dataStorageLocation

  const handleNameSubmit = async (inputData: FieldValues) => {
    setNameData(inputData)
    sessionStorage.setItem('firstName', inputData.firstName || '')
    sessionStorage.setItem('lastName', inputData.lastName || '')
    moveToThirdStep(inputData)
  }

  const handleCompanySubmit = async (companyData: FieldValues) => {
    const urlParams = new URLSearchParams(window.location.search)
    const fromPricing = urlParams.get('from') === 'pricing'
    const completeData = {
      ...firstStepData,
      ...companyData,
      firstName: secondStepData?.firstName || nameData?.firstName || sessionStorage.getItem('firstName') || '',
      lastName: secondStepData?.lastName || nameData?.lastName || sessionStorage.getItem('lastName') || ''
    }
    
    // Always save company data to sessionStorage before submitting
    sessionStorage.setItem('companyData', JSON.stringify(companyData))
    // console.log('Saved company data to sessionStorage:', companyData)
    
    // Set navigating state immediately to prevent button re-enabling
    setIsNavigating(true)
    
    const response = await onSubmit(firstStepData, completeData)
    // console.log('API response:', response)
    
    // Always treat responses from pricing flow as updates
    if (fromPricing) {   
      if (response?.success) {
        // console.log('Update successful, starting navigation...')
        
        // Set a timeout to reset button state if navigation fails
        const navigationTimeout = setTimeout(() => {
          console.error('Navigation timeout - resetting button state')
          setIsNavigating(false)
          alert('Navigation failed. Please try again or refresh the page.')
        }, 5000) // 5 second timeout
        
        try {
          // Give a moment for user feedback
          await new Promise(resolve => setTimeout(resolve, 300))
          // console.log('Calling moveToThirdStep with:', { ...companyData, ...response, fromPricingFlow: true })
          moveToThirdStep({ ...companyData, ...response, fromPricingFlow: true })
          
          // Clear timeout if navigation call succeeds
          clearTimeout(navigationTimeout)
        } catch (error) {
          console.error('Error during navigation:', error)
          clearTimeout(navigationTimeout)
          setIsNavigating(false)
        }
      } else {
        // Don't navigate on error, stay on the form
        console.error('Update failed:', response)
        setIsNavigating(false)
        // Error will be shown in the form via the hook's error handling
      }
    } else {
      // Original signup flow (not coming from pricing)
      if (response?.success && response?.agencyId) {
        sessionStorage.removeItem('signupStep')
        sessionStorage.removeItem('signupData')
        sessionStorage.removeItem('firstName')
        sessionStorage.removeItem('lastName')
        sessionStorage.removeItem('companyData') // Also remove company data
        await new Promise(resolve => setTimeout(resolve, 300))
        const responseData = {
          ...completeData,
          ...response, 
          success: response.success,
          agencyId: response.agencyId
        }
        moveToThirdStep(responseData)
      } else if (response?.success && !response?.agencyId) {
        const userData = localStorage.getItem('user')
        let agencyId = null
        
        if (userData) {
          try {
            const user = JSON.parse(userData)
            agencyId = user.agencyUser?.agencyId || user.userInfo?.user?.agencyId
          } catch (error) {
            console.error('Error parsing user data from localStorage:', error)
          }
        }
        
        const responseData = {
          ...completeData,
          ...response,
          success: response.success,
          agencyId: agencyId
        }
        moveToThirdStep(responseData)
      } else {
        console.error('Signup failed or incomplete response:', response)
        setIsNavigating(false) // Reset navigation state on failure
        const responseData = {
          ...completeData,
          ...response,
          success: false
        }
        moveToThirdStep(responseData)
      }
    }
  }

  useEffect(() => {
    if (showCompanyForm) {
      const urlParams = new URLSearchParams(window.location.search)
      const fromPricing = urlParams.get('from') === 'pricing'
      
      if (fromPricing) {
        // Reset navigation state when coming back from pricing
        setIsNavigating(false)
        
        // First try to get data from sessionStorage (most recent)
        const sessionCompanyData = sessionStorage.getItem('companyData')
        if (sessionCompanyData) {
          try {
            const companyData = JSON.parse(sessionCompanyData)
            // console.log('Loading company data from sessionStorage:', companyData)
            resetCompany({
              companyName: companyData.companyName || '',
              industry: companyData.industry || '',
              employees: companyData.employees || '',
              aiUsageIntent: companyData.aiUsageIntent || [],
              businessRole: companyData.businessRole || '',
              dataStorageLocation: companyData.dataStorageLocation || ''
            })
            return // Exit early if sessionStorage data was found
          } catch (error) {
            console.error('Error parsing company data from sessionStorage:', error)
          }
        }
        
        // Fallback to localStorage if sessionStorage doesn't have data
        const userData = localStorage.getItem('user')
        if (userData) {
          try {
            const user = JSON.parse(userData)
            const userInfo = user.userInfo?.user
            
            if (userInfo) {
              // console.log('Loading company data from localStorage:', userInfo)
              resetCompany({
                companyName: userInfo.companyName || '',
                industry: userInfo.industry || '',
                employees: userInfo.numOfEmployees || '',
                aiUsageIntent: userInfo.aiUsageIntent || [],
                businessRole: userInfo.businessRole || '',
                dataStorageLocation: userInfo.dataStorageLocation || ''
              })
            } else {
              // console.log('No userInfo found in localStorage')
              // Set empty form if no data found
              resetCompany({
                companyName: '',
                industry: '',
                employees: '',
                aiUsageIntent: [],
                businessRole: '',
                dataStorageLocation: ''
              })
            }
          } catch (error) {
            console.error('Error parsing user data from localStorage:', error)
          }
        } else {
          // console.log('No user data found in localStorage')
          // Set empty form if no data found
          resetCompany({
            companyName: '',
            industry: '',
            employees: '',
            aiUsageIntent: [],
            businessRole: '',
            dataStorageLocation: ''
          })
        }
      } else {
        // For normal signup flow (not coming from pricing)
        // Reset navigation state for normal flow too
        setIsNavigating(false)
        
        // Check if this is a continuation of the same user's signup session
        const signupStep = sessionStorage.getItem('signupStep')
        const signupData = sessionStorage.getItem('signupData')
        const currentUserEmail = firstStepData?.email
        
        // Only load session data if it's for the same user (same email)
        if (signupStep === '4' && signupData && currentUserEmail) {
          try {
            const parsedData = JSON.parse(signupData)
            // Check if the saved data is for the same user
            if (parsedData.firstStepData?.email === currentUserEmail && parsedData.companyData) {
              // console.log('Loading company data for same user session:', parsedData.companyData)
              resetCompany({
                companyName: parsedData.companyData.companyName || '',
                industry: parsedData.companyData.industry || '',
                employees: parsedData.companyData.employees || '',
                aiUsageIntent: parsedData.companyData.aiUsageIntent || [],
                businessRole: parsedData.companyData.businessRole || '',
                dataStorageLocation: parsedData.companyData.dataStorageLocation || ''
              })
              return
            } else {
              // console.log('Session data is for different user, clearing...')
              // Clear session data if it's for a different user
              sessionStorage.removeItem('signupStep')
              sessionStorage.removeItem('signupData')
              sessionStorage.removeItem('companyData')
            }
          } catch (error) {
            console.error('Error parsing session signup data:', error)
            // Clear corrupted session data
            sessionStorage.removeItem('signupStep')
            sessionStorage.removeItem('signupData')
            sessionStorage.removeItem('companyData')
          }
        }
        
        // For new users or different users, start with empty form
        // console.log('Starting fresh company form for new user')
        resetCompany({
          companyName: '',
          industry: '',
          employees: '',
          aiUsageIntent: [],
          businessRole: '',
          dataStorageLocation: ''
        })
        
        // Also clear any stale company data from previous users
        sessionStorage.removeItem('companyData')
      }
    }
  }, [showCompanyForm, resetCompany, firstStepData?.email])

  // Add cleanup effect to reset loading state on unmount to prevent button flicker
  useEffect(() => {
    return () => {
      // This cleanup will run when component unmounts (during navigation)
      // Reset loading state to prevent any lingering disabled buttons
      if (resetCompany) {
        resetCompany()
      }
    }
  }, [resetCompany])

  // Reset navigation state if form becomes valid again (in case of errors)
  useEffect(() => {
    if (isCompanyFormValid && isNavigating && !isLoadingThird && errorsThird.companyName) {
      // Only reset if there's actually an error that was resolved
      setIsNavigating(false)
    }
  }, [isCompanyFormValid, isNavigating, isLoadingThird, errorsThird.companyName])

  // Reset navigation state when window gains focus (in case navigation failed)
  useEffect(() => {
    const handleWindowFocus = () => {
      if (isNavigating) {
        // console.log('Window gained focus while navigating - checking if navigation failed')
        const urlParams = new URLSearchParams(window.location.search)
        const fromPricing = urlParams.get('from') === 'pricing'
        
        // If we're still on the signup page with fromPricing param, navigation likely failed
        if (fromPricing && window.location.pathname.includes('/signup')) {
          // console.log('Navigation appears to have failed - resetting button state')
          setIsNavigating(false)
        }
      }
    }

    window.addEventListener('focus', handleWindowFocus)
    return () => window.removeEventListener('focus', handleWindowFocus)
  }, [isNavigating])

  // Debug function for testing (available in browser console)
  useEffect(() => {
    if (typeof window !== 'undefined' && showCompanyForm) {
      (window as unknown as { debugSignupForm?: object }).debugSignupForm = {
        checkLocalStorage: () => {
          const userData = localStorage.getItem('user')
          // console.log('localStorage user data:', userData ? JSON.parse(userData) : null)
        },
        checkSessionStorage: () => {
          const companyData = sessionStorage.getItem('companyData')
          // console.log('sessionStorage company data:', companyData ? JSON.parse(companyData) : null)
        },
        getCurrentFormValues: () => {
          // console.log('Current form values:', {
          //   companyName: watchCompany('companyName'),
          //   industry: watchCompany('industry'),
          //   employees: watchCompany('employees'),
          //   aiUsageIntent: watchCompany('aiUsageIntent'),
          //   businessRole: watchCompany('businessRole')
          // })
        },
        isNavigating: isNavigating,
        isLoading: isLoadingThird,
        isFormValid: isCompanyFormValid
      }
    }
  }, [showCompanyForm, isNavigating, isLoadingThird, isCompanyFormValid, watchCompany])

  if (showNameForm) {
    return (
      <form key="name-form" onSubmit={handleSubmitSecond(handleNameSubmit)}>
        <FormInput
          type='text'
          variant='primary'
          placeholder='First Name'
          label='First Name'
          id='signup-form-firstName'
          labelClassName='text-ui-black'
          // icon={User}
          {...registerName('firstName')}
          error={errorsSecond.firstName?.message}
          disabled={isLoadingSecond}
        />
        <FormInput
          type='text'
          variant='primary'
          placeholder='Last Name'
          label='Last Name'
          wrapperClassName='mt-6'
          id='signup-form-lastName'
          labelClassName='text-ui-black'
          // icon={User}
          {...registerName('lastName')}
          error={errorsSecond.lastName?.message}
          disabled={isLoadingSecond}
        />
        <Button
          type='submit'
          variant='orange'
          size='primary'
          className='mt-10 w-full rounded-[40px]'
          disabled={!isNameFormValid || isLoadingSecond}
        >
          Continue
        </Button>
      </form>
    )
  }

  if (showCompanyForm) {
    return (
      <form key="company-form" onSubmit={handleSubmitThird(handleCompanySubmit)}>
        <FormInput
          type='text'
          variant='primary'
          placeholder="Company's name"
          label="Company's name"
          id='signup-form-companyName'
          labelClassName='text-ui-black'
          autoComplete={false}
          {...registerCompany('companyName')}
          error={errorsThird.companyName?.message}
          disabled={isLoadingThird}
        />
        <FormSelect
          id='signup-form-industry'
          options={industriesOptions}
          label='Select an industry'
          control={controlThird as unknown as Control<FieldValues>}
          name='industry'
          error={errorsThird.industry?.message}
          wrapperClassName='mt-6'
          labelClassName='text-ui-black'
          disabled={isLoadingThird}
          placeholder='Select from list below'
          isMulti={false}
          selectionStyle='radio'
        />
        <FormSelect
          id='signup-form-employees'
          options={employeesOptions}
          label='Number of employees'
          control={controlThird as unknown as Control<FieldValues>}
          name='employees'
          error={errorsThird.employees?.message}
          wrapperClassName='mt-6'
          labelClassName='text-ui-black'
          disabled={isLoadingThird}
          placeholder='Select from list below'
          isMulti={false}
          selectionStyle='radio'
        />
        <FormSelect
          id='signup-form-waltzuse'
          options={waltzAIUseOptions}
          label='What would you like to use Waltz-AI for?'
          control={controlThird as unknown as Control<FieldValues>}
          name='aiUsageIntent'
          error={errorsThird.aiUsageIntent?.message}
          wrapperClassName='mt-6'
          labelClassName='text-ui-black'
          disabled={isLoadingThird}
          placeholder='Select from list below'
          isMulti={true}
          selectionStyle='checkbox'
        />
        <FormSelect
          id='signup-form-role'
          options={roleOptions}
          label='What is your role in the company?'
          control={controlThird as unknown as Control<FieldValues>}
          name='businessRole'
          error={errorsThird.businessRole?.message}
          wrapperClassName='mt-6'
          labelClassName='text-ui-black'
          disabled={isLoadingThird}
          placeholder='Select from list below'
          isMulti={false}
          selectionStyle='radio'
        />
        <FormSelect
          id='signup-form-data-storage'
          options={dataStorageLocationOptions}
          label='Data storage Location'
          control={controlThird as unknown as Control<FieldValues>}
          name='dataStorageLocation'
          error={errorsThird.dataStorageLocation?.message}
          wrapperClassName='mt-6'
          labelClassName='text-ui-black'
          disabled={isLoadingThird}
          placeholder='Select a Location'
          isMulti={false}
          selectionStyle='radio'
        />
        <div className="mt-1">
          <p className="text-gray-500 text-error-caption">
            Choose where to store your company&apos;s data. Please note, you won&apos;t be able to change locations once your company has been created.
          </p>
        </div>
        <Button
          type='submit'
          variant='orange'
          size='primary'
          className='mt-10 w-full rounded-[40px]'
          disabled={!isCompanyFormValid || isLoadingThird || isNavigating}
        >
          {isNavigating 
            ? 'Redirecting...' 
            : (new URLSearchParams(window.location.search).get('from') === 'pricing' 
              ? 'Update & Continue' 
              : 'Start Building')
          }
        </Button>
      </form>
    )
  }
  return (
    <form key="legacy-form" onSubmit={handleSubmitSecond(handleNameSubmit)}>
      <FormInput
        type='text'
        variant='primary'
        placeholder='First Name'
        label='First Name'
        id='signup-form-firstName'
        labelClassName='text-ui-black'
        {...registerName('firstName')}
        error={errorsSecond.firstName?.message}
        disabled={isLoadingSecond}
      />
      <FormInput
        type='text'
        variant='primary'
        placeholder='Last Name'
        label='Last Name'
        wrapperClassName='mt-6'
        id='signup-form-lastName'
        labelClassName='text-ui-black'
        {...registerName('lastName')}
        error={errorsSecond.lastName?.message}
        disabled={isLoadingSecond}
      />
      <Button
        type='submit'
        variant='orange'
        size='primary'
        className='mt-10 w-full rounded-[40px]'
        disabled={isLoadingSecond}
      >
        Continue
      </Button>
    </form>
  )
}
