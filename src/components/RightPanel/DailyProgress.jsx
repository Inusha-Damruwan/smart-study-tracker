import React from 'react'

export default function DailyProgress({percent=0}){
  return (
    <div className="uix-glass p-4 rounded-2xl flex flex-col items-center uix-fade-up">
      <div className="text-sm font-semibold">Daily Progress</div>
      <div className="my-4">
        <svg width="96" height="96" viewBox="0 0 36 36">
          <path d="M18 2.0845a15.9155 15.9155 0 1 0 0 31.831a15.9155 15.9155 0 1 0 0-31.831" fill="#eef2ff"/>
          <path d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831" stroke="#6366f1" strokeWidth="2" strokeDasharray={`${percent} ${100-percent}`} strokeLinecap="round" fill="none" transform="rotate(-90 18 18)"/>
          <text x="18" y="20.5" fontSize="6" textAnchor="middle" fill="#111827">{percent}%</text>
        </svg>
      </div>
      <div className="text-xs text-gray-500">{percent}% completed today</div>
    </div>
  )
}
