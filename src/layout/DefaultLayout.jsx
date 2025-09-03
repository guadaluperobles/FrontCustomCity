import React from 'react'
import { AppContent } from '../components/index'
import Listado from "../views/invoices/Listado";

const DefaultLayout = () => {
  return (
    <div>
      <div className="p-6">
        <div className="rounded-2xl shadow-lg overflow-hidden">
          <Listado />
        </div>
      </div>
    </div>
  )
}

export default DefaultLayout
