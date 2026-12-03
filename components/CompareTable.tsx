export function CompareTable({
  columns,
  rows,
}: {
  columns: [string, string, string];
  rows: [string, string, string][];
}) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="w-full text-left text-sm border border-gray-200 rounded-lg">
        <thead className="bg-gray-50 text-gray-900">
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col" className="p-3 font-semibold align-bottom">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody className="text-gray-600">
          {rows.map(([label, a, b]) => (
            <tr key={label} className="border-t border-gray-200 align-top">
              <th scope="row" className="p-3 font-medium text-gray-900">{label}</th>
              <td className="p-3">{a}</td>
              <td className="p-3">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
