import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge order matters: twMerge cancels conflicting Tailwind classes so a consumer's className wins
// over a primitive's defaults. Every src/components/ui primitive depends on this.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
