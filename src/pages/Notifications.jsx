import { useState } from "react";
import {
  Bell,
  CheckCircle,
  AlertCircle,
  Info,
  Clock,
  Check,
} from "lucide-react";
import { notificationMsgs } from "../data/notificationMsgs";

const Notifications = () => {
  const [notifications, setNotifications] = useState(notificationMsgs);

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle size={22} className="text-[#137333]" />;
      case "warning":
        return <AlertCircle size={22} className="text-[#EA580C]" />;
      case "info":
        return <Info size={22} className="text-[#2D7FF9]" />;
      default:
        return <Bell size={22} className="text-[#737373]" />;
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const todayCount = notifications.filter((n) =>
    n.time.includes("hours")
  ).length;

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-8 py-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-[24px] font-Pmed text-[#262626]">
              NOTIFICATIONS
            </h1>

            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 px-4 py-2 text-[#2D7FF9] hover:bg-[#F1F5FF] rounded-lg font-Pmed"
            >
              <Check size={18} />
              Mark all as read
            </button>
          </div>

          <div className="w-full h-px bg-[#737373]" />
        </div>

        {/* NOTIFICATION LIST */}
        <div className="space-y-4">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`border rounded-lg p-6 transition-colors ${
                n.read
                  ? "bg-white border-[#E6E6E6]"
                  : "bg-[#F1F5FF] border-[#2D7FF9]"
              }`}
            >
              <div className="flex gap-4">

                <div className="mt-1">
                  {getIcon(n.type)}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-Pmed text-[#262626]">
                      {n.title}
                    </p>

                    {!n.read && (
                      <span className="w-2 h-2 bg-[#2D7FF9] rounded-full mt-2" />
                    )}
                  </div>

                  <p className="text-[#737373] font-Preg mb-3">
                    {n.message}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-[#737373]">
                    <Clock size={14} />
                    <span>{n.time}</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Notifications;
