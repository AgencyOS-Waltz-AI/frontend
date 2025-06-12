interface PasswordValidationProps {
  password: string;
  showPasswordsMatch?: boolean;
  confirmPassword?: string;
}

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.3523 6.35372C11.5475 6.15845 11.5475 5.84187 11.3523 5.64661C11.157 5.45135 10.8404 5.45135 10.6451 5.64661L6.66536 9.62639L5.01892 7.97994C4.82366 7.78468 4.50707 7.78468 4.31181 7.97994C4.11655 8.17521 4.11655 8.49179 4.31181 8.68705L6.31181 10.687C6.50707 10.8823 6.82366 10.8823 7.01892 10.687L11.3523 6.35372Z" fill="currentColor"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M1.86793 12.6668C1.33203 11.7386 1.33203 10.4925 1.33203 8.00016C1.33203 5.50785 1.33203 4.2617 1.86793 3.3335C2.219 2.72542 2.72395 2.22047 3.33203 1.86939C4.26023 1.3335 5.50639 1.3335 7.9987 1.3335C10.491 1.3335 11.7372 1.3335 12.6654 1.86939C13.2734 2.22047 13.7784 2.72542 14.1295 3.3335C14.6654 4.2617 14.6654 5.50785 14.6654 8.00016C14.6654 10.4925 14.6654 11.7386 14.1295 12.6668C13.7784 13.2749 13.2734 13.7799 12.6654 14.1309C11.7372 14.6668 10.491 14.6668 7.9987 14.6668C5.50639 14.6668 4.26023 14.6668 3.33203 14.1309C2.72395 13.7799 2.219 13.2749 1.86793 12.6668ZM13.6025 5.17055C13.5418 4.50081 13.4289 4.12003 13.2634 3.8335C13.0001 3.37744 12.6214 2.99872 12.1654 2.73542C11.8788 2.56999 11.4981 2.4571 10.8283 2.3964C10.1448 2.33445 9.26326 2.3335 7.9987 2.3335C6.73414 2.3335 5.85258 2.33445 5.16909 2.3964C4.49934 2.4571 4.11857 2.56999 3.83203 2.73542C3.37597 2.99872 2.99726 3.37744 2.73395 3.8335C2.56852 4.12003 2.45564 4.50081 2.39494 5.17055C2.33299 5.85405 2.33203 6.7356 2.33203 8.00016C2.33203 9.26472 2.33299 10.1463 2.39494 10.8298C2.45564 11.4995 2.56852 11.8803 2.73396 12.1668C2.99726 12.6229 3.37597 13.0016 3.83203 13.2649C4.11857 13.4303 4.49934 13.5432 5.16909 13.6039C5.85258 13.6659 6.73414 13.6668 7.9987 13.6668C9.26326 13.6668 10.1448 13.6659 10.8283 13.6039C11.4981 13.5432 11.8788 13.4303 12.1654 13.2649C12.6214 13.0016 13.0001 12.6229 13.2634 12.1668C13.4289 11.8803 13.5418 11.4995 13.6025 10.8298C13.6644 10.1463 13.6654 9.26472 13.6654 8.00016C13.6654 6.7356 13.6644 5.85405 13.6025 5.17055Z" fill="currentColor"/>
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
          <CheckIcon />
        </div>
        <span className={`text-sm ${validations.minLength ? 'text-green-500' : 'text-gray-600'}`}>
          Must contain at least 8 characters
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <div className={`text-${validations.hasUpperAndLowerCase ? 'green-500' : 'gray-400'}`}>
          <CheckIcon />
        </div>
        <span className={`text-sm ${validations.hasUpperAndLowerCase ? 'text-green-500' : 'text-gray-600'}`}>
          One Uppercase and Lowercase letter
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className={`text-${validations.hasNumberAndSpecialChar ? 'green-500' : 'gray-400'}`}>
          <CheckIcon />
        </div>
        <span className={`text-sm ${validations.hasNumberAndSpecialChar ? 'text-green-500' : 'text-gray-600'}`}>
          Including a number and a special character
        </span>
      </div>
      
      {/* Commented out for now - may be used in future */}
      {showPasswordsMatch && (
        <div className="flex items-center gap-2">
          <div className={`text-${validations.passwordsMatch ? 'green-500' : 'gray-400'}`}>
            <CheckIcon />
          </div>
          <span className={`text-sm ${validations.passwordsMatch ? 'text-green-500' : 'text-gray-600'}`}>
            Passwords match
          </span>
        </div>
      )}
    </div>
  )
}