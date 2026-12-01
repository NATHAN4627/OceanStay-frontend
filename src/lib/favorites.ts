export function getFavorites(memberId: string): string[] {
  try {
    const saved: unknown = JSON.parse(
      localStorage.getItem(`oceanstay:favorites:${memberId}`) ?? "[]",
    );
    return Array.isArray(saved)
      ? saved.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

export function saveFavorites(memberId: string, ids: string[]) {
  try {
    localStorage.setItem(
      `oceanstay:favorites:${memberId}`,
      JSON.stringify(ids),
    );
  } catch {
    // Favorites still work for this visit if the browser disables storage.
  }
}
