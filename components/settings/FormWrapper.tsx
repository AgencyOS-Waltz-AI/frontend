interface FormWrapperProps {
  title: string
  children: React.ReactNode
}

const FormWrapper = ({ title, children }: FormWrapperProps) => {
  return (
    <div className='rounded-lg border border-gray-200'>
      <div className='border-b border-gray-200 px-6 py-4'>
        <h4 className='font-figtree text-base font-semibold'>{title}</h4>
      </div>
      <div className='p-6'>{children}</div>
    </div>
  )
}

export default FormWrapper
