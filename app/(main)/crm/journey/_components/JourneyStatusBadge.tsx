import clsx from 'clsx'

const statusColors: Record<string, string> = {
  active: 'bg-[#A4DE1B] text-black',
  paused: 'bg-[#9B56FE] text-white',
  inactive: 'bg-[#EDEDED] text-gray-800',
  drafted: 'bg-[#EDEDED] text-gray-800'
}

const JourneyStatusBadge = ({ status }: { status: string }) => {
  return (
    <span
      className={clsx(
        'mt-1 inline-block rounded-[24px] px-3 py-1 text-xs',
        statusColors[status.toLocaleLowerCase()]
      )}
    >
      {status === 'DRAFTED' ? 'INACTIVE' : status}
    </span>
  )
}

export default JourneyStatusBadge
