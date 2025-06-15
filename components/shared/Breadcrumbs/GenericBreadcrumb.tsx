import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Tally1Icon } from 'lucide-react'
import Link from 'next/link'
import { useMemo } from 'react'

type GenericBreadcrumbProps = {
  path: string
  resolveLabel?: (segment: string, index: number, segments: string[]) => string
}

const GenericBreadcrumb = ({ path, resolveLabel }: GenericBreadcrumbProps) => {
  const segments = useMemo(() => {
    return path
      .split('/')
      .filter(Boolean) // remove empty segments from leading/trailing slashes
      .map(decodeURIComponent)
  }, [path])

  const breadcrumbItems = useMemo(() => {
    const acc: { href: string; label: string }[] = []
    let currentPath = ''
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`
      acc.push({
        href: currentPath,
        label: resolveLabel?.(segment, index, segments) ?? segment
      })
    })
    return acc
  }, [segments, resolveLabel])

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbItems.map((item, index) => (
          <BreadcrumbItem key={item.href}>
            {index < breadcrumbItems.length - 1 ? (
              <>
                <BreadcrumbLink asChild>
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
                <BreadcrumbSeparator>
                  <Tally1Icon className='h-3 w-3' />
                </BreadcrumbSeparator>
              </>
            ) : (
              <BreadcrumbPage className='text-ui-plainBlue break-words max-w-xs md:max-w-lg'>
                {item.label}
              </BreadcrumbPage>
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default GenericBreadcrumb
