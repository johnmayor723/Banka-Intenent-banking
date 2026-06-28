import React, { useState } from "react";

import  useAccount  from "../hooks/useAccount";
import { Fingerprint, CheckCircle, AlertCircle, Shield, Link2, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useToast } from "../components/ui/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function BvnEnrollment() {
  const { account, refetch } = useAccount();
  const { toast } = useToast();
  const [bvn, setBvn] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLink = async () => {
    if (!bvn || bvn.length !== 11) {
      setError("BVN must be exactly 11 digits");
      return;
    }
    setError("");
    setSubmitting(true);

    alert("BVN Submitted");

   /* try {
      await base44.entities.Account.update(account.id, {
        bvn: bvn,
        bvn_status: "verified",
      });
      await refetch();
      setSuccess(true);
    } catch (e) {
      toast({ title: "Failed to link BVN", description: "Please try again", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }*/
  };

  if (!account) return null;

  if (account.bvn_status === "verified" && !success) {
    return (
      <div className="max-w-lg mx-auto pb-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">BVN Linked</h1>
        </div>
        <div className="bg-card rounded-xl border p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold mb-1">BVN Verified</h2>
          <p className="text-muted-foreground text-sm mb-4">Your BVN is linked to your account</p>
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Your BVN</p>
            <p className="text-2xl font-bold text-[#E8872B] mt-1 tracking-widest">{account.bvn}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Link BVN</h1>
        <p className="text-muted-foreground text-sm mt-1">Link your Bank Verification Number</p>
      </div>

      <div className="bg-[#E8872B]/10 border border-[#E8872B]/20 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Shield size={20} className="text-[#E8872B] mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-[#E8872B]">Why link your BVN?</p>
          <p className="text-xs text-muted-foreground mt-0.5">Your BVN protects your account and is required for all banking operations in Nigeria. Dial *565*0# on your registered phone to retrieve your BVN.</p>
        </div>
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
            <h2 className="text-xl font-bold mb-1">BVN Linked Successfully!</h2>
            <p className="text-muted-foreground text-sm mb-4">Your BVN has been verified and linked to your account</p>
            <div className="bg-muted/50 rounded-lg p-4 text-center">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Your BVN</p>
              <p className="text-2xl font-bold text-[#E8872B] mt-1 tracking-widest">{account.bvn}</p>
            </div>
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
              <Label>Bank Verification Number (BVN)</Label>
              <div className="relative">
                <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Enter your 11-digit BVN"
                  value={bvn}
                  onChange={(e) => setBvn(e.target.value.replace(/\D/g, ""))}
                  maxLength={11}
                  className="pl-10 h-12 text-lg tracking-widest"
                />
              </div>
              <p className="text-xs text-muted-foreground">{bvn.length}/11 digits</p>
            </div>

            <Button 
              onClick={handleLink} 
              disabled={submitting || bvn.length !== 11}
              className="w-full bg-[#E8872B] hover:bg-[#d07825] text-white h-12"
            >
              {submitting ? (
                <><Loader2 size={16} className="animate-spin mr-2" /> Linking...</>
              ) : (
                <><Link2 size={16} className="mr-2" /> Link BVN</>
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}