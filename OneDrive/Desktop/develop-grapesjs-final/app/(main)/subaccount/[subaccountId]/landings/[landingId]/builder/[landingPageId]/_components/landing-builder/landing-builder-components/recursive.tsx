import { BuilderElement } from '@/providers/builder/builder-provider'
import React from 'react'
import TextComponent from './text'
import Container from './container'
import VideoComponent from './video'
import LinkComponent from './link-component'
// import ContactFormComponent from './contact-form-component'
// import Checkout from './checkout'
import ListComponent from './list'
import HeadingComponent from './heading'
// import ButtonComponent from './button-component'
import ImageComponent from './image'
import AudioComponent from './audio'
// import ScriptComponent from './script-component'

type Props = {
  element: BuilderElement
}

const Recursive = ({ element }: Props) => {
  switch (element.type) {
    // case 'button':
    //   return (
    //     <ButtonComponent
    //       element={element}
    //       data-testid={`button-component-${element.id}`}
    //     />
    //   )
    case 'text':
      return (
        <TextComponent
          element={element}
          data-testid={`text-component-${element.id}`}
        />
      )
    case 'heading':
      return (
        <HeadingComponent
          element={element}
          data-testid={`heading-component-${element.id}`}
        />
      )
    case 'container':
      return (
        <Container
          element={element}
          data-testid={`container-component-${element.id}`}
        />
      )
    case 'list':
      return (
        <ListComponent
          element={element}
          data-testid={`list-component-${element.id}`}
        />
      )
    case 'video':
      return (
        <VideoComponent
          element={element}
          data-testid={`video-component-${element.id}`}
        />
      )
    case 'audio':
      return (
        <AudioComponent
          element={element}
          data-testid={`audio-component-${element.id}`}
        />
      )
    case 'image':
      return (
        <ImageComponent
          element={element}
          data-testid={`image-component-${element.id}`}
        />
      )
    // case 'contactForm':
    //   return (
    //     <ContactFormComponent
    //       element={element}
    //       data-testid={`contactform-component-${element.id}`}
    //     />
    //   )
    // case 'script':
    //   return (
    //     <ScriptComponent
    //       element={element}
    //       data-testid={`script-component-${element.id}`}
    //     />
    //   )
    // case 'paymentForm':
    //   return <Checkout element={element} data-testid={`checkout-component-${element.id}`} />
    case '2Col':
      return (
        <Container
          element={element}
          data-testid={`twocols-component-${element.id}`}
        />
      )
    case '3Col':
      return (
        <Container
          element={element}
          data-testid={`threecols-component-${element.id}`}
        />
      )
    case '4Col':
      return (
        <Container
          element={element}
          data-testid={`fourcols-component-${element.id}`}
        />
      )
    case '2Row':
      return (
        <Container
          element={element}
          data-testid={`tworows-component-${element.id}`}
        />
      )
    case '3Row':
      return (
        <Container
          element={element}
          data-testid={`threerows-component-${element.id}`}
        />
      )
    case '4Row':
      return (
        <Container
          element={element}
          data-testid={`fourrows-component-${element.id}`}
        />
      )
    case '__body':
      return (
        <Container
          element={element}
          data-testid={`body-component-${element.id}`}
        />
      )
    case 'link':
      return (
        <LinkComponent
          element={element}
          data-testid={`link-component-${element.id}`}
        />
      )
    default:
      return null
  }
}

export default Recursive
