import React from "react";

const Table = ({ columns, data }) => {
  return (
    <table className="table">

      <thead>
        <tr>
          {columns.map((col, i) => (
            <th key={i}>{col}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={columns.length} style={{ textAlign: "center" }}>
              No data found
            </td>
          </tr>
        ) : (
          data.map((row, i) => (
            <tr key={i}>
              {columns.map((col, j) => (
                <td key={j}>{row[col.toLowerCase()]}</td>
              ))}
            </tr>
          ))
        )}
      </tbody>

    </table>
  );
};

export default Table;