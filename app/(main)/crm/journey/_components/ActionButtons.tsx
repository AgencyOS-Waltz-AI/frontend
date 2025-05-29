import Image from 'next/image'
import { JourneyModalType } from './types'

interface ActionButtonsProps {
  status: string
  setModalType: (type: JourneyModalType) => void
}

const ActionButtons = ({ status, setModalType }: ActionButtonsProps) => {
  switch (status) {
    case 'DRAFTED':
      return (
        <div className='h-5 w-5 cursor-not-allowed opacity-50'>
          <Image
            src='/images/playLight.svg'
            alt='Activation Disabled'
            width={20}
            height={20}
          />
        </div>
      )

    case 'PAUSED':
      return (
        <>
          <div
            className='h-5 w-5 cursor-pointer'
            onClick={() => setModalType('activate')}
          >
            <Image
              src='/images/play.svg'
              alt='Activate Journey'
              width={20}
              height={20}
            />
          </div>
          <div
            className='h-5 w-5 cursor-pointer'
            onClick={() => setModalType('deactivate')}
          >
            <Image
              src='/images/stop.svg'
              alt='Deactivate Journey'
              width={20}
              height={20}
            />
          </div>
        </>
      )

    case 'ACTIVE':
      return (
        <>
          <div
            className='h-5 w-5 cursor-pointer'
            onClick={() => setModalType('pause')}
          >
            <Image
              src='/images/pause.svg'
              alt='Pause Journey'
              width={16}
              height={16}
            />
          </div>
          <div
            className='h-5 w-5 cursor-pointer'
            onClick={() => setModalType('deactivate')}
          >
            <Image
              src='/images/stop.svg'
              alt='Deactivate Journey'
              width={20}
              height={20}
            />
          </div>
        </>
      )

    case 'DEACTIVATED':
      return (
        <div
          className='h-5 w-5 cursor-pointer'
          onClick={() => setModalType('activate')}
        >
          <Image
            src='/images/play.svg'
            alt='Activate Journey'
            width={20}
            height={20}
          />
        </div>
      )

    default:
      return null
  }
}

export default ActionButtons
