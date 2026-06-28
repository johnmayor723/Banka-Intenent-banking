import React, { useState } from "react";

import  useAccount  from "../hooks/useAccount";
import { ArrowLeftRight, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useToast } from "../components/ui/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const banks = [
  "Access Bank", "First Bank", "GTBank", "UBA", "Zenith Bank",
  "Fidelity Bank", "Sterling Bank", "Union Bank", "Wema Bank", "Stanbic IBTC",
  "Polaris Bank", "Keystone Bank", "Ecobank", "FCMB", "Heritage Bank"
];

const formatNaira = (amount) => "₦" + Number(amount || 0).toLocaleString("en-NG", { minimumFractionDigits: 2 });

export default function Transfer() {
  const { account, refetch } = useAccount();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    bank: "",
    accountNumber: "",
    accountName: "",
    amount: "",
    narration: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = () => {
    if (!form.bank || !form.accountNumber || form.accountNumber.length < 10) {
      setError("Please select a bank and enter a valid 10-digit account number");
      return;
    }
    setError("");
    // Simulate account name resolution
    const names = ["Adebayo Oluwaseun", "Chidinma Okafor", "Ibrahim Musa", "Funke Akindele", "Emeka Nwankwo"];
    setForm(prev => ({ ...prev, accountName: names[Math.floor(Math.random() * names.length)] }));
    setStep(2);
  };

        const handleConfirm = async () => {
        const amt = parseFloat(form.amount);

        if (!amt || amt <= 0) {
            setError("Enter a valid amount");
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
            await new Promise((resolve) => setTimeout(resolve, 1500));

            setSuccess(true);

            toast({
            title: "Transfer Successful",
            description: `${formatNaira(amt)} sent to ${form.accountName}`,
            });

        } catch (e) {
            toast({
            title: "Transfer failed",
            description: "Please try again",
            variant: "destructive",
            });
        } finally {
            setSubmitting(false);
        }
        };

  const reset = () => {
    setStep(1);
    setForm({ bank: "", accountNumber: "", accountName: "", amount: "", narration: "" });
    setSuccess(false);
    setError("");
  };

  if (!account) return null;

  return (
    <div className="max-w-lg mx-auto pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Transfer Funds</h1>
        <p className="text-muted-foreground text-sm mt-1">Send money to any bank account</p>
      </div>

      {/* Balance preview */}
      <div className="bg-card rounded-xl border p-4 mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-medium">Available Balance</p>
          <p className="text-xl font-bold text-[#E8872B]">{formatNaira(account.balance)}</p>
        </div>
        <ArrowLeftRight className="text-muted-foreground/30" size={32} />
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
            <h2 className="text-xl font-bold mb-1">Transfer Successful!</h2>
            <p className="text-muted-foreground text-sm mb-4">
              {formatNaira(form.amount)} sent to {form.accountName}
            </p>
            <div className="bg-muted/50 rounded-lg p-3 text-sm space-y-1 text-left mb-6">
              <div className="flex justify-between"><span className="text-muted-foreground">Bank</span><span className="font-medium">{form.bank}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Account</span><span className="font-medium">{form.accountNumber}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Amount</span><span className="font-medium">{formatNaira(form.amount)}</span></div>
            </div>
            <Button onClick={reset} className="w-full bg-[#E8872B] hover:bg-[#d07825] text-white">
              Make Another Transfer
            </Button>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl border p-6 space-y-5"
          >
            {/* Step indicators */}
            <div className="flex items-center gap-2 mb-2">
              <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-[#E8872B]" : "bg-muted"}`} />
              <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-[#E8872B]" : "bg-muted"}`} />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label>Bank</Label>
                  <Select value={form.bank} onValueChange={(v) => setForm(prev => ({ ...prev, bank: v }))}>
                    <SelectTrigger><SelectValue placeholder="Select bank" /></SelectTrigger>
                    <SelectContent>
                      {banks.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Account Number</Label>
                  <Input 
                    placeholder="Enter 10-digit account number" 
                    value={form.accountNumber}
                    maxLength={10}
                    onChange={(e) => setForm(prev => ({ ...prev, accountNumber: e.target.value.replace(/\D/g, "") }))}
                  />
                </div>
                <Button onClick={handleVerify} className="w-full bg-[#E8872B] hover:bg-[#d07825] text-white">
                  Verify Account
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="bg-emerald-50 rounded-lg p-3 text-sm">
                  <p className="text-muted-foreground">Recipient</p>
                  <p className="font-semibold text-emerald-700">{form.accountName}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{form.bank} • {form.accountNumber}</p>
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
                <div className="space-y-2">
                  <Label>Narration (optional)</Label>
                  <Input 
                    placeholder="What's this for?"
                    value={form.narration}
                    onChange={(e) => setForm(prev => ({ ...prev, narration: e.target.value }))}
                  />
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
                  <Button 
                    onClick={handleConfirm} 
                    disabled={submitting}
                    className="flex-1 bg-[#E8872B] hover:bg-[#d07825] text-white"
                  >
                    {submitting ? "Processing..." : "Send Money"}
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}