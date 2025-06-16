import clsx from 'clsx'

const statusColors: Record<string, string> = {
  active: 'bg-[#EBF9ED]',
  paused: 'bg-[#ECE9FB]',
  inactive: 'bg-[#DBDEE1]',
  drafted: 'bg-[#DBDEE1]'
}

const JourneyStatusBadge = ({ status }: { status: string }) => {
  return (
    <span
      className={clsx(
        'mt-1 inline-block rounded-[6px] px-3 py-1 text-xs text-black',
        statusColors[status.toLocaleLowerCase()]
      )}
    >
      {status}
    </span>
  )
}

export default JourneyStatusBadge
