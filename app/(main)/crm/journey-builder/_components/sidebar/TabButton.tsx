interface TabButtonProps {
  label: string
  active: boolean
  onClick: () => void
}

const TabButton = ({ label, active, onClick }: TabButtonProps) => {
  const circleColorMap = {
    Triggers: 'bg-[#008E9E]',
    Actions: 'bg-[#0050B2]',
    Rules: 'bg-[#824D07]'
  }

  const color =
    circleColorMap[label as keyof typeof circleColorMap] || 'bg-gray-400'

  return (
    <button
      className={`relative flex min-w-0 flex-1 items-center justify-center gap-2 py-4 text-sm font-semibold ${
        active ? 'text-[#0073FF]' : 'text-[#5C6167] hover:text-gray-800'
      }`}
      onClick={onClick}
    >
      <div className={`h-[16px] w-[16px] rounded-full ${color}`}></div>
      <span className='truncate'>{label}</span>
      {active && (
        <div className='absolute bottom-0 left-0 right-0 h-1 bg-[#FE6434]'></div>
      )}
    </button>
  )
}

export default TabButton
