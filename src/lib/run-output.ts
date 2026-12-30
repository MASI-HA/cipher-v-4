export function extractRunOutput(run: Record<string, unknown>): string {
  const candidates = [
    run.output,
    run.stdout,
    run.raw_output,
    run.result,
    run.records,
    run.data,
    run.summary,
  ];

  for (const item of candidates) {
    if (typeof item === "string" && item.trim()) return item;
    if (Array.isArray(item) && item.length > 0) {
      return item
        .map((entry) => (typeof entry === "string" ? entry : JSON.stringify(entry, null, 2)))
        .join("\n");
    }
    if (item && typeof item === "object") {
      return JSON.stringify(item, null, 2);
    }
  }

  if (Array.isArray(run.logs)) {
    const joined = run.logs.map((x) => String(x)).join("\n").trim();
    if (joined) return joined;
  }

  return "";
}
