import { Suspense, lazy } from "react"
import { Outlet } from "react-router-dom"

const Sidebar = lazy(() => import('@/Components/Sidebar/Sidebar'));

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Suspense fallback={<div>Loading...</div>}>
        <Sidebar />
      </Suspense>
      <main className="ml-64 min-h-screen p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
