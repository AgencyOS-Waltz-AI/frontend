import { useSignupFormSecondStep } from '@/hooks/forms/useSignupForm'
import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { employeesOptions, industriesOptions } from '@/utils/constants'
import { FieldValues } from 'react-hook-form'

interface ISignupFormSecondProps {
  firstStepData: FieldValues
  moveToThirdStep: (data: FieldValues) => void
}

export default function SignupFormSecond({
  firstStepData,
  moveToThirdStep
}: ISignupFormSecondProps) {
  const { register, control, handleSubmit, onSubmit, isLoading, errors } =
    useSignupFormSecondStep()

  const sendOTP = async (inputData: FieldValues) => {
    const response = await onSubmit(firstStepData, inputData)
    if (response.success) {
      moveToThirdStep(inputData)
    }
  }

  return (
    <form onSubmit={handleSubmit(inputData => sendOTP(inputData))}>
      <FormInput
        type='text'
        variant='black'
        placeholder="Company's name"
        label="Company's name"
        id='signup-form-companyName'
        labelClassName='text-ui-black'
        {...register('companyName')}
        error={errors.companyName?.message}
        disabled={isLoading}
      />
      <FormSelect
        id='signup-form-industry'
        options={industriesOptions}
        label='Industry'
        control={control}
        name='industry'
        error={errors.industry?.message}
        wrapperClassName='mt-6'
        labelClassName='text-ui-black'
        disabled={isLoading}
      />
      <FormSelect
        id='signup-form-employees'
        options={employeesOptions}
        label='Number of employees'
        control={control}
        name='employees'
        error={errors.employees?.message}
        wrapperClassName='mt-6'
        labelClassName='text-ui-black'
        disabled={isLoading}
      />
      <Button
        type='submit'
        variant='black'
        size='black'
        className='mt-7 w-full'
        disabled={isLoading}
      >
        Finish Sign up
      </Button>
    </form>
  )
}
