import React, { createContext, useContext, useState } from "react";

const BookingContext = createContext<any>(null);

export const BookingProvider = ({ children }: any) => {
  const [appointments, setAppointments] = useState<any[]>([]);

  const book = (provider: any, time: string) => {
    setAppointments((prev) => [...prev, { id: Date.now(), provider, time }]);
  };

  const cancel = (id: number) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <BookingContext.Provider value={{ appointments, book, cancel }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
