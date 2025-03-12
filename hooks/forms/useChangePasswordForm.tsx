import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'

export const passwordSchema = z
  .string()
  .min(8, 'Password length should be at least 8 characters')
  .max(24, 'Password cannot exceed more than 24 characters')
  .refine(value => !/\s/.test(value), {
    message: 'Password must not contain spaces'
  })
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

export const changePasswordFormSchema = z
  .object({
    oldPassword: z
      .string()
      .min(6, 'Password length should be at least 6 characters')
      .refine(v => !/\s/.test(v), {
        message: 'Password must not contain spaces'
      }),
    newPassword1: passwordSchema,
    newPassword2: z.string().min(1, 'This field is required')
  })
  .refine(
    data => {
      if (!data.newPassword2) {
        return true
      }
      return data.newPassword1 === data.newPassword2
    },
    {
      message: "Passwords don't match",
      path: ['newPassword2']
    }
  )

export const useChangePasswordForm = () => {
  const {
    register,
    formState: { errors, touchedFields },
    handleSubmit,
    watch,
    trigger
  } = useForm({
    resolver: zodResolver(changePasswordFormSchema),
    mode: 'onChange',
    reValidateMode: 'onChange'
  })

  const [newPassword1, newPassword2] = watch(['newPassword1', 'newPassword2'])

  useEffect(() => {
    if (touchedFields.newPassword2) {
      trigger('newPassword2')
    }
  }, [newPassword1, newPassword2, touchedFields.newPassword2, trigger])

  const newPassword1Checks = {
    isMinMaxLength: newPassword1?.length >= 8 && newPassword1?.length <= 24,
    hasLowercase: /[a-z]/.test(newPassword1 || ''),
    hasUppercase: /[A-Z]/.test(newPassword1 || ''),
    hasDigit: /[0-9]/.test(newPassword1 || ''),
    hasSpecialChar: /[^a-zA-Z0-9]/.test(newPassword1 || '')
  }

  const newPassword2Checks = {
    hasSomething: !!newPassword2
  }

  const arePasswordsMatching =
    newPassword1?.trim() &&
    newPassword2?.trim() &&
    newPassword1.trim() === newPassword2.trim()

  const onSubmit = (cb: (data: FieldValues) => void) => handleSubmit(cb)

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
