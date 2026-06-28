import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, ArrowLeftRight, History, Fingerprint, 
  CreditCard, LogOut, Menu, X, UserCircle, Wallet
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

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const handleLogout = async () => {
    localStorage.clear();
    window.location.href = "/login";
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[64px] bg-[hsl(220,15%,12%)] flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <img 
            src="https://media.base44.com/images/public/user_6a3aaaf51a8b191c61624466/c7e376b6a_21e038bc-9d43-4496-8272-776b648100c5.png" 
            alt="Logo" 
            className="w-8 h-8 object-contain"
          />
          <span className="font-bold text-white text-lg">AZSA MFB</span>
        </div>
        <button onClick={() => setOpen(!open)} className="text-white p-2">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 pt-[64px] bg-[hsl(220,15%,12%)]">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all
                    ${isActive ? "bg-[#E8872B] text-white" : "text-white/70 hover:bg-white/8 hover:text-white"}
                  `}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button
              onClick={async () => {
                await handleLogout();
                setOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium text-white/70 hover:bg-white/8 hover:text-white w-full mt-4"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      )}
    </>
  );
}