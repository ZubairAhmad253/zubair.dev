import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "Nexora — Premium Portfolio Template" → "Nexora" */
export function shortTitle(title: string) {
  return title.split(" — ")[0];
}

/** 1 → "01", 10 → "10" */
export function twoDigits(value: number) {
  return String(value).padStart(2, "0");
}
