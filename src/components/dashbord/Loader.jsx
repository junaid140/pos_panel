import React from 'react'

export default function Loader({ className = '' }) {
  return (
    <div className={`flex items-center gap-1 ${className}`} role="status" aria-live="polite">
      <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" />
      <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce200" />
      <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce400" />

      <style>{`
        .animate-bounce200 { animation: bounce 0.9s infinite; animation-delay: 0.18s }
        .animate-bounce400 { animation: bounce 0.9s infinite; animation-delay: 0.36s }
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0) }
          40% { transform: translateY(-6px) }
        }
      `}</style>
    </div>
  )
}


