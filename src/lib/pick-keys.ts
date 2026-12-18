/** Keep only the keys a tutorial step talks about, in the order it names them. */
export function pickKeys(doc: Record<string, unknown>, keys: string[]) {
  return Object.fromEntries(keys.filter((key) => key in doc).map((key) => [key, doc[key]]));
}
