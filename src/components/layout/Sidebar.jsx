import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  History, 
  Fingerprint, 
  CreditCard,
  LogOut,
  ChevronLeft,
  ChevronRight,
  UserCircle,
  Wallet
} from "lucide-react";


const navItems = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Transfer", path: "/transfer", icon: ArrowLeftRight },
  { label: "Withdraw", path: "/withdraw", icon: CreditCard },
  { label: "Transactions", path: "/transactions", icon: History },
  { label: "Link BVN", path: "/bvn", icon: Fingerprint },
  { label: "Link NIN", path: "/nin", icon: UserCircle },
  { label: "Cards", path: "/cards", icon: Wallet },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();

  const handleLogout = async () => {
   localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <aside className={`fixed left-0 top-0 h-full z-40 bg-[hsl(220,15%,12%)] text-white transition-all duration-300 flex flex-col ${collapsed ? "w-[70px]" : "w-[250px]"}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-[72px] border-b border-white/10">
        <img 
          src="https://media.base44.com/images/public/user_6a3aaaf51a8b191c61624466/c7e376b6a_21e038bc-9d43-4496-8272-776b648100c5.png" 
          alt="Logo" 
          className="w-9 h-9 object-contain flex-shrink-0"
        />
        {!collapsed && (
          <span className="font-bold text-lg tracking-tight whitespace-nowrap">AZSA MFB</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
                ${isActive 
                  ? "bg-[#E8872B] text-white shadow-lg shadow-orange-500/20" 
                  : "text-white/70 hover:bg-white/8 hover:text-white"
                }
              `}
            >
              <item.icon size={20} className="flex-shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-2 border-t border-white/10 space-y-1">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:bg-white/8 hover:text-white transition-all w-full"
        >
          <LogOut size={20} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
        <button
          onClick={onToggle}
          className="flex items-center justify-center w-full py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/8 transition-all"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}