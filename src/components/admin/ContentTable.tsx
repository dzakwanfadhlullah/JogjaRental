export function ContentTable({ title, headers, rows }: { title: string; headers: string[]; rows: Array<Array<string | number>> }) {
  return (
    <>
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between"><div><h1 className="text-[36px] tracking-[-0.05em] sm:text-[42px]">{title}</h1><p className="mt-2 text-[var(--muted)]">Konten terstruktur siap dimigrasikan ke CMS database.</p></div><button disabled className="border border-[var(--line)] bg-white px-4 py-3 text-[12px] text-[var(--muted)]">Tambah via database</button></div>
      <div className="mt-8 overflow-x-auto border border-[var(--line)] bg-white sm:mt-10"><table className="w-full min-w-[620px] text-left text-[12px]"><thead><tr className="border-b border-[var(--line)]">{headers.map((header) => <th key={header} className="p-4 font-medium">{header}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index} className="border-b border-[var(--line)] last:border-0">{row.map((cell, cellIndex) => <td key={cellIndex} className="p-4 text-[var(--muted)]">{cell}</td>)}</tr>)}</tbody></table></div>
    </>
  );
}
