import {
  checkEmail,
  signup
  // signup
} from '@/app/(main)/agency/(auth)/actions'
import { employeesOptions, industriesOptions } from '@/utils/constants'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'

export const passwordSchema = z
  .string()
  .min(8, 'Password length should be at least 8 characters')
  .max(24, 'Password cannot exceed more than 24 characters')
  .refine(value => /[a-z]/.test(value), {
    message: 'Password must contain at least one lowercase letter'
  })
  .refine(value => /[A-Z]/.test(value), {
    message: 'Password must contain at least one uppercase letter'
  })
  .refine(value => /[0-9]/.test(value), {
    message: 'Password must contain at least one digit'
  })
  .refine(value => /[^a-zA-Z0-9]/.test(value), {
    message: 'Password must contain at least one special character'
  })
  .refine(value => /[\W_]/.test(value), {
    message: 'Password must contain at least one special character'
  })

export const signupFormSchemaFirstStep = z.object({
  email: z.string().email({ message: 'Enter a valid email' }),
  password: passwordSchema,
  agreeToTerms: z.boolean().refine(val => val === true, {
    message:
      'You must agree to the Waltz-AI Terms and conditions and Privacy Notice.'
  })
})
export type SignupFormFirstStepValues = z.infer<
  typeof signupFormSchemaFirstStep
>

const industryValues = industriesOptions.map(industry => industry.value) as [
  string,
  ...string[]
]
const employeeValues = employeesOptions.map(option => option.value) as [
  string,
  ...string[]
]

export const signupFormSchemaSecondStep = z.object({
  companyName: z
    .string()
    .min(1, { message: 'Company name is required' })
    .max(100, {
      message: 'Company name cannot exceed more than 100 characters'
    }),
  industry: z.enum(industryValues, {
    errorMap: () => ({ message: 'Please select a valid industry' })
  }),
  employees: z.enum(employeeValues, {
    errorMap: () => ({ message: 'Please select a valid number of employees' })
  })
  // employees: z.string().refine(value => employeeValues.includes(value), {
  //   message: 'Please select a valid number of employees'
  // })
})

export type SignupFormSecondStepValues = z.infer<
  typeof signupFormSchemaSecondStep
>

export const useSignupFormFirstStep = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError
  } = useForm({
    resolver: zodResolver(signupFormSchemaFirstStep)
  })

  const onSubmit = (cb: (data: FieldValues) => void) => {
    return handleSubmit((inputData: FieldValues) => {
      cb(inputData)
    })
  }

  const checkEmailExistence = async (email: string) => {
    setIsLoading(true)

    const formData = convertToFormData({ email })

    const response = await checkEmail(formData)

    if (response?.error) {
      setError('email', {
        type: 'custom',
        message: response.error
      })

      setIsLoading(false)
      return { success: false }
    }

    setIsLoading(false)
    return { success: true }
  }

  return { register, errors, isLoading, onSubmit, checkEmailExistence }
}

export const useSignupFormSecondStep = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
    control
  } = useForm({
    resolver: zodResolver(signupFormSchemaSecondStep)
  })

  const onSubmit = async (
    firstStepData: FieldValues,
    inputData: FieldValues
  ) => {
    setIsLoading(true)

    const combinedData = { ...firstStepData, ...inputData }
    const formData = convertToFormData(combinedData)

    const response = await signup(formData)

    if (response?.error) {
      // setError('employees', { type: 'custom', message: response.error })
      // Check if response.error is already a string, it will be used as is, if it'snot a string - convert it to a string representation
      setError('employees', {
        type: 'custom',
        message:
          typeof response.error === 'string'
            ? response.error
            : JSON.stringify(response.error || {})
      })
    }

    setIsLoading(false)
    return response
  }

  return { register, control, handleSubmit, onSubmit, isLoading, errors }
}
