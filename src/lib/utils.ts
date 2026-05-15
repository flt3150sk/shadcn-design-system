import { clsx, type ClassValue } from "clsx"

/**
 * Combine class names. Replaces the previous tailwind-merge based
 * implementation now that styles come from vanilla-extract recipes
 * (which generate unique, non-conflicting class names).
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
