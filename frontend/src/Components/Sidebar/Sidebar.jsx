import { Boxes, LayoutDashboard, Percent, Shapes, Sparkles, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

import PremiumCard from "../PremiumCard/PremiumCard";

function Sidebar() {
  const links = [
    { to: "/dashboard", label: "Home", icon: LayoutDashboard },
    { to: "/storeusers", label: "Store Users", icon: Users },
    { to: "/products", label: "Products", icon: Boxes },
    { to: "/categories", label: "Categories", icon: Shapes },
    { to: "/discount", label: "Discounts", icon: Percent },
  ];

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r bg-white/90 p-4 backdrop-blur-lg">
      <div className="mb-6 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles size={18} />
        </div>
        <h1 className="text-lg font-bold tracking-tight">SOLTECH</h1>
      </div>

      <nav className="space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <PremiumCard />
      </div>
    </aside>
  )
}

export default Sidebar;

