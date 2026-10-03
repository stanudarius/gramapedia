import fs from "node:fs";

/**
 * Keeps a parsed result: for the whole build in production, until one of its files changes in development.
 */
export function cached<T>(listFiles: () => string[], load: () => T): () => T {
  let entry: { version: string; value: T } | null = null;
  return () => {
    if (entry && process.env.NODE_ENV === "production") return entry.value;
    const version = listFiles().map((file) => `${file}:${fs.statSync(file).mtimeMs}`).join("\n");
    if (entry?.version !== version) entry = { version, value: load() };
    return entry.value;
  };
}
