export function readMarkers(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}
export function writeMarkers(key: string, markers: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(markers));
  } catch {
    /* Storage can be disabled in private browsing. */
  }
}
