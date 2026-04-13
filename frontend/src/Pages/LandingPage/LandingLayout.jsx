import { Outlet } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";

function LandingLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-indigo-50/40 to-slate-100">
      <Navbar />
      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 md:px-8">
        <Outlet />
      </div>
    </div>
  )
}
export default LandingLayout
