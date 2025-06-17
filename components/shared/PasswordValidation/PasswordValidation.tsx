interface PasswordValidationProps {
  password: string;
  showPasswordsMatch?: boolean;
  confirmPassword?: string;
}

const CheckIconOutline = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M13.9834 8.15023C14.2275 7.90616 14.2275 7.51043 13.9834 7.26635C13.7394 7.02227 13.3436 7.02227 13.0996 7.26635L8.95817 11.4077L6.90011 9.34968C6.65603 9.10561 6.26031 9.10561 6.01623 9.34968C5.77215 9.59376 5.77215 9.98949 6.01623 10.2336L8.51623 12.7336C8.76031 12.9776 9.15603 12.9776 9.40011 12.7336L13.9834 8.15023Z" fill="currentColor"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.3332 9.99996C18.3332 14.6023 14.6022 18.3333 9.99984 18.3333C5.39746 18.3333 1.6665 14.6023 1.6665 9.99996C1.6665 5.39759 5.39746 1.66663 9.99984 1.66663C14.6022 1.66663 18.3332 5.39759 18.3332 9.99996ZM17.0832 9.99996C17.0832 13.912 13.9119 17.0833 9.99984 17.0833C6.08782 17.0833 2.9165 13.912 2.9165 9.99996C2.9165 6.08794 6.08782 2.91663 9.99984 2.91663C13.9119 2.91663 17.0832 6.08794 17.0832 9.99996Z" fill="currentColor"/>
  </svg>
)

const CheckIconFilled = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99984 18.3334C14.6022 18.3334 18.3332 14.6024 18.3332 10C18.3332 5.39765 14.6022 1.66669 9.99984 1.66669C5.39746 1.66669 1.6665 5.39765 1.6665 10C1.6665 14.6024 5.39746 18.3334 9.99984 18.3334ZM13.9834 8.1503C14.2275 7.90622 14.2275 7.51049 13.9834 7.26641C13.7394 7.02233 13.3436 7.02233 13.0996 7.26641L8.95817 11.4078L6.90011 9.34975C6.65603 9.10567 6.26031 9.10567 6.01623 9.34975C5.77215 9.59382 5.77215 9.98955 6.01623 10.2336L8.51623 12.7336C8.76031 12.9777 9.15603 12.9777 9.40011 12.7336L13.9834 8.1503Z" fill="currentColor"/>
  </svg>
)

export const PasswordValidation = ({ password, showPasswordsMatch = false, confirmPassword }: PasswordValidationProps) => {
  // Extract validation criteria from password (same logic as zod schema)
  const validations = {
    minLength: (password?.length || 0) >= 8,
    hasUpperAndLowerCase: /(?=.*[A-Z])(?=.*[a-z])/.test(password || ''),
    hasNumberAndSpecialChar: /^(?=.*\d)(?=.*[!@#$%^&*()_\-+={}|;:'",<.>/?]).+$/.test(password || ''),
    passwordsMatch: showPasswordsMatch ? (password === confirmPassword && password !== undefined && password !== '') : true
  }

  return (
    <div className="mt-4 space-y-2">
      <div className="flex items-center gap-2">
        <div className={`text-${validations.minLength ? 'green-500' : 'gray-400'}`}>
          {validations.minLength ? <CheckIconFilled /> : <CheckIconOutline />}
        </div>
        <span className={`text-sm ${validations.minLength ? 'text-green-500' : 'text-gray-600'}`}>
          Must contain at least 8 characters
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <div className={`text-${validations.hasUpperAndLowerCase ? 'green-500' : 'gray-400'}`}>
          {validations.hasUpperAndLowerCase ? <CheckIconFilled /> : <CheckIconOutline />}
        </div>
        <span className={`text-sm ${validations.hasUpperAndLowerCase ? 'text-green-500' : 'text-gray-600'}`}>
          One Uppercase and Lowercase letter
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className={`text-${validations.hasNumberAndSpecialChar ? 'green-500' : 'gray-400'}`}>
          {validations.hasNumberAndSpecialChar ? <CheckIconFilled /> : <CheckIconOutline />}
        </div>
        <span className={`text-sm ${validations.hasNumberAndSpecialChar ? 'text-green-500' : 'text-gray-600'}`}>
          Including a number and a special character
        </span>
      </div>
      
      {showPasswordsMatch && (
        <div className="flex items-center gap-2">
          <div className={`text-${validations.passwordsMatch ? 'green-500' : 'gray-400'}`}>
            {validations.passwordsMatch ? <CheckIconFilled /> : <CheckIconOutline />}
          </div>
          <span className={`text-sm ${validations.passwordsMatch ? 'text-green-500' : 'text-gray-600'}`}>
            Passwords match
          </span>
        </div>
      )}
    </div>
  )
}