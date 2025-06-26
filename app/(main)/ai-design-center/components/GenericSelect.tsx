import * as Select from '@radix-ui/react-select';
import Image from 'next/image';
import { useState } from 'react';

interface Option {
  label: string;
  value: string;
}

interface GenericSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  triggerLabel?: string | ((value: string) => string);
  widthClass?: string;
  iconSrc?: string;
  className?: string;
}

export default function GenericSelect({
  value,
  onChange,
  options,
  triggerLabel,
  widthClass = 'w-full',
  iconSrc = '/images/manage-assests-dropdown-icon.svg',
  className = '',
}: GenericSelectProps) {
  const [open, setOpen] = useState(false);
  const label =
    typeof triggerLabel === 'function'
      ? triggerLabel(value)
      : options.find(opt => opt.value === value)?.label || value;


  // Choose icon based on open state
  const arrowIcon = open
    ? '/images/manage-assets-icon-up.svg'
    : iconSrc;

  return (
    <Select.Root value={value} onValueChange={onChange} open={open} onOpenChange={setOpen}>
      <Select.Trigger className={`flex items-center text-nowrap justify-between rounded-full bg-white px-4 py-2 text-base text-gray-500 shadow-sm border border-[#E5E7EB] data-[state=open]:border-[#FE6434] ${widthClass} ${className}`}>
        <span>{label}</span>
        <Image src={arrowIcon} alt="Dropdown" width={15} height={15} className="ml-2" />
      </Select.Trigger>
      <Select.Content position='popper' className={`z-50 mt-2 rounded-xl bg-white shadow-lg ${widthClass}`}>
        {options.map(option => (
          <Select.Item
            key={option.value}
            value={option.value}
            className="flex cursor-pointer text-gray-500 flex-col  px-4 py-2 text-base hover:bg-[#FFF0EB] data-[state=checked]:bg-[#FFF0EB]"
          >
            <span className="text-left">{option.label}</span>
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
} 