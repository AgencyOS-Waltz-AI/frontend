import Title from '@/components/ui/Title'
import { memo } from 'react'

interface Props {
  id?: string
}

const BrandKitHeaderTitleBlock = memo(function BrandKitHeaderTitleBlock({ id }: Props) {
  const title = id || 'Brand Kits'

  const titleClass = 'font-inter font-bold !text-[24px] !leading-[32px] !text-[#1D2126]'
  const subtitle = "Manage your brand assets in easy way"
  const subtitleClass = (id
    ? 'mt-1 text-xs text-ui-plainGrey'
    : 'font-inter mt-1 text-[13px] font-normal text-[#5C6167]') + " mt-2"
  return (
    <>
      <Title tag="h2" text={title} className={titleClass} />
      <h3 className={subtitleClass}>{subtitle}</h3>
    </>
  )
})

export default BrandKitHeaderTitleBlock
