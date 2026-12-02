function sanitizeCsvCell(value: string): string {
  const trimmed = value.trimStart();
  const isNumeric = /^-?\d+(?:[.,]\d+)?$/.test(trimmed);
  if (!isNumeric && /^[=+\-@\t\r]/.test(trimmed)) {
    return `'${value}`;
  }
  return value;
}

export function toCsv(rows: (string | number | null | undefined)[][]) {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          const raw = cell === null || cell === undefined ? "" : String(cell);
          const safe = sanitizeCsvCell(raw);
          return `"${safe.replace(/"/g, '""')}"`;
        })
        .join(";"),
    )
    .join("\r\n");
}

export function csvResponse(filename: string, csv: string) {
  return new Response(`\uFEFF${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
