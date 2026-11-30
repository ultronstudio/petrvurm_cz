import type { ReactNode } from 'react';

type TableProps = {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  /** Zarovná poslední sloupec doprava (ceny). */
  alignLastRight?: boolean;
};

/** Jednoduchá tabulka. Při nedostatku místa se posouvá uvnitř vlastního rámečku, nikoli celá stránka. */
export default function Table({ caption, columns, rows, alignLastRight = false }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-white/20 text-white/60">
            {columns.map((column, index) => (
              <th key={column} scope="col" className={`py-2 pr-4 font-medium ${alignLastRight && index === columns.length - 1 ? 'text-right' : ''}`}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-white/10 align-top">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={`py-3 pr-4 text-white/75 ${cellIndex === 0 ? 'font-medium text-white' : ''} ${alignLastRight && cellIndex === row.length - 1 ? 'whitespace-nowrap text-right' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
