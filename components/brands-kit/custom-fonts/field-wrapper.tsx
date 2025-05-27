import { FieldWrapperProps } from './types'

export default function FieldWrapper({
  label,
  children,
  className = ''
}: FieldWrapperProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className='mb-1 block text-xs font-semibold text-gray-700'>
        {label}
      </label>
      {children}
    </div>
  )
}
