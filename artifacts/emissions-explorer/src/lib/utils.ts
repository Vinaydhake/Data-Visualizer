import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number | undefined | null): string {
  if (num === undefined || num === null) return "N/A";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  }).format(num);
}

export function getIntensityColor(level: string | undefined): string {
  switch (level) {
    case 'low': return '#22C55E';
    case 'medium': return '#EAB308';
    case 'high': return '#F97316';
    case 'very-high': return '#EF4444';
    default: return '#6B7280';
  }
}

export function getIntensityBgClass(level: string | undefined): string {
  switch (level) {
    case 'low': return 'bg-emission-low';
    case 'medium': return 'bg-emission-medium';
    case 'high': return 'bg-emission-high';
    case 'very-high': return 'bg-emission-very-high';
    default: return 'bg-muted';
  }
}

export function getIntensityTextClass(level: string | undefined): string {
  switch (level) {
    case 'low': return 'text-emission-low';
    case 'medium': return 'text-emission-medium';
    case 'high': return 'text-emission-high';
    case 'very-high': return 'text-emission-very-high';
    default: return 'text-muted-foreground';
  }
}
