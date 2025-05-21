// import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { passwordSchema } from './useSignupForm'
// import { sendResetPasswordEmail, updatePassword } from '@/app/(main)/agency/(auth)/actions'
import { useRouter } from 'next/navigation'
import { resetPasswordByAccessToken, sendResetPasswordEmail } from '@/lib/auth-service'

export const passwordRecoveryEmailFormSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email' })
})

export const passwordRecoveryFormSchema = z
  .object({
    newPassword: passwordSchema,
    confirmNewPassword: passwordSchema
  })
  .refine(data => data.newPassword === data.confirmNewPassword, {
    path: ['confirmNewPassword'],
    message: 'Passwords do not match'
  })

export type PasswordRecoveryEmailFormValues = z.infer<
  typeof passwordRecoveryEmailFormSchema
>

export type PasswordRecoveryFormValues = z.infer<
  typeof passwordRecoveryFormSchema
>

export const usePasswordRecoveryEmailForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('');



  const {
    register,
    formState: { errors },
    handleSubmit,
    setError
  } = useForm({
    resolver: zodResolver(passwordRecoveryEmailFormSchema)
  })

  // console.log("inputDatao")


  // const onSubmit = async (inputData: FieldValues) => {
  //   // setIsLoading(true)

  //   // const formData = convertToFormData(inputData)
  //   // const response = await emailLogin(formData)

  //   // if (response?.error) {
  //   //   setError('email', { type: 'custom', message: response.error })
  //   // }
  //   // console.log(inputData)

  //   // setIsLoading(false)

  //   // console.log('Submitting data:', inputData);
  //   setIsLoading(true);

  //   const response = await sendResetPasswordEmail(inputData.email);
  //   // console.log("response in funct", response)
    
  //   if (!response.success) {
  //     setError('email', { 
  //       type: 'manual',
  //       message: response.message || 'Something went wrong'
  //     });
  //     setSuccessMessage('');
  //     setIsLoading(false);
  //     return;
  //   }

  //   setSuccessMessage(response.message);
  //   setIsLoading(false);
  //   // handleGoToOTP?.();
  // }
  const onSubmit = async (inputData: FieldValues) => {
    setIsLoading(true);
    setSuccessMessage('');
  
    try {
      const response = await sendResetPasswordEmail(inputData.email)
      if (response.success) {
        setSuccessMessage(response.message)
      }
    } catch (error) {
      console.error('Error during reset password request:', error)

      setError('email', {
        type: 'manual',
        message:
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred'
      })
    } finally {
      setIsLoading(false)
    }
  };
  


  return { register, errors, handleSubmit, onSubmit, isLoading, successMessage }
}

export const usePasswordRecoveryForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('')
  const router = useRouter()


  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setError,
    watch
  } = useForm({
    resolver: zodResolver(passwordRecoveryFormSchema)
  })


  const getQueryParam = (param: string) => {
    if (typeof window === 'undefined') return null;
    const queryParams = new URLSearchParams(window.location.hash.substring(1));
    return queryParams.get(param);
  };

  const onSubmit = async (inputData: FieldValues) => {
    setIsLoading(true);
  
    // const formData = convertToFormData(inputData)
    // const response = await emailLogin(formData)
  
    // if (response?.error) {
    //   setError('confirmNewPassword', { type: 'custom', message: response.error })
    // }
    // console.log(inputData)
  
    // setIsLoading(false)
  
    // if (!userId || !otp) {
    //   setError('newPassword', { 
    //     type: 'manual',
    //     message: 'Invalid reset link' 
    //   });
    //   return;
    // }
  
    const accessToken = getQueryParam("access_token");
    const refreshToken = getQueryParam("refresh_token");
    const errorAccessDenied = getQueryParam("error");
  
    if (errorAccessDenied === "access_denied") {
      setError('newPassword', {
        type: 'manual',
        message: 'Access denied. Please request a new password reset link.',
      });
      setIsLoading(false);
      return;
    }
  
    if (!accessToken || !refreshToken) {
      setError('newPassword', {
        type: 'manual',
        message: 'Invalid reset link',
      });
      setIsLoading(false);
      return;
    }
  
    try {
      const response = await resetPasswordByAccessToken(
        inputData.newPassword,
        accessToken,
        refreshToken
      );
       if (response.success) {
         setSuccessMessage('Password updated successfully! Redirecting...')
       }
  
      // Handle success (e.g., redirect to login)
      // router.push('/agency/signin')
      setTimeout(() => {
        router.push('/agency/signin');
      }, 2000); // Redirect after 2 seconds
    } catch (error) {
      console.log("error", error)
      setError('newPassword', {
        type: 'manual',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      });
      setIsLoading(false);
    }
  
    setIsLoading(false);
  };
  
  return {
    isLoading,
    errors,
    register,
    handleSubmit,
    onSubmit,
    reset,
    watch,
    setError,
    successMessage,
  };
}