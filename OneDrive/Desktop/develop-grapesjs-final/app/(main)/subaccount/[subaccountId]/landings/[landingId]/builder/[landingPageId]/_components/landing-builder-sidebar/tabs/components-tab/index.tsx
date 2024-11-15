// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger
// } from '@/components/ui/accordion'
// // import { BuilderBtns } from '@/types/projectTypes'
// import React from 'react'
// import TextPlaceholder from './text-placeholder'
// import ContainerPlaceholder from './container-placeholder'
// import VideoPlaceholder from './video-placeholder'
// import TwoColumnsPlaceholder from './two-columns-placeholder'
// import ThreeColumnsPlaceholder from './three-columns-placeholder'
// import FourColumnsPlaceholder from './four-columns-placeholder'
// import TwoRowsPlaceholder from './two-rows-placeholder'
// import ThreeRowsPlaceholder from './three-rows-placeholder'
// import LinkPlaceholder from './link-placeholder'
// import HeadingPlaceholder from './heading-placeholder'
// import ButtonPlaceholder from './button-placeholder'
// import ContactFormComponentPlaceholder from './contact-form-placeholder'
// // import CheckoutPlaceholder from './checkout-placeholder'
// import ListPlaceholder from './list-placeholder'
// import ImagePlaceholder from './image-placeholder'
// import AudioPlaceholder from './audio-placeholder'
// import ScriptPlaceholder from './script-placeholder'
// import FourRowsPlaceholder from './four-rows-placeholder'

// type Props = {
//   searchTerm: string
// }

// // eslint-disable-next-line @typescript-eslint/no-unused-vars
// const ComponentsTab = ({ searchTerm }: Props) => {
//   const elements = [
//     {
//       Component: <ButtonPlaceholder />,
//       label: 'Button',
//       id: 'button',
//       group: 'basic'
//     },
//     {
//       Component: <ScriptPlaceholder />,
//       label: 'Script',
//       id: 'script',
//       group: 'basic'
//     },
//     {
//       Component: <ListPlaceholder />,
//       label: 'List',
//       id: 'list',
//       group: 'basic'
//     },
//     {
//       Component: <LinkPlaceholder />,
//       label: 'Link',
//       id: 'link',
//       group: 'basic'
//     },
//     {
//       Component: <HeadingPlaceholder />,
//       label: 'Heading',
//       id: 'heading',
//       group: 'typography'
//     },
//     {
//       Component: <TextPlaceholder />,
//       label: 'Text',
//       id: 'text',
//       group: 'typography'
//     },
//     {
//       Component: <ContainerPlaceholder />,
//       label: 'Container',
//       id: 'container',
//       group: 'layout'
//     },
//     {
//       Component: <TwoColumnsPlaceholder />,
//       label: '2 Columns',
//       id: '2Col',
//       group: 'layout'
//     },
//     {
//       Component: <ThreeColumnsPlaceholder />,
//       label: '3 Columns',
//       id: '3Col',
//       group: 'layout'
//     },
//     {
//       Component: <FourColumnsPlaceholder />,
//       label: '4 Columns',
//       id: '4Col',
//       group: 'layout'
//     },
//     {
//       Component: <TwoRowsPlaceholder />,
//       label: '2 Rows',
//       id: '2Row',
//       group: 'layout'
//     },
//     {
//       Component: <ThreeRowsPlaceholder />,
//       label: '3 Rows',
//       id: '3Row',
//       group: 'layout'
//     },
//     {
//       Component: <FourRowsPlaceholder />,
//       label: '4 Rows',
//       id: '4Row',
//       group: 'layout'
//     },
//     {
//       Component: <ImagePlaceholder />,
//       label: 'Image',
//       id: 'image',
//       group: 'media'
//     },
//     {
//       Component: <VideoPlaceholder />,
//       label: 'Video',
//       id: 'video',
//       group: 'media'
//     },

//     {
//       Component: <AudioPlaceholder />,
//       label: 'Audio',
//       id: 'audio',
//       group: 'media'
//     },
//     {
//       Component: <ContactFormComponentPlaceholder />,
//       label: 'Contact Form',
//       id: 'contactForm',
//       group: 'forms'
//     }
//   ]

//   // Filter elements based on the search term
//   const filteredElements = elements.filter(element =>
//     element.label.toLowerCase().includes(searchTerm.toLowerCase())
//   )

//   return (
//     <Accordion
//       type='multiple'
//       className='w-full'
//       defaultValue={['Basic', 'Typography', 'Media', 'Forms']}
//     >
//       {/* Basic Section */}
//       <AccordionItem value='Basic' className='border-y-[1px] px-6 py-0'>
//         <AccordionTrigger className='!no-underline'>Basic</AccordionTrigger>
//         <AccordionContent className='flex flex-wrap gap-2'>
//           {filteredElements.length > 0 ? (
//             filteredElements
//               .filter(element => element.group === 'basic')
//               .map(element => (
//                 <div
//                   data-testid={`placeholder-${element.id}`}
//                   key={element.id}
//                   className='flex flex-col items-center justify-center'
//                 >
//                   {element.Component}
//                   <span className='text-muted-foreground'>{element.label}</span>
//                 </div>
//               ))
//           ) : (
//             <div className='px-6 py-4 text-muted-foreground'>
//               No components found for &quot;{searchTerm}&quot;
//             </div>
//           )}
//         </AccordionContent>
//       </AccordionItem>

//       {/* Typography Section */}
//       <AccordionItem value='Typography' className='border-y-[1px] px-6 py-0'>
//         <AccordionTrigger className='!no-underline'>
//           Typography
//         </AccordionTrigger>
//         <AccordionContent className='flex flex-wrap gap-2'>
//           {filteredElements.length > 0 ? (
//             filteredElements
//               .filter(element => element.group === 'typography')
//               .map(element => (
//                 <div
//                   data-testid={`placeholder-${element.id}`}
//                   key={element.id}
//                   className='flex flex-col items-center justify-center'
//                 >
//                   {element.Component}
//                   <span className='text-muted-foreground'>{element.label}</span>
//                 </div>
//               ))
//           ) : (
//             <div className='px-6 py-4 text-muted-foreground'>
//               No components found for &quot;{searchTerm}&quot;
//             </div>
//           )}
//         </AccordionContent>
//       </AccordionItem>

//       {/* Media Section */}
//       <AccordionItem value='Media' className='border-y-[1px] px-6 py-0'>
//         <AccordionTrigger className='!no-underline'>Media</AccordionTrigger>
//         <AccordionContent className='flex flex-wrap gap-2'>
//           {filteredElements.length > 0 ? (
//             filteredElements
//               .filter(element => element.group === 'media')
//               .map(element => (
//                 <div
//                   data-testid={`placeholder-${element.id}`}
//                   key={element.id}
//                   className='flex flex-col items-center justify-center'
//                 >
//                   {element.Component}
//                   <span className='text-muted-foreground'>{element.label}</span>
//                 </div>
//               ))
//           ) : (
//             <div className='px-6 py-4 text-muted-foreground'>
//               No components found for &quot;{searchTerm}&quot;
//             </div>
//           )}
//         </AccordionContent>
//       </AccordionItem>

//       {/* Forms Section */}
//       <AccordionItem value='Forms' className='border-y-[1px] px-6 py-0'>
//         <AccordionTrigger className='!no-underline'>Forms</AccordionTrigger>
//         <AccordionContent className='flex flex-wrap gap-2'>
//           {filteredElements.length > 0 ? (
//             filteredElements
//               .filter(element => element.group === 'forms')
//               .map(element => (
//                 <div
//                   data-testid={`placeholder-${element.id}`}
//                   key={element.id}
//                   className='flex flex-col items-center justify-center'
//                 >
//                   {element.Component}
//                   <span className='text-muted-foreground'>{element.label}</span>
//                 </div>
//               ))
//           ) : (
//             <div className='px-6 py-4 text-muted-foreground'>
//               No components found for &quot;{searchTerm}&quot;
//             </div>
//           )}
//         </AccordionContent>
//       </AccordionItem>

//       {/* Layout Section */}
//       <AccordionItem value='Layout' className='border-y-[1px] px-6 py-0'>
//         <AccordionTrigger className='!no-underline'>Layout</AccordionTrigger>
//         <AccordionContent className='flex flex-wrap gap-2'>
//           {filteredElements.length > 0 ? (
//             filteredElements
//               .filter(element => element.group === 'layout')
//               .map(element => (
//                 <div
//                   data-testid={`placeholder-${element.id}`}
//                   key={element.id}
//                   className='flex flex-col items-center justify-center'
//                 >
//                   {element.Component}
//                   <span className='text-muted-foreground'>{element.label}</span>
//                 </div>
//               ))
//           ) : (
//             <div className='px-6 py-4 text-muted-foreground'>
//               No components found for &quot;{searchTerm}&quot;
//             </div>
//           )}
//         </AccordionContent>
//       </AccordionItem>
//     </Accordion>
//   )
// }

// export default ComponentsTab
