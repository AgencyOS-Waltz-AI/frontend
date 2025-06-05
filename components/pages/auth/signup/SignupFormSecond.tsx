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
  roleOptions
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
  const [nameData, setNameData] = useState<FieldValues>({})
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
  const isCompanyFormValid = companyName && companyName.trim().length > 0 && 
                            industry && 
                            employees && 
                            aiUsageIntent && aiUsageIntent.length > 0 && 
                            businessRole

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
    const response = await onSubmit(firstStepData, completeData)
    const wasUpdateAPI = response && typeof response === 'object' && 'success' in response
    
    if (fromPricing || wasUpdateAPI) {   
      if (response?.success || wasUpdateAPI) {
        await new Promise(resolve => setTimeout(resolve, 500))
        moveToThirdStep({ ...companyData, ...response, fromPricingFlow: true })
      } else {
        console.error('Update failed:', response)
        if (!response?.error) {
          await new Promise(resolve => setTimeout(resolve, 500))
          moveToThirdStep({ ...companyData, ...response, fromPricingFlow: true })
        }
      }
    } else {
      
      if (response?.success && response?.agencyId) {
        sessionStorage.removeItem('signupStep')
        sessionStorage.removeItem('signupData')
        sessionStorage.removeItem('firstName')
        sessionStorage.removeItem('lastName')
        await new Promise(resolve => setTimeout(resolve, 500))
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
        const userData = localStorage.getItem('user')
        if (userData) {
          try {
            const user = JSON.parse(userData)
            const userInfo = user.userInfo?.user
            
            if (userInfo) {
              resetCompany({
                companyName: userInfo.companyName || '',
                industry: userInfo.industry || '',
                employees: userInfo.numOfEmployees || '',
                aiUsageIntent: userInfo.aiUsageIntent || [],
                businessRole: userInfo.businessRole || ''
              })
            } 
          } catch (error) {
            console.error('Error parsing user data from localStorage:', error)
          }
        }
      } else {
        resetCompany({
          companyName: '',
          industry: '',
          employees: '',
          aiUsageIntent: [],
          businessRole: ''
        })
        const signupStep = sessionStorage.getItem('signupStep')
        const signupData = sessionStorage.getItem('signupData')
        
        if (signupStep === '4' && signupData) {
          try {
            const parsedData = JSON.parse(signupData)
            if (parsedData.companyData) {
              resetCompany({
                companyName: parsedData.companyData.companyName || '',
                industry: parsedData.companyData.industry || '',
                employees: parsedData.companyData.employees || '',
                aiUsageIntent: parsedData.companyData.aiUsageIntent || [],
                businessRole: parsedData.companyData.businessRole || ''
              })
            }
          } catch (error) {
            console.error('Error parsing session signup data:', error)
          }
        }
      }
    }
  }, [showCompanyForm, resetCompany])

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
        <Button
          type='submit'
          variant='orange'
          size='primary'
          className='mt-10 w-full rounded-[40px]'
          disabled={!isCompanyFormValid || isLoadingThird}
        >
          Start Building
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
