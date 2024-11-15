import { FolderPlus } from 'lucide-react'
import Link from 'next/link'

export default function AddFolder() {
  return (
    <button className='hover hover:text-lightGray rounded-2xl bg-ui-lightGray p-3 duration-100 ease-in-out hover:bg-ui-darkGray [&>svg]:hover:text-white'>
      <Link href='/builder'>
        <FolderPlus className='duration-100 ease-in-out' />
      </Link>
    </button>
  )
}
