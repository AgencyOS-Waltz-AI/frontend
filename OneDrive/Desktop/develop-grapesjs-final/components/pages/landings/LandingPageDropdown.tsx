export default function LandingPageDropdown() {
  return (
    <div className='absolute -right-4 top-8 z-10 flex w-[200px] flex-col rounded-2xl border border-black bg-white'>
      <div className='absolute right-4 top-[-10px]'>
        <div className='h-0 w-0 border-b-[10px] border-l-[10px] border-r-[10px] border-b-black border-l-transparent border-r-transparent'></div>
      </div>

      <button className='border-b border-ui-gray px-3 py-2'>Option 1</button>
      <button className='border-b border-ui-gray px-3 py-2'>Option 2</button>
      <button className='px-3 py-2'>Option 3</button>
    </div>
  )
}
