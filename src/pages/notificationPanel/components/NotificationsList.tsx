import type { AppNotification } from '../../../types/notification';
import { timeAgo } from '../../../lib/utils/helper';
import { Clock } from 'lucide-react';
import { getIconNotificationPanel } from '../../../lib/constants/icon';

interface NotificationsListProps {
  data: AppNotification[];
  currentNotification: AppNotification;
  markRead: (notification: AppNotification) => void
}

export function NotificationsList({
  data, 
  currentNotification,
  markRead,
}: NotificationsListProps) {
  return (
    <div className="max-h-[calc(100vh-125px)] overflow-y-auto">

      {data.map((list, ind) => {
        const isActive =
          list.title === currentNotification?.title &&
          list.received_time.getTime() ===
          currentNotification?.received_time.getTime();

        return (
          <div
            key={list.received_time.toISOString()}
            className={`
            py-4 px-6 flex gap-2 cursor-pointer
            ${ind !== 0 ? "border-t" : ""}
            ${isActive ? " border-l-4 border-blue-500" : ""}
            ${list.status === "unread" ? "bg-blue-50 dark:bg-muted" : "bg-background"}
          `}
            onClick={() => { markRead(list) }}
          >
            {getIconNotificationPanel(list.type)}

            {list.status === "read" ? (
              <div className="flex flex-col justify-center text-muted-foreground w-full">
                <p className="text-xs">{list.title}</p>
                <p className="text-xs">{list.details.info}</p>
                <p className="text-xs flex gap-2 items-center mt-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  {timeAgo(list.received_time)}
                </p>
              </div>
            ) : (
              <div className="flex flex-col justify-center w-full text-accent-foreground">
                <div className="flex flex-row items-center justify-between">
                  <span className="text-xs">{list.title}</span>
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                </div>
                <p className="text-xs">{list.details.info}</p>
                <p className="text-xs flex gap-2 items-center mt-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  {timeAgo(list.received_time)}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}