const STORAGE_KEY = 'nt2-lists';

export function loadLists() {
  if (typeof window === 'undefined') return [];

  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function saveLists(data: unknown) {
  if (typeof window === 'undefined') return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
