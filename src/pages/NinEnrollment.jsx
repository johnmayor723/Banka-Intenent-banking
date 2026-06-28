import React, { useState } from "react";
import  useAccount  from "../hooks/useAccount";
import { UserCircle, CheckCircle, AlertCircle, Shield, Link2, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useToast } from "../components/ui/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function NinEnrollment() {
  const { account, refetch } = useAccount();
  const { toast } = useToast();
  const [nin, setNin] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

 const handleLink = async () => {
  if (!nin || nin.length !== 11) {
    setError("NIN must be exactly 11 digits");
    return;
  }

  setError("");
  setSubmitting(true);

  try {
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSuccess(true);

    toast({
      title: "Success",
      description: "NIN linked successfully",
    });
  } catch (e) {
    toast({
      title: "Failed to link NIN",
      description: "Please try again",
      variant: "destructive",
    });
  } finally {
    setSubmitting(false);
  }
};
 

  if (!account) return null;

  if (account.nin_status === "verified" && !success) {
    return (
      <div className="max-w-lg mx-auto pb-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">NIN Linked</h1>
        </div>
        <div className="bg-card rounded-xl border p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold mb-1">NIN Verified</h2>
          <p className="text-muted-foreground text-sm mb-4">Your NIN is linked to your account</p>
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Your NIN</p>
            <p className="text-2xl font-bold text-[#2D9F6F] mt-1 tracking-widest">{account.nin}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Link NIN</h1>
        <p className="text-muted-foreground text-sm mt-1">Link your National Identification Number</p>
      </div>

      <div className="bg-[#2D9F6F]/10 border border-[#2D9F6F]/20 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Shield size={20} className="text-[#2D9F6F] mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-[#2D9F6F]">Why link your NIN?</p>
          <p className="text-xs text-muted-foreground mt-0.5">Your National Identification Number is a unique identifier required for identity verification across Nigeria. Dial *346# on your registered phone to retrieve your NIN.</p>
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
            <h2 className="text-xl font-bold mb-1">NIN Linked Successfully!</h2>
            <p className="text-muted-foreground text-sm mb-4">Your NIN has been verified and linked to your account</p>
            <div className="bg-muted/50 rounded-lg p-4 text-center">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Your NIN</p>
              <p className="text-2xl font-bold text-[#2D9F6F] mt-1 tracking-widest">{account.nin}</p>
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
              <Label>National Identification Number (NIN)</Label>
              <div className="relative">
                <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Enter your 11-digit NIN"
                  value={nin}
                  onChange={(e) => setNin(e.target.value.replace(/\D/g, ""))}
                  maxLength={11}
                  className="pl-10 h-12 text-lg tracking-widest"
                />
              </div>
              <p className="text-xs text-muted-foreground">{nin.length}/11 digits</p>
            </div>

            <Button 
              onClick={handleLink} 
              disabled={submitting || nin.length !== 11}
              className="w-full bg-[#2D9F6F] hover:bg-[#258a5e] text-white h-12"
            >
              {submitting ? (
                <><Loader2 size={16} className="animate-spin mr-2" /> Linking...</>
              ) : (
                <><Link2 size={16} className="mr-2" /> Link NIN</>
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}