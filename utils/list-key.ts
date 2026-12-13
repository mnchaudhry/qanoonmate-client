const KEY_FIELDS = ["id", "_id", "key", "email", "slug", "name", "title", "label", "value", "href", "stepTitle", "username"];

export const listKey = (item: unknown): string => {
  if (typeof item === "string" || typeof item === "number" || typeof item === "boolean") return String(item);
  if (item && typeof item === "object") {
    const record = item as Record<string, unknown>;
    for (const field of KEY_FIELDS) {
      const value = record[field];
      if (typeof value === "string" || typeof value === "number") return `${field}:${value}`;
    }
    try {
      return JSON.stringify(item);
    } catch {
      return "item";
    }
  }
  return "item";
};
