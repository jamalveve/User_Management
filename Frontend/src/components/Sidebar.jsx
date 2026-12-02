
import { useState } from "react";

import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  FileText,
  Settings,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

function Sidebar() {
  const [activeItem, setActiveItem] = useState("User Management");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "User Management", icon: Users },
    { name: "Products", icon: Package },
    { name: "Orders", icon: ShoppingCart },
    { name: "Analytics", icon: BarChart3 },
    { name: "Content", icon: FileText },
    { name: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#171B3A] text-white flex flex-col">

      {/* Logo */}
      <div className="h-20 flex items-center gap-3 px-6 border-b border-white/10">
        <div className="bg-[#5145CD] p-2 rounded-lg">
          <ShieldCheck size={23} />
        </div>

        <h1 className="text-xl font-bold tracking-wide">
          Admin Panel
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-7 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;

          return (
            <button
              key={item.name}
              onClick={() => setActiveItem(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[#5145CD] text-white shadow-lg"
                  : "text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={19} />

              <span>{item.name}</span>

              {isActive && (
                <ChevronRight size={16} className="ml-auto" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-5 border-t border-white/10">
        <p className="text-xs text-gray-500">
          MERN User Management
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Admin Dashboard v1.0
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
