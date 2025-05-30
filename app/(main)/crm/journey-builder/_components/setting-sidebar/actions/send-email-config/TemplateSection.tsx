import { Eye, PenLine, Trash } from 'lucide-react'

interface TemplateSectionProps {
  showTemplate: boolean
  setIsEmailModalOpen: (value: boolean) => void
}

export const TemplateSection = ({
  showTemplate,
  setIsEmailModalOpen
}: TemplateSectionProps) => (
  <div>
    <h3 className='text-lg font-medium text-gray-900'>Email</h3>
    {!showTemplate ? (
      <div className='mt-2 rounded-lg bg-gray-50 p-8'>
        <div className='flex flex-col items-center justify-center text-center'>
          <img
            src="/images/send-an-email.svg"
            alt="Email template"
            className='mb-4 h-32 w-32'
          />
          <p className='mb-4 text-gray-600'>
            Select an existing template, or create new one with Walter
          </p>
          <button
            onClick={() => setIsEmailModalOpen(true)}
            className='rounded-full bg-blue-600 px-6 py-2 text-white hover:bg-blue-700'
          >
            Select template
          </button>
        </div>
      </div>
    ) : (
      <div className='mt-2 rounded-lg border border-gray-200 bg-white p-4'>
        <div className='flex items-center justify-end space-x-2 mb-4'>
          <button className='text-gray-400 hover:text-gray-600'>
            <Eye className='h-5 w-5' />
          </button>
          <button className='text-gray-400 hover:text-gray-600'>
            <PenLine className='h-5 w-5' />
          </button>
          <button className='text-gray-400 hover:text-gray-600'>
            <Trash className='h-5 w-5' />
          </button>
        </div>
        <div className='h-48 bg-gray-50 rounded-lg'></div>
      </div>
    )}
  </div>
)