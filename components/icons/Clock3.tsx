import * as React from 'react'
import { SVGProps } from 'react'

interface Clock3Props extends SVGProps<SVGSVGElement> {
  size?: number
}

const Clock3 = ({ size = 24, ...props }: Clock3Props) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M12.75 7a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4a.75.75 0 0 0 0-1.5h-3.25z'
      fill='#5C6167'
    />
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-1.5 0a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0'
      fill='#5C6167'
    />
  </svg>
)

export default Clock3
