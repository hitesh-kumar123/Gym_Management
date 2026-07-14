import React from 'react'

export default function DashboardLoading() {
  return (
    <main className="flex-1 p-6 md:p-10 relative overflow-hidden bg-[#FBF7F0] min-h-screen flex flex-col">
      {/* Background Orbs */}
      <div className="orb-glow top-[-100px] right-[-100px] opacity-40" aria-hidden="true" />
      <div className="orb-glow bottom-[-100px] left-[20%] opacity-40" aria-hidden="true" />

      {/* Header Skeleton */}
      <header className="mb-10 w-full animate-pulse">
        <div className="h-3 w-16 bg-[#1B2432]/10 rounded-full mb-2" />
        <div className="h-8 w-64 bg-[#1B2432]/15 rounded-xl" />
        <div className="h-4 w-96 bg-[#1B2432]/10 rounded-lg mt-3" />
      </header>

      {/* Content Skeleton Grid */}
      <div className="flex-1 w-full space-y-6 animate-pulse">
        {/* Top metrics skeleton row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-28 bg-white/70 border border-[#1B2432]/5 rounded-2xl p-6" />
          <div className="h-28 bg-white/70 border border-[#1B2432]/5 rounded-2xl p-6" />
          <div className="h-28 bg-white/70 border border-[#1B2432]/5 rounded-2xl p-6" />
        </div>

        {/* Large body skeleton card */}
        <div className="bg-white/50 border border-[#1B2432]/5 rounded-3xl p-8 space-y-4 flex-1 min-h-[300px]">
          <div className="h-6 w-48 bg-[#1B2432]/15 rounded-lg" />
          <div className="h-4 w-full bg-[#1B2432]/10 rounded-md" />
          <div className="h-4 w-5/6 bg-[#1B2432]/10 rounded-md" />
          <div className="h-4 w-4/5 bg-[#1B2432]/10 rounded-md" />

          {/* Dummy Table/Row Skeletons */}
          <div className="pt-8 space-y-3.5">
            <div className="h-10 w-full bg-white/80 rounded-xl" />
            <div className="h-10 w-full bg-white/80 rounded-xl" />
            <div className="h-10 w-full bg-white/80 rounded-xl" />
          </div>
        </div>
      </div>
    </main>
  )
}
