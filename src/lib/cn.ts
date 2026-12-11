import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: ['display', 'h1', 'h2', 'h3', 'h4', 'body', 'small', 'code'],
        },
      ],
      'bg-image': ['bg-noise', 'bg-glow-brand', 'bg-glow-surface'],
    },
  },
})

/**
 * Merges Tailwind CSS class names cleanly, preserving custom typography and texture utilities.
 */
export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs))
}
