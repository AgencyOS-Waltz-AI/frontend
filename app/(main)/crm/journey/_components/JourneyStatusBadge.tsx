import { JourneyStatus } from '../_components/types';
import clsx from 'clsx';

const statusColors: Record<JourneyStatus, string> = {
  Active: 'bg-[#A4DE1B] text-white',
  Paused: 'bg-[#9B56FE] text-white',
  Inactive: 'bg-[#EDEDED] text-gray-800',
};

const JourneyStatusBadge = ({ status }: { status: JourneyStatus }) => {
  return (
    <span className={clsx('text-xs px-3 py-1 rounded-[24px] inline-block mt-1', statusColors[status])}>
      {status}
    </span>
  );
};

export default JourneyStatusBadge;