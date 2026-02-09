import React from 'react'

const MENU = [
  'My Task',
  'Ultimate Goals',
  'Monthly OKRs',
  'Product Key Drivers',
  'Design Team OKRs'
]

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r h-full fixed left-0 top-0 bottom-0 p-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">T</div>
        <div>
          <div className="font-semibold">Taskly</div>
          <div className="text-xs text-gray-500">Workspace</div>
        </div>
      </div>

      <nav className="space-y-2">
        {MENU.map((m, idx) => (
          <div key={m} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${idx===0? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>
            <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-sm">{m[0]}</div>
            <div>{m}</div>
          </div>
        ))}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="border-t pt-4 space-y-2">
          <div className="text-sm text-gray-600">Config Layout</div>
          <div className="text-sm text-gray-600">All Dashboards</div>
        </div>
      </div>
    </aside>
  )
}
