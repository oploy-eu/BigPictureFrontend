"use client";
import React from "react";

interface OneDTableProps {
  label: string;
  data: Record<string, number>;
  onChange: (k: string, v: number) => void;
}

const OneDTable: React.FC<OneDTableProps> = ({ label, data, onChange }) => (
  <div className="border rounded p-2 text-black bg-white">
    <h3 className="text-s font-semibold mb-1">{label}</h3>

    <table className="w-full text-lg">
      <tbody>
        {Object.entries(data).map(([k, v]) => (
          <tr key={k}>
            <td className="pr-1">{k}</td>
            <td className="text-right">
              <input
                type="number"
                className="w-18 text-right border px-1"
                value={v}
                onChange={(e) => onChange(k, Number(e.target.value))}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default OneDTable;