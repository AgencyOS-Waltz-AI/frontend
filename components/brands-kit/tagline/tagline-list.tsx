import Button from '@/components/ui/Button'
import { Loader2, Pencil, Trash2 } from 'lucide-react'

export interface Tagline {
  id: string
  title: string
}

interface TaglineListProps {
  tagline: string
  onEdit: (tagline: string) => void
  onDelete: (id: string) => void
  loading: boolean
}

export default function TaglineList({
  tagline,
  onEdit,
  onDelete,
  loading
}: TaglineListProps) {
  return (
    <div className='space-y-4'>
      <div
        className='flex items-center justify-between'
        style={{
          width: '100%',
          maxWidth: '312px',
          height: '48px',
          borderRadius: '8px',
          border: '1px solid #D3D6DA',
          padding: '10px',
          gap: '10px',
          background: '#fff'
        }}
      >
        <span className='truncate text-[16px] font-normal text-gray-900'>{tagline}</span>
        <div className='flex gap-[10px]'>
          <Button
            variant='cta'
            size='icon'
            onClick={() => onEdit(tagline)}
            className='h-8 w-8 bg-primary-50 text-primary-500'
          >
            <Pencil className='h-4 w-4' />
          </Button>
          <Button
            variant='cta'
            size='icon'
            onClick={() => onDelete(tagline)}
            className='h-8 w-8 text-red-500 hover:text-red-600 bg-red-100'
          >
            {loading ? (
              <Loader2 className='h-4 w-4 animate-spin' />
            ) : (
              <Trash2 className='h-4 w-4' />
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
