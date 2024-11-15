// 'use client'
// import { useModal } from '@/providers/modal-provider'
// import React from 'react'
// import { ButtonSchadcnui } from '@/components/ui/ButtonSchadcnui'
// import CustomModal from '@/components/ui/custom-modal'
// import UploadMediaForm from '../forms/upload-media'

// type Props = {
//   subaccountId: string
// }

// const MediaUploadButton = ({ subaccountId }: Props) => {
//   const { isOpen, setOpen, setClose } = useModal()

//   return (
//     <ButtonSchadcnui
//       onClick={() => {
//         setOpen(
//           <CustomModal
//             title='Upload Media'
//             subheading='Upload a file to your media bucket'
//           >
//             <UploadMediaForm subaccountId={subaccountId}></UploadMediaForm>
//           </CustomModal>
//         )
//       }}
//     >
//       Upload
//     </ButtonSchadcnui>
//   )
// }

// export default MediaUploadButton
