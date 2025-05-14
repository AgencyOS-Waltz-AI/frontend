import { JourneyStats as JourneyStatsType } from '../_components/types';

const JourneyStats = ({ stats }: { stats: JourneyStatsType }) => {
  return (
    <div className="flex gap-6 text-center">
      <div>
        <p className="font-medium">{stats.started}</p>
        <p className="text-sm text-gray-500">Started</p>
      </div>
      <div>
        <p className="font-medium">{stats.inProgress}</p>
        <p className="text-sm text-gray-500">In progress</p>
      </div>
      <div>
        <p className="font-medium">{stats.completed}</p>
        <p className="text-sm text-gray-500">Completed</p>
      </div>
    </div>
  );
};

export default JourneyStats;