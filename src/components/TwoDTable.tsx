"use client";
import React from "react";

interface TwoDTableProps {
  label: string;
  rowLabel: string;
  colLabel: string;
  data: Record<string, Record<string, number>>;
  onChange: (row: string, col: string, v: number) => void;
}

const TwoDTable: React.FC<TwoDTableProps> = ({
  label,
  rowLabel,
  colLabel,
  data,
  onChange,
}) => {
  const rows = Object.keys(data);
  const cols = rows.length ? Object.keys(data[rows[0]]) : [];

  return (
    <div className="border rounded p-2 overflow-x-auto text-black bg-white">
      <h3 className="text-s font-semibold">{label}</h3>
      <p className="text-base text-gray-500 font-bold mb-1">
        <strong>{rowLabel}</strong> vs <strong>{colLabel}</strong>
      </p>

      <table className="w-full text-lg">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            <th scope="col" className="px-1"></th>
            {cols.map((c) => (
              <th key={c} scope="col" className="px-1 text-center font-lg">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r}>
              <th scope="row" className="px-1 font-medium text-left">
                {r}
              </th>
              {cols.map((c) => (
                <td key={c} className="px-1 text-center">
                  <input
                    type="number"
                    className="w-16 text-center border px-1"
                    value={data[r][c]}
                    onChange={(e) =>
                      onChange(r, c, Number(e.target.value))
                    }
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TwoDTable;
