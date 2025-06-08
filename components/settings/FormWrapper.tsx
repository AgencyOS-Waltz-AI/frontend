interface FormWrapperProps {
  title: string
  children: React.ReactNode
}

const FormWrapper = ({ title, children }: FormWrapperProps) => {
  return (
    <div className='rounded-lg border border-gray-100'>
      <div className='border-b border-gray-100 px-6 py-4'>
        <h4 className='text-gray-900 text-base font-semibold'>{title}</h4>
      </div>
      <div className='p-6'>{children}</div>
    </div>
  )
}

export default FormWrapper
