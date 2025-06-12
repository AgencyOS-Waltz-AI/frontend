interface SubjectSectionProps {
    subject: string
    onSubjectChange: (value: string) => void
  }
  
  export const SubjectSection = ({
    subject,
    onSubjectChange
  }: SubjectSectionProps) => (
    <div>
      <h3 className='mb-4 text-lg font-medium text-gray-900'>
        What is the subject line for this email?
      </h3>
      <input
        type='text'
        value={subject}
        onChange={(e) => onSubjectChange(e.target.value)}
        placeholder='Enter the subject of your message'
        className='w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
      />
    </div>
  )