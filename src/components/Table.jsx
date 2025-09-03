import {CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow} from "@coreui/react";
import React from "react";

const TableTailwing = ({columns, content}) => {
  console.log(content)
  return <div className="p-6">
    <div className="shadow-lg rounded-2xl overflow-hidden">
      <CTable className="min-w-full bg-white text-left text-sm" striped hover responsive>
        <CTableHead color="light"  className="bg-gray-100 text-gray-700">
          <CTableRow>
            {columns.map(item => <CTableHeaderCell  key={item.key} className="px-6 py-3 font-bold">{item.label}</CTableHeaderCell>)}
          </CTableRow>
        </CTableHead>
        <CTableBody className="divide-y divide-gray-200">
          {content.map((row) => (
            <CTableRow key={row.id}>
              {row.data}
              <CTableDataCell  className="px-6 py-4">{row.id}</CTableDataCell>
              <CTableDataCell className="px-6 py-4">{row.name}</CTableDataCell>
              <CTableDataCell className="px-6 py-4">{row.email}</CTableDataCell>
              <CTableDataCell className="px-6 py-4">
                  <span className={`inline-flex rounded-full px-2 text-xs font-semibold ${
                    row.role === 'Admin'
                      ? 'bg-red-100 text-red-600'
                      : row.role === 'Editor'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-green-100 text-green-600'
                  }`}>
                    {row.role}
                  </span>
              </CTableDataCell>
            </CTableRow>
          ))}
        </CTableBody>
      </CTable>

      <CTable
        columns={columns}
        items={content}
        responsive
        // 👇 Sobreescribiendo estilos con Tailwind
        tableClassName="min-w-full bg-white text-left text-sm"
        headClassName="bg-gray-100 text-gray-700"
        hover
      />
    </div>
  </div>
}

export  default  TableTailwing