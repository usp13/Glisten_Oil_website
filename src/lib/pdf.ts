function escapePdfText(input: string): string {
  return input
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)")
    .replace(/[^\x20-\x7E]/g, (ch) => {
      const map: Record<string, string> = {
        "—": "-",
        "–": "-",
        "•": "*",
        "°": " deg ",
        "²": "2",
        "₂": "2",
        "₅": "5",
        "≤": "<=",
        "≥": ">=",
        "¼": "1/4",
        "“": '"',
        "”": '"',
        "’": "'",
      };
      return map[ch] ?? " ";
    });
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function generateSimplePdf(opts: {
  title: string;
  code: string;
  category: string;
  version: string;
  updatedAt: string;
  summary: string;
  bullets: string[];
}): Buffer {
  const streamLines: string[] = [];

  // Subtle golden-brown top header bar
  streamLines.push("0.604 0.388 0.141 rg");
  streamLines.push("0 780 595 62 re f");

  // Brand title in white
  streamLines.push("1 1 1 rg");
  streamLines.push("BT /F2 17 Tf 48 812 Td (GLISTEN INTERNATIONAL) Tj ET");
  streamLines.push("BT /F1 9 Tf 48 796 Td (Pure Castor Oil. Global Standards.  |  Info@glisten-international.com) Tj ET");

  // Category & code tag
  streamLines.push("0.604 0.388 0.141 rg");
  streamLines.push(
    `BT /F2 10 Tf 48 742 Td (${escapePdfText(opts.category.toUpperCase())}   |   ${escapePdfText(opts.code)}   |   ${escapePdfText(opts.version)}) Tj ET`
  );

  // Document title
  streamLines.push("0.122 0.102 0.082 rg");
  const titleLines = wrapLine(opts.title, 54);
  let y = 716;
  for (const line of titleLines) {
    streamLines.push(`BT /F2 18 Tf 48 ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 23;
  }

  // Thin divider
  y -= 4;
  streamLines.push("0.906 0.867 0.816 RG 0.8 w");
  streamLines.push(`48 ${y} m 547 ${y} l S`);
  y -= 22;

  // Updated line
  streamLines.push("0.4 0.357 0.314 rg");
  streamLines.push(`BT /F1 10 Tf 48 ${y} Td (Last Updated: ${escapePdfText(opts.updatedAt)}   |   Office: Gandhinagar, Gujarat, 382421) Tj ET`);
  y -= 28;

  // Summary paragraph
  streamLines.push("0.122 0.102 0.082 rg");
  streamLines.push(`BT /F2 12 Tf 48 ${y} Td (Overview) Tj ET`);
  y -= 18;
  for (const line of wrapLine(opts.summary, 84)) {
    streamLines.push(`BT /F1 10.5 Tf 48 ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 15;
  }

  y -= 14;
  streamLines.push("0.604 0.388 0.141 rg");
  streamLines.push(`BT /F2 12 Tf 48 ${y} Td (Key Specifications & Compliance Notes) Tj ET`);
  y -= 20;

  streamLines.push("0.122 0.102 0.082 rg");
  for (const item of opts.bullets) {
    const wrapped = wrapLine(item, 80);
    wrapped.forEach((line, idx) => {
      const prefix = idx === 0 ? "- " : "  ";
      streamLines.push(`BT /F1 10.5 Tf 54 ${y} Td (${escapePdfText(prefix + line)}) Tj ET`);
      y -= 15;
    });
    y -= 5;
  }

  // Footer box
  streamLines.push("0.98 0.969 0.949 rg");
  streamLines.push("48 64 499 58 re f");
  streamLines.push("0.906 0.867 0.816 RG 0.8 w");
  streamLines.push("48 64 499 58 re S");
  streamLines.push("0.4 0.357 0.314 rg");
  streamLines.push(
    "BT /F1 9 Tf 62 99 Td (Notice: This document is a reference export summary from Glisten International.) Tj ET"
  );
  streamLines.push(
    "BT /F1 9 Tf 62 84 Td (Lot-specific signed Certificates of Analysis are issued upon order confirmation. Contact Info@glisten-international.com) Tj ET"
  );

  const streamContent = streamLines.join("\n");
  const objects: string[] = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
    `6 0 obj << /Length ${Buffer.byteLength(streamContent, "utf8")} >> stream\n${streamContent}\nendstream endobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj + "\n";
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, "utf8");
}
