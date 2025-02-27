import { zodResolver } from '@hookform/resolvers/zod'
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

export const changePasswordFormSchema = z
  .object({
    oldPassword: z
      .string()
      .min(6, 'Password length should be at least 6 characters'),
    newPassword1: passwordSchema,
    newPassword2: passwordSchema
  })
  .refine(data => data.newPassword1 === data.newPassword2, {
    message: "Passwords don't match",
    path: ['newPassword2']
  })

export const useChangePasswordForm = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    watch
  } = useForm({
    resolver: zodResolver(changePasswordFormSchema),
    mode: 'onChange'
  })

  const [newPassword1, newPassword2] = watch(['newPassword1', 'newPassword2'])

  const passwordChecks = (password: string) => ({
    isMinMaxLength: password.length >= 8 && password.length <= 24,
    hasLowercase: /[a-z]/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasDigit: /[0-9]/.test(password),
    hasSpecialChar: /[^a-zA-Z0-9]/.test(password)
  })

  const newPassword1Checks = passwordChecks(newPassword1 || '')
  const newPassword2Checks = passwordChecks(newPassword2 || '')

  const arePasswordsMatching =
    newPassword1?.trim() &&
    newPassword2?.trim() &&
    newPassword1 === newPassword2

  const onSubmit = (cb: (data: FieldValues) => void) => {
    return handleSubmit((inputData: FieldValues) => {
      cb(inputData)
    })
  }

  return {
    register,
    errors,
    watch,
    onSubmit,
    passwordChecks: {
      newPassword1: newPassword1Checks,
      newPassword2: newPassword2Checks,
      arePasswordsMatching
    }
  }
}
