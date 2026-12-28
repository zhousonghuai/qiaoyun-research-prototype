import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Prefix files from /public when the app is hosted under a GitHub Pages subpath. */
export function withBasePath(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  if (!basePath || !path.startsWith('/') || path.startsWith(`${basePath}/`)) {
    return path;
  }
  return `${basePath}${path}`;
}
