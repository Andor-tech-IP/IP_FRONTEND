import { X } from "lucide-react";
import { notifications } from "../../static_data/notification_data";
import { useNotificationToggle } from "../../lib/context/NotificationPanelToggleProvider";
import { NotificationsList } from "./components/NotificationsList";
import { useState, useMemo } from "react";
import type { AppNotification } from "../../types/notification";
import LeftSidePanel from "./components/LeftSidePanel";

export function NotificationPanel() {
const [currentNotification, setCurrentNotification] = useState<AppNotification>(notifications[0]);
const [notifications_data, setNotifications]=useState<AppNotification[]>(notifications);

const markAllRead = () => {
  setNotifications(prev =>
    prev.map(notification => ({
      ...notification,
      status: "read",
    }))
  );
};
const unreadNotifications = useMemo(() => {
  return notifications_data.filter(
    n => n.status === "unread"
  ).length;
}, [notifications_data]);


const handleSelectNotification = (notification: AppNotification) => {
  setCurrentNotification({ ...notification, status: "read" });

  setNotifications(prev =>
    prev.map(n =>
      n === notification ? { ...n, status: "read" } : n
    )
  );
};


  const {toggle, setToggle} = useNotificationToggle()
 return (
  <div
    className={`fixed top-0 right-0 z-50 h-full w-2/5 bg-muted shadow-2xl
    transform transition-transform duration-300 ease-in-out
    ${toggle ? "translate-x-0" : "translate-x-full"}`}
  >
    <div className="flex h-full">
      {/* Left Preview Panel */}
      <div className="w-3/5 text-accent-foreground border-r border-border">
        <LeftSidePanel data={currentNotification} />
      </div>

      {/* Right List Panel */}
      <div className="w-2/5 bg-background flex flex-col">
        <div className="p-4 border-y">
          <div className="flex justify-between items-center pb-3">
            <span className="text-md text-accent-foreground">
              Notifications
            </span>
            <button
              onClick={() => setToggle(false)}
              className="cursor-pointer"
            >
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs text-muted-foreground">
              {unreadNotifications} unread notifications
            </span>
            <button
              className="text-xs text-blue-500 cursor-pointer"
              onClick={markAllRead}
            >
              Mark all as read
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <NotificationsList
            data={notifications_data}
            currentNotification={currentNotification}
            markRead={handleSelectNotification}
          />
        </div>

        <div className="flex justify-center items-center border-y py-2">
          <span className="text-sm text-indigo-600 cursor-pointer">
            View more
          </span>
        </div>
      </div>
    </div>
  </div>
);

}