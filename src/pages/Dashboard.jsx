import React, { useState, useEffect } from "react";

import  useAccount  from "../hooks/useAccount";
import { Link } from "react-router-dom";
import { 
  ArrowUpRight, ArrowDownLeft, Eye, EyeOff, 
  ArrowLeftRight, CreditCard, Fingerprint, UserCircle,
  TrendingUp, TrendingDown, Clock
} from "lucide-react";
import { motion } from "framer-motion";

const formatNaira = (amount) => {
  return "₦" + Number(amount || 0).toLocaleString("en-NG", { minimumFractionDigits: 2 });
};

export default function Dashboard() {
  const { account, loading } = useAccount();
  const [transactions, setTransactions] = useState([]);
  const [showBalance, setShowBalance] = useState(true);
  const [txLoading, setTxLoading] = useState(true);

  

 useEffect(() => {
  setTransactions([
    {
      id: 1,
      description: "Transfer to John Doe",
      amount: 5000,
      type: "debit",
      created_date: new Date().toISOString()
    },
    {
      id: 2,
      description: "Salary Payment",
      amount: 10000,
      type: "credit",
      created_date: new Date().toISOString()
    },
    {
      id: 3,
      description: "POS Purchase",
      amount: 3500,
      type: "debit",
      created_date: new Date().toISOString()
    }
  ]);

  setTxLoading(false);
}, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-[#E8872B]/30 border-t-[#E8872B] rounded-full animate-spin" />
      </div>
    );
  }

  const quickActions = [
    { label: "Transfer", icon: ArrowLeftRight, path: "/transfer", color: "bg-[#E8872B]" },
    { label: "Withdraw", icon: CreditCard, path: "/withdraw", color: "bg-[#2D9F6F]" },
    { label: "BVN", icon: Fingerprint, path: "/bvn", color: "bg-[#333]" },
    { label: "NIN", icon: UserCircle, path: "/nin", color: "bg-[#A8D5BA]" },
    { label: "Cards", icon: CreditCard, path: "/cards", color: "bg-[hsl(220,15%,20%)]" },
    ];

  const statusBadge = (status) => {
    const map = {
      verified: { label: "Verified", cls: "bg-emerald-100 text-emerald-700" },
      pending: { label: "Pending", cls: "bg-amber-100 text-amber-700" },
      not_enrolled: { label: "Not Enrolled", cls: "bg-red-100 text-red-700" },
    };
    const s = map[status] || map.not_enrolled;
    return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.cls}`}>{s.label}</span>;
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Welcome back, <span className="text-[#E8872B]">{account?.account_name?.split(" ")[0]}</span>
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">Here's your account overview</p>
      </div>

      {/* Balance Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[hsl(220,15%,12%)] to-[hsl(220,15%,20%)] text-white p-6 md:p-8"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#E8872B]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#2D9F6F]/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/60 text-sm font-medium">Available Balance</p>
              <div className="flex items-center gap-3 mt-1">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  {showBalance ? formatNaira(account?.balance) : "₦ •••••••"}
                </h2>
                <button onClick={() => setShowBalance(!showBalance)} className="text-white/50 hover:text-white transition">
                  {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
            <div>
              <p className="text-white/50 text-xs font-medium uppercase tracking-wider">Account No.</p>
              <p className="font-semibold mt-1 text-sm">{account?.account_number || "—"}</p>
            </div>
            <div>
              <p className="text-white/50 text-xs font-medium uppercase tracking-wider">Account Name</p>
              <p className="font-semibold mt-1 text-sm">{account?.account_name || "—"}</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-white/50 text-xs font-medium uppercase tracking-wider">Account Type</p>
              <p className="font-semibold mt-1 text-sm">Savings</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* BVN & NIN cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.1 }}
          className="bg-card rounded-xl border p-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E8872B]/10 flex items-center justify-center">
                <Fingerprint size={20} className="text-[#E8872B]" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">BVN</p>
                <p className="font-semibold text-sm mt-0.5">{account?.bvn || "Not enrolled"}</p>
              </div>
            </div>
            {statusBadge(account?.bvn_status)}
          </div>
          {account?.bvn_status !== "verified" && (
          <Link to="/bvn" className="block mt-4 text-center py-2 rounded-lg bg-[#E8872B]/10 text-[#E8872B] text-sm font-medium hover:bg-[#E8872B]/20 transition">
            Link Now
          </Link>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.15 }}
          className="bg-card rounded-xl border p-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2D9F6F]/10 flex items-center justify-center">
                <UserCircle size={20} className="text-[#2D9F6F]" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">NIN</p>
                <p className="font-semibold text-sm mt-0.5">{account?.nin || "Not enrolled"}</p>
              </div>
            </div>
            {statusBadge(account?.nin_status)}
          </div>
          {account?.nin_status !== "verified" && (
          <Link to="/nin" className="block mt-4 text-center py-2 rounded-lg bg-[#2D9F6F]/10 text-[#2D9F6F] text-sm font-medium hover:bg-[#2D9F6F]/20 transition">
            Link Now
          </Link>
          )}
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Quick Actions</h3>
        <div className="grid grid-cols-4 md:grid-cols-5 gap-3">
          {quickActions.map((action) => (
            <Link key={action.path} to={action.path} className="group">
              <div className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-xl bg-card border hover:border-[#E8872B]/30 hover:shadow-md transition-all">
                <div className={`w-11 h-11 rounded-full ${action.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                  <action.icon size={20} />
                </div>
                <span className="text-xs md:text-sm font-medium text-center">{action.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Recent Transactions</h3>
          <Link to="/transactions" className="text-sm text-[#E8872B] font-medium hover:underline">View All</Link>
        </div>
        <div className="bg-card rounded-xl border divide-y">
          {txLoading ? (
            <div className="p-8 flex justify-center">
              <div className="w-6 h-6 border-3 border-[#E8872B]/30 border-t-[#E8872B] rounded-full animate-spin" />
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-8 text-center">
              <Clock size={32} className="mx-auto text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">No transactions yet</p>
            </div>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    tx.type === "credit" ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-500"
                  }`}>
                    {tx.type === "credit" ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(tx.created_date).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                </div>
                <span className={`text-sm font-semibold ${tx.type === "credit" ? "text-emerald-600" : "text-red-500"}`}>
                  {tx.type === "credit" ? "+" : "-"}{formatNaira(tx.amount)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}