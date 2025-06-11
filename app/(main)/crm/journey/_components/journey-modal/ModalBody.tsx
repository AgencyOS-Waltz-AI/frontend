import React from 'react'
import Input from '@/components/ui/Input'

interface ModalBodyProps {
  isEdit: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  modalProps: any
  journeyName: string
  setJourneyName: (name: string) => void
  currentName?: string
}

export const ModalBody: React.FC<ModalBodyProps> = ({
  isEdit,
  modalProps,
  journeyName,
  setJourneyName,
  currentName
}) => {
  React.useEffect(() => {
    if (isEdit && currentName) {
      setJourneyName(currentName)
    }
  }, [isEdit, currentName, setJourneyName])

  if (isEdit) {
    return (
      <div className='py-4'>
        <input
          type='text'
          value={journeyName}
          onChange={e => setJourneyName(e.target.value)}
          className='w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          placeholder='Enter journey name'
        />
      </div>
    )
  }

  if (!isEdit) {
    return (
      <p className='mb-6 mt-2 text-sm text-muted-foreground'>
        {modalProps?.description}
      </p>
    )
  }

  return (
    <div className='mt-4'>
      <Input
        id='journeyName'
        type='text'
        label='Journey Name'
        name='journeyName'
        value={journeyName}
        onChange={setJourneyName}
        placeholder='Enter journey name'
        variant='plain'
      />
    </div>
  )
}
