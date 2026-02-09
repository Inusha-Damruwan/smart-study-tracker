import React from 'react'
import { tasks as allTasks } from '../data/tasks'

const GOALS = [
  { id: 1, title: 'Finish Research Paper', progress: 45, due: '2026-03-10' },
  { id: 2, title: 'Prepare Midterm Revision', progress: 20, due: '2026-02-28' },
  { id: 3, title: 'Complete Project Prototype', progress: 72, due: '2026-04-01' }
]

export default function AcademicGoals(){
  const goalTasks = allTasks.filter(t => t.category === 'goals')

  return (
    <div className="p-6">
      <div className="p-6 rounded-lg uix-card">
        <div className="mb-4">
          <div className="text-sm text-gray-500">Academic</div>
          <div className="text-2xl font-semibold">Goals</div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div />
            <div className="flex items-center gap-3">
              <button className="px-3 py-2 rounded-lg bg-white/6">Import</button>
              <button className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">+ New Goal</button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {GOALS.map(g => (
              <div key={g.id} className="p-4 rounded-lg uix-card uix-raise flex flex-col h-full min-h-[220px]">
                <div className="flex items-start justify-between">
                  <div className="text-sm font-medium">{g.title}</div>
                  <div className="text-xs text-gray-500">Due {g.due}</div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-white/6 rounded-full h-2 overflow-hidden">
                    <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{width: `${g.progress}%`}} />
                  </div>
                  <div className="text-xs text-gray-400 mt-2">{g.progress}% complete</div>
                </div>
                <div className="mt-auto flex items-center gap-2 text-sm text-gray-500 flex-nowrap whitespace-nowrap overflow-x-auto">
                  <div className="px-2 py-1 rounded bg-white/5 whitespace-nowrap flex-shrink-0">Schedule</div>
                  <div className="px-2 py-1 rounded bg-white/5 whitespace-nowrap flex-shrink-0">Resources</div>
                  <div className="px-2 py-1 rounded bg-white/5 whitespace-nowrap flex-shrink-0">Notes</div>
                </div>
                <div className="mt-2 border-t-[0.5px] border-white/6" />
              </div>
            ))}
          </div>

          {goalTasks.length > 0 && (
            <div>
              <div className="text-sm text-gray-500 mt-2">Related Tasks</div>
              <div className="mt-2 space-y-2">
                {goalTasks.map(t => (
                  <div key={t.id} className="p-3 rounded-lg uix-card">{t.title} — <span className="text-xs text-gray-400">{t.group}</span></div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
