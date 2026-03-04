import type { AppNotification } from '../../../types/notification';
import { getIconNotificationPanel } from '../../../lib/constants/icon';
import { getColorNotificationPanel } from '../../../lib/constants/color';
import { Clock } from 'lucide-react';
import { timeAgo } from '../../../lib/utils/helper';

export interface LeftSidePanelProps {
  data: AppNotification
}

export default function LeftSidePanel({ data }: LeftSidePanelProps) {
  return (
    <div>
      {/* Header */}
      <div
        className={`border border-border flex flex-row gap-3 p-5 ${getColorNotificationPanel(
          data.type
        )}`}
      >
        <div>{getIconNotificationPanel(data.type)}</div>
        <div className="flex flex-col justify-center text-muted-foreground w-full">
          <p className="text-sm text-black">{data.title}</p>
          <p className="text-xs flex gap-2 items-center mt-2">
            <Clock className="h-3 w-3 text-muted-foreground" />
            {timeAgo(data.received_time)}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className='bg-card rounded-md m-5'>
       <div className='p-5 border-b'>
          <span className='text-sm mb-2'>Details</span>
          <p className='text-sm'>{data.details.info}</p>
       </div>
       <div className='p-5 text-xs'>
        <span className='text-accent-foreground '>
         Related Information
        </span>
        <div className='space-y-1 my-2'>
          <p className='text-muted-foreground'>{data.details.related_info}</p>
          <span className='text-muted-foreground'>By {data.details.by}</span>
        </div>
       </div>
      </div>
    </div>
  );
}

