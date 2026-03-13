import { createContext, useContext, useState, ReactNode } from "react";
import { Activity } from "@/data/activities";

interface CarpoolBooking {
  tripId: string;
  activity: string;
  destination: string;
  departure: string;
  returnTime: string;
  meetingPoint: string;
  driver: string;
  driverContact: string;
  transport: "voiture" | "navette" | "vélo";
}

interface BookingsContextType {
  savedActivities: Activity[];
  carpoolBookings: CarpoolBooking[];
  saveActivity: (activity: Activity) => void;
  unsaveActivity: (activityId: string) => void;
  isActivitySaved: (activityId: string) => boolean;
  joinCarpool: (booking: CarpoolBooking) => void;
  leaveCarpool: (tripId: string) => void;
  isCarpoolJoined: (tripId: string) => boolean;
}

const BookingsContext = createContext<BookingsContextType | null>(null);

export const useBookings = () => {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be used within BookingsProvider");
  return ctx;
};

export type { CarpoolBooking };

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [savedActivities, setSavedActivities] = useState<Activity[]>([]);
  const [carpoolBookings, setCarpoolBookings] = useState<CarpoolBooking[]>([]);

  const saveActivity = (activity: Activity) => {
    setSavedActivities((prev) =>
      prev.find((a) => a.id === activity.id) ? prev : [...prev, activity]
    );
  };

  const unsaveActivity = (activityId: string) => {
    setSavedActivities((prev) => prev.filter((a) => a.id !== activityId));
  };

  const isActivitySaved = (activityId: string) =>
    savedActivities.some((a) => a.id === activityId);

  const joinCarpool = (booking: CarpoolBooking) => {
    setCarpoolBookings((prev) =>
      prev.find((b) => b.tripId === booking.tripId) ? prev : [...prev, booking]
    );
  };

  const leaveCarpool = (tripId: string) => {
    setCarpoolBookings((prev) => prev.filter((b) => b.tripId !== tripId));
  };

  const isCarpoolJoined = (tripId: string) =>
    carpoolBookings.some((b) => b.tripId === tripId);

  return (
    <BookingsContext.Provider
      value={{
        savedActivities,
        carpoolBookings,
        saveActivity,
        unsaveActivity,
        isActivitySaved,
        joinCarpool,
        leaveCarpool,
        isCarpoolJoined,
      }}
    >
      {children}
    </BookingsContext.Provider>
  );
}
