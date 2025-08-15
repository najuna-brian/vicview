"use client";

import { useState, useEffect } from "react";
import { X, AlertCircle, Info, Bell } from "lucide-react";

interface Announcement {
  title: string;
  message: string;
  startDate: string;
  endDate: string;
  priority: "low" | "medium" | "high";
  visible: boolean;
}

export default function AnnouncementSlider() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch from the content management system
    const mockAnnouncements: Announcement[] = [
      {
        title: "Welcome to 2025 Academic Year",
        message:
          "We warmly welcome all students and parents to the 2025 academic year. Term I begins on February 3rd, 2025. All students are expected to report early for orientation and preparation.",
        startDate: "2025-01-15T00:00:00.000Z",
        endDate: "2025-02-10T00:00:00.000Z",
        priority: "high",
        visible: true,
      },
      {
        title: "School Fees Payment Reminder",
        message:
          "Term I fees are due by January 31st, 2025. Please visit the bursar's office or use our mobile payment options for convenience.",
        startDate: "2025-01-10T00:00:00.000Z",
        endDate: "2025-01-31T00:00:00.000Z",
        priority: "medium",
        visible: true,
      },
    ];

    // Filter active announcements
    const now = new Date();
    const activeAnnouncements = mockAnnouncements.filter((announcement) => {
      const startDate = new Date(announcement.startDate);
      const endDate = new Date(announcement.endDate);
      return announcement.visible && now >= startDate && now <= endDate;
    });

    setAnnouncements(activeAnnouncements);
  }, []);

  useEffect(() => {
    if (announcements.length > 1) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [announcements.length]);

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertCircle className="h-5 w-5" />;
      case "medium":
        return <Bell className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getPriorityColors = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-50 border-red-200 text-red-800";
      case "medium":
        return "bg-[#F4B400]/10 border-[#F4B400]/30 text-[#7A0026]";
      default:
        return "bg-blue-50 border-blue-200 text-blue-800";
    }
  };

  if (announcements.length === 0 || !isVisible) {
    return null;
  }

  const currentAnnouncement = announcements[currentIndex];

  return (
    <div className={`relative border-l-4 p-4 rounded-r-lg ${getPriorityColors(currentAnnouncement.priority)} mt-20`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">{getPriorityIcon(currentAnnouncement.priority)}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-2">{currentAnnouncement.title}</h3>
          <p className="text-sm leading-relaxed">{currentAnnouncement.message}</p>

          {announcements.length > 1 && (
            <div className="flex space-x-2 mt-3">
              {announcements.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-current scale-125" : "bg-current/30 hover:bg-current/50"
                  }`}
                  aria-label={`Go to announcement ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="flex-shrink-0 p-1 hover:bg-current/10 rounded transition-colors"
          aria-label="Close announcement"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
