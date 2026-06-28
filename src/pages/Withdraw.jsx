import React, { useState } from "react";

import  useAccount  from "../hooks/useAccount";
import { CreditCard, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useToast } from "../components/ui/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const formatNaira = (amount) => "₦" + Number(amount || 0).toLocaleString("en-NG", { minimumFractionDigits: 2 });
const quickAmounts = [1000, 2000, 5000, 10000, 20000, 50000];

export default function Withdraw() {
  const { account, refetch } = useAccount();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ amount: "", method: "" });

 const handleWithdraw = async () => {
  const amt = parseFloat(form.amount);

  if (!amt || amt <= 0) {
    setError("Enter a valid amount");
    return;
  }

  if (!form.method) {
    setError("Select a withdrawal method");
    return;
  }

  if (amt > (account?.balance || 0)) {
    setError("Insufficient balance");
    return;
  }

  setError("");
  setSubmitting(true);

  try {
    // Mock API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSuccess(true);

    toast({
      title: "Withdrawal Successful",
      description: `${formatNaira(amt)} withdrawn successfully`,
    });

  } catch (e) {
    toast({
      title: "Withdrawal failed",
      description: "Please try again",
      variant: "destructive",
    });
  } finally {
    setSubmitting(false);
  }
};
    
  const reset = () => {
    setForm({ amount: "", method: "" });
    setSuccess(false);
    setError("");
  };

  if (!account) return null;

  return (
    <div className="max-w-lg mx-auto pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Withdraw Funds</h1>
        <p className="text-muted-foreground text-sm mt-1">Withdraw money from your account</p>
      </div>

      <div className="bg-card rounded-xl border p-4 mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-medium">Available Balance</p>
          <p className="text-xl font-bold text-[#E8872B]">{formatNaira(account.balance)}</p>
        </div>
        <CreditCard className="text-muted-foreground/30" size={32} />
      </div>

      <AnimatePresence mode="wait">
        {success ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-xl border p-8 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold mb-1">Withdrawal Successful!</h2>
            <p className="text-muted-foreground text-sm mb-4">{formatNaira(form.amount)} withdrawn via {form.method}</p>
            <Button onClick={reset} className="w-full bg-[#E8872B] hover:bg-[#d07825] text-white">
              Make Another Withdrawal
            </Button>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl border p-6 space-y-5"
          >
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <div className="space-y-2">
              <Label>Withdrawal Method</Label>
              <Select value={form.method} onValueChange={(v) => setForm(prev => ({ ...prev, method: v }))}>
                <SelectTrigger><SelectValue placeholder="Select method" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ATM">ATM Withdrawal</SelectItem>
                  <SelectItem value="Cardless">Cardless Withdrawal</SelectItem>
                  <SelectItem value="POS">POS Terminal</SelectItem>
                  <SelectItem value="Agent">Agent Banking</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Amount (₦)</Label>
              <Input 
                type="number" 
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => setForm(prev => ({ ...prev, amount: e.target.value }))}
              />
            </div>

            {/* Quick amounts */}
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">Quick Select</p>
              <div className="grid grid-cols-3 gap-2">
                {quickAmounts.map(amt => (
                  <button
                    key={amt}
                    onClick={() => setForm(prev => ({ ...prev, amount: String(amt) }))}
                    className={`py-2 rounded-lg text-sm font-medium border transition-all ${
                      form.amount === String(amt) 
                        ? "bg-[#E8872B] text-white border-[#E8872B]" 
                        : "bg-muted/50 hover:bg-muted border-transparent"
                    }`}
                  >
                    ₦{amt.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <Button 
              onClick={handleWithdraw} 
              disabled={submitting}
              className="w-full bg-[#E8872B] hover:bg-[#d07825] text-white"
            >
              {submitting ? "Processing..." : "Withdraw"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}