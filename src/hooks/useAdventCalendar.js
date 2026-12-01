
import { useState } from "react";

const STORAGE_KEY = "christmas-advent-opened-v1";

function getAvailableDay() {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();

  // Antes de diciembre no hay casillas disponibles.
  if (month < 11) return 0;

  // Después de diciembre, todas están disponibles.
  if (month > 11) return 24;

  return Math.min(day, 24);
}

function getStoredDays() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function useAdventCalendar() {
  const [openedDays, setOpenedDays] = useState(getStoredDays);

  const availableDay = getAvailableDay();

  const canOpen = (day) => {
    return day <= availableDay;
  };

  const openDay = (day) => {
    if (!canOpen(day)) return false;

    setOpenedDays((previous) => {
      if (previous.includes(day)) return previous;

      const updated = [...previous, day];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      return updated;
    });

    return true;
  };

  return {
    openedDays,
    availableDay,
    canOpen,
    openDay
  };
}
