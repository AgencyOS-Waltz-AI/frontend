// import { BuilderBtns } from '@/types/projectTypes'
// import Image from 'next/image'
// import React from 'react'

// type Props = {}

// const ImagePlaceholder = (props: Props) => {
//   const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
//     if (type === null) return
//     e.dataTransfer.setData('componentType', type)
//   }
//   return (
//     <div
//       draggable
//       onDragStart={e => handleDragStart(e, 'image')}
//       className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
//     >
//       <Image
//         src={
//           'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA4CAMAAACfWMssAAAAYFBMVEX///8AAADIyMhVVVXw8PDPz88RERH19fXq6uq/v79JSUnU1NShoaGYmJi2trbCwsKvr69iYmJtbW2Ojo7g4OA+Pj55eXkZGRk2NjZdXV0fHx8pKSlnZ2cuLi6Dg4MICAjdrf6lAAABJ0lEQVRIie2SW5ODIAyFOQVFLlVbL1Xb6v//lxsITtudWR/2rTN8DybqOQkEhMhkMpkvQv/TV00clSk46U1/pC+alMwwnCyoYixT/AOLVAAoOXOQIXicqb161yrejY4fZTLegaAMPHCiv1THlMCzEAprvRWiI8WsRGVZmYwtAlxRYRFiROMw1S0tWOOJ0nW4mA6jALyR8Lsx+nDllmf4ClZcYJzz6DRAY8IQBiZqrL1z2JJxZSMcO7fSknbaq4WCiprx1hk29uktViUMgmwMc640bTd4cKNHTUO8xs5slLsR9T5rHZrgQUvRbGxxWy25ZgzrhCYaG7xIRxIHrMZlk4XQQ3xrLO4h8ROmltYjw1G/6I4O/Rce7xxel09OHxxe0Ewmk/k+fgAHRwpURwMkuAAAAABJRU5ErkJggg=='
//         }
//         alt='Image'
//         height={100}
//         width={100}
//       />
//     </div>
//   )
// }

// export default ImagePlaceholder
import { BuilderBtns } from '@/types/projectTypes'
import { Image } from 'lucide-react'
import React from 'react'

// type Props = {}

// const VideoPlaceholder = (props: Props) => {
const ImagePlaceholder = () => {
  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      data-testid='image-placeholder'
      draggable
      onDragStart={e => handleDragStart(e, 'image')}
      className='flex h-14 w-14 items-center justify-center rounded-lg bg-muted'
    >
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <Image size={40} className='text-muted-foreground' />
    </div>
  )
}

export default ImagePlaceholder
