"use client";

interface TimingTableProps {
  timing: string;
}

export function TimingTable({ timing }: TimingTableProps) {
  // Parse markdown table
  const lines = timing.split("\n").filter((line) => line.trim());

  // Skip header and separator
  const dataLines = lines.slice(2);

  const rows = dataLines.map((line) => {
    const cells = line
      .split("|")
      .filter((cell) => cell.trim())
      .map((cell) => cell.trim());
    return {
      timestamp: cells[0] || "",
      content: cells[1] || "",
      visual: cells[2] || "",
    };
  });

  if (rows.length === 0) return null;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800 bg-zinc-800/50">
            <th className="text-left px-4 py-3 text-zinc-400 font-medium">Timestamp</th>
            <th className="text-left px-4 py-3 text-zinc-400 font-medium">Content</th>
            <th className="text-left px-4 py-3 text-zinc-400 font-medium">Visual</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-zinc-800 last:border-0">
              <td className="px-4 py-3 text-amber-400 font-mono">{row.timestamp}</td>
              <td className="px-4 py-3 text-zinc-300">{row.content}</td>
              <td className="px-4 py-3 text-zinc-500">{row.visual}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
