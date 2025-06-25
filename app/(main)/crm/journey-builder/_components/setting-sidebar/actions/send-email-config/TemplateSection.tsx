import Image from 'next/image'

interface TemplateSectionProps {
  setIsEmailModalOpen: (value: boolean) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  selectedTemplate: any
  onDelete: () => void
}

export const TemplateSection = ({
  setIsEmailModalOpen,
  selectedTemplate,
  onDelete
}: TemplateSectionProps) => {
  return (
    <div>
      <h3 className='text-lg font-medium text-gray-900'>Email</h3>
      {!selectedTemplate ? (
        <div className='mt-2 rounded-lg bg-gray-50 p-8'>
          <div className='flex flex-col items-center justify-center text-center'>
            <Image
              src='/images/undraw_website-builder.svg'
              alt='Email template'
              className='mb-4 h-32 w-32'
              width={25}
              height={25}
            />
            <p className='mb-4 text-gray-600'>
              Select an existing template, or create new one with Walter
            </p>
            <button
              onClick={() => setIsEmailModalOpen(true)}
              className='rounded-full bg-[#FE6434] px-6 py-2 text-white'
            >
              Select template
            </button>
          </div>
        </div>
      ) : (
        <div className='mt-2 flex flex-col rounded-lg border border-gray-200 bg-white p-4'>
          <div className='mb-4 flex items-center justify-between'>
            <h4 className='font-medium'>{selectedTemplate?.name}</h4>
          </div>
          <div className='flex space-x-2'>
            <button
              className='text-gray-400 hover:text-gray-600'
              onClick={() => setIsEmailModalOpen(true)}
            >
              <Image
                src='/images/edit-template.svg'
                alt='Edit'
                width={20}
                height={20}
              />
            </button>
            {/* <button className='text-gray-400 hover:text-gray-600'>
                <Image
                  src='/images/eye.svg'
                  alt='Preview'
                  width={20}
                  height={20}
                />
              </button> */}
            <button
              className='text-gray-400 hover:text-gray-600'
              onClick={onDelete}
            >
              <Image
                src='/images/trash.svg'
                alt='Delete'
                width={20}
                height={20}
              />
            </button>
          </div>
          <div className='mt-2 h-[400px] rounded-lg bg-gray-50 p-8'>
            {selectedTemplate?.content && (
              <div className='h-full overflow-auto'>
                <iframe
                  srcDoc={`
                    <!DOCTYPE html>
                    <html>
                      <head>
                        <style>${selectedTemplate.content.css}</style>
                      </head>
                      <body>
                        ${selectedTemplate.content.html}
                      </body>
                    </html>
                  `}
                  className='h-full w-full border-0'
                  title='Email template preview'
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
