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
        <label
          htmlFor='journeyName'
          className='block mb-3 text-[14px] font-normal text-[#101828] text-left'
          style={{ marginLeft: 8 }}
        >
          Journey Name
        </label>
        <input
          id='journeyName'
          type='text'
          value={journeyName}
          onChange={e => setJourneyName(e.target.value)}
          className='w-full rounded-[8px]  border border-[#E4E4E7] bg-white px-4 py-2 text-[14px] font-semibold  shadow-none outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-[#232323] placeholder:opacity-60'
          placeholder='Journey name'
        />
      </div>
    )
  }

  if (!isEdit) {
    return (
      <p className='mb-6 mt-2 text-[14px] text-muted-foreground'>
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
