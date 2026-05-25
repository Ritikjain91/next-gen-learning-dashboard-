export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen bg-neutral-950">
      <aside className="w-64 border-r border-neutral-800 bg-neutral-900/50 p-4">
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-11 rounded-xl bg-neutral-800 animate-pulse" />
          ))}
        </div>
      </aside>
      <main className="flex-1 p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 auto-rows-min">
          <div className="md:col-span-2 lg:col-span-2 lg:row-span-2 h-80 rounded-2xl bg-neutral-800 animate-pulse" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-40 rounded-2xl bg-neutral-800 animate-pulse" />
          ))}
          <div className="md:col-span-2 lg:col-span-2 lg:row-span-2 h-80 rounded-2xl bg-neutral-800 animate-pulse" />
        </div>
      </main>
    </div>
  )
}