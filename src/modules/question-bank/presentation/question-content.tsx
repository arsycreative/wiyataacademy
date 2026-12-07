"use client";

import { cn } from "@/lib/utils";
import { FiguralTile, parseFiguralToken } from "./figural-tile";

/**
 * Renders question prompts supporting plain text, markdown pipe tables, and `[FIG:...]` rows.
 */
export function QuestionPrompt({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const lines = content.split("\n");
  const hasFigural = content.includes("[FIG:");
  const tableLines = lines.filter((line) => line.trim().startsWith("|"));

  if (hasFigural) {
    // Detect consecutive pure [FIG:...] rows of equal length (e.g., 3x3 Figural Matrix)
    // and render them as a crisp aligned CSS Grid so rows and columns line up vertically.
    type FigBlock =
      | { kind: "text"; text: string }
      | { kind: "row"; line: string }
      | { kind: "matrix"; rows: string[][] };

    const isPureFigRow = (line: string): string[] | null => {
      if (!line.includes("[FIG:") || line.includes("->") || line.includes("::")) {
        return null;
      }
      const trimmed = line.trim();
      const tokens = trimmed.match(/\[FIG:[^\]]+\]/g);
      if (!tokens || tokens.length < 2) return null;
      const stripped = trimmed.replace(/\[FIG:[^\]]+\]/g, "").trim();
      return stripped.length === 0 ? tokens : null;
    };

    const blocks: FigBlock[] = [];
    let i = 0;
    while (i < lines.length) {
      const firstRow = isPureFigRow(lines[i]);
      if (firstRow) {
        const matrixRows: string[][] = [firstRow];
        let j = i + 1;
        while (j < lines.length) {
          const nextRow = isPureFigRow(lines[j]);
          if (nextRow && nextRow.length === firstRow.length) {
            matrixRows.push(nextRow);
            j += 1;
          } else {
            break;
          }
        }
        if (matrixRows.length >= 2) {
          blocks.push({ kind: "matrix", rows: matrixRows });
          i = j;
          continue;
        }
      }
      if (lines[i].includes("[FIG:")) {
        blocks.push({ kind: "row", line: lines[i] });
      } else {
        blocks.push({ kind: "text", text: lines[i] });
      }
      i += 1;
    }

    return (
      <div className={cn("mt-4 space-y-3 text-slate-950", className)}>
        {blocks.map((block, idx) => {
          if (block.kind === "matrix") {
            return <FiguralMatrixGrid key={idx} rows={block.rows} />;
          }
          if (block.kind === "row") {
            return <FiguralSequenceRow key={idx} line={block.line} />;
          }
          return (
            <p key={idx} className="whitespace-pre-line text-base font-medium leading-7">
              {block.text}
            </p>
          );
        })}
      </div>
    );
  }

  if (tableLines.length < 2) {
    return (
      <p
        className={cn(
          "mt-4 whitespace-pre-line text-base font-medium leading-7 text-slate-950",
          className,
        )}
      >
        {content}
      </p>
    );
  }

  const introLines: string[] = [];
  const outroLines: string[] = [];
  let seenTable = false;

  for (const line of lines) {
    if (line.trim().startsWith("|")) {
      seenTable = true;
    } else if (!seenTable) {
      introLines.push(line);
    } else {
      outroLines.push(line);
    }
  }

  const parseRow = (row: string) =>
    row
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());

  const isDividerRow = (cells: string[]) =>
    cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));

  const parsedRows = tableLines.map(parseRow).filter((row) => !isDividerRow(row));
  const headers = parsedRows[0] ?? [];
  const bodyRows = parsedRows.slice(1);
  const isCompactNumericMatrix =
    bodyRows.length > 0 &&
    bodyRows.every((row) =>
      row.every((cell) => /^[-+0-9.,/?xX()\s]{1,10}$/.test(cell)),
    );

  return (
    <div className={cn("mt-4 space-y-3 text-slate-950", className)}>
      {introLines.length > 0 && (
        <p className="whitespace-pre-line text-base font-medium leading-7">
          {introLines.join("\n")}
        </p>
      )}

      <div
        className={cn(
          "overflow-x-auto rounded-xl border border-slate-200",
          isCompactNumericMatrix && "max-w-md",
        )}
      >
        <table
          className={cn(
            "w-full border-collapse text-xs sm:text-sm",
            isCompactNumericMatrix ? "text-center" : "text-left",
          )}
        >
          <thead className="bg-slate-100 text-slate-800">
            <tr>
              {headers.map((header, idx) => (
                <th
                  key={`${header}-${idx}`}
                  className="border-b border-slate-200 px-3.5 py-2.5 font-semibold"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {bodyRows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-slate-50/80">
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={cn(
                      "px-3.5 py-2 text-slate-700",
                      isCompactNumericMatrix
                        ? cell === "?" || cell === "X"
                          ? "bg-blue-50/70 font-bold text-blue-700"
                          : "font-semibold tabular-nums text-slate-900"
                        : cellIdx === 0 && "font-medium text-slate-900",
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {outroLines.length > 0 && (
        <p className="whitespace-pre-line text-base font-medium leading-7">
          {outroLines.join("\n")}
        </p>
      )}
    </div>
  );
}

/**
 * Renders option text or a figural SVG tile alongside its Indonesian caption.
 */
export function OptionContent({ text }: { text: string }) {
  const match = text.match(/^\[FIG:([^\]]+)\]\s*(.*)$/);
  if (!match) {
    return <>{text}</>;
  }
  const spec = parseFiguralToken(match[1]);
  const caption = match[2];
  return (
    <span className="flex flex-wrap items-center gap-3">
      <FiguralTile spec={spec} size={64} />
      {caption && <span className="text-xs text-slate-700 sm:text-sm">{caption}</span>}
    </span>
  );
}

export function FiguralSequenceRow({ line }: { line: string }) {
  const parts = line.split(/(\[FIG:[^\]]+\]|::|->)/g).filter((p) => p.trim().length > 0);

  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
      {parts.map((part, idx) => {
        const trimmed = part.trim();
        const figMatch = trimmed.match(/^\[FIG:([^\]]+)\]$/);
        if (figMatch) {
          return <FiguralTile key={idx} spec={parseFiguralToken(figMatch[1])} size={76} />;
        }
        if (trimmed === "->") {
          return (
            <span key={idx} className="px-1 text-base font-bold text-blue-600" aria-hidden>
              →
            </span>
          );
        }
        if (trimmed === "::") {
          return (
            <span
              key={idx}
              className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-800"
            >
              =
            </span>
          );
        }
        return (
          <span key={idx} className="text-xs font-medium text-slate-600">
            {trimmed}
          </span>
        );
      })}
    </div>
  );
}

export function FiguralMatrixGrid({ rows }: { rows: readonly (readonly string[])[] }) {
  const cols = rows[0]?.length ?? 3;
  return (
    <div className="inline-block rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 sm:p-4">
      <div
        className="grid gap-2.5 sm:gap-3"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, auto))` }}
      >
        {rows.flatMap((row, rIdx) =>
          row.map((token, cIdx) => {
            const match = token.match(/^\[FIG:([^\]]+)\]$/);
            if (!match) return null;
            return (
              <div
                key={`${rIdx}-${cIdx}`}
                className="flex items-center justify-center rounded-xl bg-white/70 p-1.5 ring-1 ring-slate-200/80"
              >
                <FiguralTile spec={parseFiguralToken(match[1])} size={76} />
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}

