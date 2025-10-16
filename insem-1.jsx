import React, { useState } from "react";

function SortableTable() {
  const [employees, setEmployees] = useState([
    { name: "Arvind", department: "CSE", salary: 15000 },
    { name: "Anil", department: "ECE", salary: 10000 },
    { name: "Akhil", department: "IT", salary: 20000 },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const sortTable = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sorted = [...employees].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setEmployees(sorted);
    setSortConfig({ key, direction });
  };

  return (
    <table style={{ borderCollapse: "collapse", width: "60%", margin: "20px auto" }}>
      <thead>
        <tr>
          <th onClick={() => sortTable("name")}>Name</th>
          <th onClick={() => sortTable("department")}>Department</th>
          <th onClick={() => sortTable("salary")}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp, index) => (
          <tr
            key={index}
            style={{
              backgroundColor: index % 2 === 0 ? "#f2f2f2" : "white",
              border: "1px solid #ddd",
              cursor: "pointer",
            }}
          >
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
      <style>
        {`
          th {
            border: 1px solid #ddd;
            padding: 8px;
            background-color: #4CAF50;
            color: white;
            cursor: pointer;
          }
          td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: center;
          }
          tr:hover {
            background-color: #ddd;
          }
        `}
      </style>
    </table>
  );
}

export default SortableTable;