
import { useSignupFormSecondStep, useSignupFormThirdStep } from '@/hooks/forms/useSignupForm'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { employeesOptions, industriesOptions, waltzAIUseOptions, roleOptions } from '@/utils/constants'
import { FieldValues } from 'react-hook-form'
import { useState } from 'react'

interface ISignupFormSecondProps {
  firstStepData: FieldValues
  moveToThirdStep: (data: FieldValues) => void
}

export default function SignupFormSecond({
  firstStepData,
  moveToThirdStep
}: ISignupFormSecondProps) {
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [nameData, setNameData] = useState<FieldValues>({})
  const { register: registerName, handleSubmit: handleSubmitSecond, errors: errorsSecond, isLoading: isLoadingSecond } = useSignupFormSecondStep() 
  const { register: registerCompany, control: controlThird , handleSubmit: handleSubmitThird, onSubmit, isLoading: isLoadingThird, errors: errorsThird, reset: resetCompany } = useSignupFormThirdStep()


  const handleNameSubmit = async (inputData: FieldValues) => {
    console.log("name data input", inputData)
    setNameData(inputData)
    setShowCompanyForm(true)
    moveToThirdStep({ 
      ...firstStepData, 
      ...inputData,
      showCompanyForm: true 
    })
    resetCompany({
      companyName: '',
      industry: '',
      employees: '',
      aiUsageIntent: [],
      businessRole: ''
    })
  }

  const handleCompanySubmit = async (companyData: FieldValues) => {
    const combinedData = {
      ...firstStepData,  // Email and password data
      ...nameData,       // First and last name
      ...companyData ,    // Company details
      showCompanyForm: false 


    }
    console.log("combined data", combinedData)
    const response = await onSubmit(firstStepData,combinedData)
    if (response.success) {
      moveToThirdStep(combinedData)
    }
  }

  if (!showCompanyForm) {
    return (
      <form onSubmit={handleSubmitSecond(handleNameSubmit)}>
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
          variant='primary'
          size='black'
          className='mt-10 w-full rounded-[40px]'
          disabled={isLoadingSecond}
        >
          Continue
        </Button>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmitThird(handleCompanySubmit)}>
        <FormInput
        type='text'
        variant='primary'
        placeholder="Company's name"
        label="Company's name"
        id='signup-form-companyName'
        labelClassName='text-ui-black'
        {...registerCompany('companyName')}
        error={errorsThird.companyName?.message}
        disabled={isLoadingThird}
      />
      <FormSelect
        id='signup-form-industry'
        options={industriesOptions}
        label='Select an industry'
        control={controlThird}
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
        control={controlThird}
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
        control={controlThird}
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
        control={controlThird}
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
        variant='primary'
        size='black'
        className='mt-10 w-full rounded-[40px]'
        disabled={isLoadingThird}
      >
        Start Building
      </Button>
    </form>
  )
}