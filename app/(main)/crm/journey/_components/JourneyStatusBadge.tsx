import clsx from 'clsx'

const statusColors: Record<string, string> = {
  active: 'bg-[#EBF9ED] text-[#165020]',
  paused: 'bg-[#ECE9FB] text-[#291D68]',
  inactive: 'bg-[#DBDEE1] text-[#42474D]',
  drafted: 'bg-[#DBDEE1] text-[#42474D]'
}

const JourneyStatusBadge = ({ status }: { status: string }) => {
  return (
    <span
      className={clsx(
        'mt-1 inline-block rounded-[6px] px-3 py-1 text-[14px] text-[600]',
        statusColors[status.toLocaleLowerCase()]
      )}
    >
      {status}
    </span>
  )
}

export default JourneyStatusBadge
