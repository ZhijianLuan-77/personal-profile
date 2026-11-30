export const basePath = '/personal-profile';

export function withBasePath(path: string): string {
  return path.startsWith('/') && !path.startsWith('//') ? `${basePath}${path}` : path;
}
