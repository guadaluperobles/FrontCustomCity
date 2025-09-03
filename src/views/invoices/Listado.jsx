import React, { useState, useEffect, useMemo } from 'react'
import {CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow} from "@coreui/react";
import TableTailwing from "../../components/Table";

const columns = [
  {
    key: 'id',
    label: 'ID',
    _props: { className: 'px-6 py-3 font-bold' }
  },
  {
    key: 'name',
    label: 'Nombre',
    _props: { className: 'px-6 py-3 font-bold' }
  },
  {
    key: 'email',
    label: 'Email',
    _props: { className: 'px-6 py-3 font-bold' }
  },
  {
    key: 'role',
    label: 'Rol',
    _props: { className: 'px-6 py-3 font-bold' }
  },
]

const items = [
  {
    id: 1,
    name: 'Juan Pérez',
    email: 'juan@example.com',
    role: 'Admin',
    _cellProps: {
      id: { className: 'px-6 py-4 text-sm text-gray-700' },
      name: { className: 'px-6 py-4 text-sm font-medium text-gray-900' },
      email: { className: 'px-6 py-4 text-sm text-gray-500' },
      role: { className: 'px-6 py-4 text-sm text-green-600 font-semibold' },
    }
  },
  {
    id: 2,
    name: 'María López',
    email: 'maria@example.com',
    role: 'Editor',
    _cellProps: {
      id: { className: 'px-6 py-4 text-sm text-gray-700' },
      name: { className: 'px-6 py-4 text-sm font-medium text-gray-900' },
      email: { className: 'px-6 py-4 text-sm text-gray-500' },
      role: { className: 'px-6 py-4 text-sm text-blue-600 font-semibold' },
    }
  },
]



const  Listado = () => {

  return <TableTailwing content={items} columns={columns} />
}

export default Listado