import React, { useState } from "react";
import { Snowflake, Eye, EyeOff, MoreVertical, ShieldCheck } from "lucide-react";

const networkLabels = {
  verve: "Verve",
  mastercard: "Mastercard",
  visa: "Visa",
};

export default function BankCard({ card, onFreeze, loading }) {
  const [showNumber, setShowNumber] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const isFrozen = card.status === "frozen";

  const formatCardNumber = (num) => {
    if (!num) return "•••• •••• •••• ••••";
    const groups = num.match(/.{1,4}/g) || [];
    return groups.join(" ");
  };

  const maskedNumber = `•••• •••• •••• ${card.card_number?.slice(-4) || "••••"}`;

  return (
    <div className="relative w-full max-w-sm aspect-[1.586/1] rounded-2xl overflow-hidden shadow-xl">
      {/* Frozen overlay */}
      {isFrozen && (
        <div className="absolute inset-0 bg-blue-950/60 backdrop-blur-sm z-20 flex items-center justify-center">
          <div className="flex items-center gap-2 text-white">
            <Snowflake size={24} />
            <span className="font-semibold text-lg">Card Frozen</span>
          </div>
        </div>
      )}

      {/* Card body */}
      <div className={`absolute inset-0 p-5 flex flex-col justify-between ${
        isFrozen
          ? "bg-gradient-to-br from-slate-700 to-slate-900"
          : "bg-gradient-to-br from-[hsl(220,15%,12%)] to-[hsl(220,15%,22%)]"
      }`}>
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/3" />

        {/* Top row */}
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-white/60 text-[10px] font-medium uppercase tracking-wider">AZSA MFB</p>
            <p className="text-white font-bold text-sm mt-0.5">{card.card_type === "credit" ? "Credit Card" : "Debit Card"}</p>
          </div>
          {card.is_primary && (
            <span className="px-2 py-0.5 rounded-full bg-[#E8872B] text-white text-[10px] font-medium">
              Primary
            </span>
          )}
        </div>

        {/* Chip */}
        <div className="relative">
          <div className="w-10 h-7 rounded-md bg-gradient-to-br from-yellow-200 to-yellow-400" />
        </div>

        {/* Card number */}
        <div className="relative">
          <p className="text-white font-mono text-base md:text-lg tracking-wider">
            {showNumber ? formatCardNumber(card.card_number) : maskedNumber}
          </p>
        </div>

        {/* Bottom row */}
        <div className="relative flex items-end justify-between">
          <div>
            <p className="text-white/50 text-[9px] uppercase tracking-wider">Card Holder</p>
            <p className="text-white font-medium text-sm uppercase tracking-wide">{card.card_holder_name}</p>
          </div>
          <div>
            <p className="text-white/50 text-[9px] uppercase tracking-wider">Expires</p>
            <p className="text-white font-medium text-sm">{card.expiry_month}/{card.expiry_year}</p>
          </div>
          <div>
            <p className="text-white/50 text-[9px] uppercase tracking-wider">CVV</p>
            <p className="text-white font-mono text-sm">{showCvv ? card.cvv : "•••"}</p>
          </div>
          <div className="text-right">
            <p className="text-white font-bold text-sm italic capitalize">{networkLabels[card.card_network] || "Verve"}</p>
          </div>
        </div>
      </div>

      {/* Actions bar below card */}
      <div className="flex items-center justify-between mt-3 px-1">
        <button
          onClick={() => setShowNumber(!showNumber)}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition"
        >
          {showNumber ? <EyeOff size={14} /> : <Eye size={14} />}
          {showNumber ? "Hide" : "Show"} Details
        </button>
        {showNumber && (
          <button
            onClick={() => setShowCvv(!showCvv)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition"
          >
            <ShieldCheck size={14} />
            {showCvv ? "Hide CVV" : "Show CVV"}
          </button>
        )}
        <button
          onClick={onFreeze}
          disabled={loading}
          className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition ${
            isFrozen
              ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
              : "bg-blue-100 text-blue-700 hover:bg-blue-200"
          } disabled:opacity-50`}
        >
          <Snowflake size={14} />
          {loading ? "..." : isFrozen ? "Unfreeze" : "Freeze"}
        </button>
      </div>
    </div>
  );
}