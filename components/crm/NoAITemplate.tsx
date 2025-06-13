import Image from 'next/image'
import Button from '@/components/ui/Button'
import { Sparkles } from 'lucide-react'

interface IProps {
  onAdd: () => void
}

export function NoAITemplate({ onAdd }: IProps) {
  return (
    <div className='mt-10 flex flex-col items-center justify-center'>
      <Image
        src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//Empty.svg'
        alt='No data available'
        width={192}
        height={192}
      />
      <h2 className='mt-6 text-2xl font-semibold text-[#5C6167]'>
        There are no templates found under &quot;With Walter&quot;
      </h2>
      <p className='mt-2 text-sm text-[#9BA2AB] font-normal'>
        You can create a new template with Walter by clicking on button below
      </p>
      <div className='mt-6 flex gap-4'>
        <Button
          onClick={onAdd}
          className='flex items-center gap-2 rounded-full bg-[#FE6434] px-6 py-2 font-medium text-white shadow-md transition hover:bg-[#FE6434]/90'
        >
          Create Template
        </Button>
      </div>
    </div>
  )
}
