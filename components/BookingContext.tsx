"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { ChoiceKey } from "@/lib/data";

type BookingState = {
  choice: ChoiceKey;
  setChoice: (k: ChoiceKey) => void;
  selectedUnit: number | null;
  setSelectedUnit: (id: number | null) => void;
  goBook: () => void;
};

const BookingContext = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<ChoiceKey>("A");
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const goBook = useCallback(() => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);
  const value = useMemo(
    () => ({ choice, setChoice, selectedUnit, setSelectedUnit, goBook }),
    [choice, selectedUnit, goBook],
  );
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingState {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
